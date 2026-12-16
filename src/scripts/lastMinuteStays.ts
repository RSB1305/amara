import { readSelection, rememberSelection } from './bookingSelection';
import type { LastMinutePromotion } from '../content/lastMinuteStaysContent';

type RateOption = {
  nightlyRate: number;
  minStay: number | null;
  maxStay: number | null;
};

type CalendarDay = {
  date: string;
  available: boolean;
};

type RateDay = {
  date: string;
  currency: string;
  options: RateOption[];
};

type StayGap = {
  arrival: string;
  departure: string;
  nights: number;
  startIndex: number;
};

type RequestFailure = Error & { code?: string };

const WINDOW_DAYS = 21;
const CONCURRENCY = 2;
const MAX_PUBLIC_OFFERS = 4;
const MAX_QUOTE_ATTEMPTS_PER_STAY = 8;

const isoDay = (date: Date) => date.toISOString().slice(0, 10);
const dateFromIso = (value: string) => new Date(value + 'T00:00:00.000Z');
const addDays = (value: string, amount: number) => {
  const date = dateFromIso(value);
  date.setUTCDate(date.getUTCDate() + amount);
  return isoDay(date);
};

async function fetchJson(pathname: string, params: URLSearchParams) {
  const response = await fetch(pathname + '?' + params.toString(), {
    method: 'GET',
    headers: { Accept: 'application/json' }
  });
  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    payload = undefined;
  }
  if (!response.ok) {
    const source = payload as { error?: { code?: unknown } } | undefined;
    const error = new Error('Last-minute stay request failed.') as RequestFailure;
    if (typeof source?.error?.code === 'string') error.code = source.error.code;
    throw error;
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error('Last-minute stay response contract failed.');
  }
  return payload as Record<string, unknown>;
}

async function runWithConcurrency<T>(items: T[], worker: (item: T) => Promise<void>) {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, items.length) }, async () => {
      while (next < items.length) {
        const item = items[next++];
        await worker(item);
      }
    })
  );
}

const validRateOption = (value: unknown): value is RateOption => {
  const option = value as Partial<RateOption> | null;
  return (
    Number.isFinite(option?.nightlyRate) &&
    Number(option?.nightlyRate) >= 0 &&
    (option?.minStay === null ||
      (Number.isInteger(option?.minStay) && Number(option?.minStay) >= 0)) &&
    (option?.maxStay === null ||
      (Number.isInteger(option?.maxStay) && Number(option?.maxStay) >= 0))
  );
};

function parseAvailability(
  payload: Record<string, unknown>,
  stay: string,
  start: string,
  end: string
): CalendarDay[] {
  const days = payload.days as Array<{ date?: unknown; available?: unknown }> | undefined;
  const expected = Array.from({ length: WINDOW_DAYS + 1 }, (_, index) => addDays(start, index));
  if (
    payload.stay !== stay ||
    payload.start !== start ||
    payload.end !== end ||
    !Array.isArray(days) ||
    days.length !== expected.length ||
    !days.every(
      (day, index) => day.date === expected[index] && typeof day.available === 'boolean'
    )
  ) {
    throw new Error('Availability contract failed.');
  }
  return days as CalendarDay[];
}

function parseRates(
  payload: Record<string, unknown>,
  stay: string,
  start: string,
  end: string
): RateDay[] {
  const days = payload.days as
    | Array<{ date?: unknown; currency?: unknown; options?: unknown }>
    | undefined;
  const expected = Array.from({ length: WINDOW_DAYS + 1 }, (_, index) => addDays(start, index));
  if (
    payload.stay !== stay ||
    payload.start !== start ||
    payload.end !== end ||
    !Array.isArray(days) ||
    days.length !== expected.length ||
    !days.every(
      (day, index) =>
        day.date === expected[index] &&
        typeof day.currency === 'string' &&
        Array.isArray(day.options) &&
        day.options.every(validRateOption)
    )
  ) {
    throw new Error('Rates contract failed.');
  }
  return days as RateDay[];
}

function completeGaps(days: CalendarDay[]): StayGap[] {
  const gaps: StayGap[] = [];
  let index = 0;
  while (index < days.length) {
    if (!days[index].available) {
      index += 1;
      continue;
    }
    const startIndex = index++;
    while (days[index]?.available) index += 1;
    // The unavailable night on either side establishes the full gap. Guests
    // check out on the first unavailable day without occupying that night.
    if (startIndex === 0 || index === days.length) continue;
    gaps.push({
      arrival: days[startIndex].date,
      departure: days[index].date,
      nights: index - startIndex,
      startIndex
    });
  }
  return gaps;
}

function optionAllows(option: RateOption, nights: number) {
  const minimum = option.minStay && option.minStay > 0 ? option.minStay : 1;
  const maximum = option.maxStay && option.maxStay > 0 ? option.maxStay : WINDOW_DAYS;
  return nights >= minimum && nights <= maximum;
}

function compareGaps(left: StayGap, right: StayGap) {
  return Number(left.nights < 3) - Number(right.nights < 3) ||
    left.arrival.localeCompare(right.arrival);
}

async function quoteGap(stay: string, gap: StayGap, guests: number) {
  const quote = await fetchJson('/api/booking/quote', new URLSearchParams({
    stay,
    arrival: gap.arrival,
    departure: gap.departure,
    adults: String(guests),
    children: '0',
    pets: '0'
  }));
  const quoteGuests = quote.guests as
    | { adults?: unknown; children?: unknown; pets?: unknown }
    | undefined;
  const { currency, grossTotal } = quote;
  if (
    quote.stay !== stay ||
    quote.arrival !== gap.arrival ||
    quote.departure !== gap.departure ||
    quoteGuests?.adults !== guests ||
    quoteGuests.children !== 0 ||
    quoteGuests.pets !== 0 ||
    typeof currency !== 'string' ||
    !/^[A-Z]{3}$/.test(currency) ||
    typeof grossTotal !== 'number' ||
    !Number.isFinite(grossTotal) ||
    grossTotal < 0
  ) {
    throw new Error('Quote contract failed.');
  }
  return { currency, grossTotal };
}

function getRegularTotal(
  promotion: LastMinutePromotion | undefined,
  currency: string,
  grossTotal: number
): number | null {
  const cents = promotion?.regularTotalCents;
  if (currency !== 'EUR' || !cents || !Number.isSafeInteger(cents)) return null;
  const quoteCents = Math.round(grossTotal * 100);
  if (quoteCents >= cents || quoteCents !== Math.round(cents * 90 / 100)) return null;
  return cents / 100;
}

export function enhanceLastMinuteStays() {
  document.querySelectorAll<HTMLElement>('[data-am-last-minute-stays]').forEach((root) => {
    if (root.dataset.amLastMinuteEnhanced === 'true') return;
    root.dataset.amLastMinuteEnhanced = 'true';

    const copy = JSON.parse(root.dataset.amLastMinuteCopy || '{}') as Record<string, string>;
    const promotions = JSON.parse(root.dataset.amLastMinutePromotions || '[]') as LastMinutePromotion[];
    const language = root.dataset.amLastMinuteLanguage || 'en-GB';
    const guestsInput = root.querySelector<HTMLSelectElement>('[data-am-last-minute-guests]');
    const status = root.querySelector<HTMLElement>('[data-am-last-minute-status]');
    const results = root.querySelector<HTMLElement>('[data-am-last-minute-results]');
    const grid = root.querySelector<HTMLElement>('[data-am-last-minute-grid]');
    const empty = root.querySelector<HTMLElement>('[data-am-last-minute-empty]');
    const error = root.querySelector<HTMLElement>('[data-am-last-minute-error]');
    const cards = [...root.querySelectorAll<HTMLElement>('[data-am-stay-result]')];
    if (!guestsInput || !status || !results || !grid || !empty || !error) return;

    const dateStyle = { day: 'numeric', month: 'long', timeZone: 'UTC' } as const;
    const dates = new Intl.DateTimeFormat(language, dateStyle);
    const datesWithYear = new Intl.DateTimeFormat(language, { ...dateStyle, year: 'numeric' });
    const formatGap = ({ arrival, departure }: StayGap) => {
      const first = dateFromIso(arrival);
      const last = dateFromIso(departure);
      const formatter = first.getUTCFullYear() === last.getUTCFullYear() ? dates : datesWithYear;
      return formatter.formatRange(first, last);
    };
    const countLabel = (key: 'night' | 'nights' | 'guest' | 'guestsPlural', count: number) =>
      copy[key].replace('{count}', String(count));

    let runId = 0;
    const loadOffers = async () => {
      const activeRun = ++runId;
      const guests = Number(guestsInput.value);
      const start = isoDay(new Date());
      const end = addDays(start, WINDOW_DAYS);
      results.hidden = true;
      empty.hidden = true;
      error.hidden = true;
      for (const card of cards) card.hidden = true;
      root.setAttribute('aria-busy', 'true');
      status.classList.remove('sr-only');
      status.textContent = copy.loading;

      const offers: Array<{
        stay: string;
        card: HTMLElement;
        gap: StayGap;
        currency: string;
        grossTotal: number;
        regularTotal: number | null;
      }> = [];
      let technicalFailures = 0;
      const eligibleCards = cards.filter((card) => Number(card.dataset.amStayOccupancy) >= guests);

      await runWithConcurrency(eligibleCards, async (card) => {
        if (activeRun !== runId) return;
        const stay = card.dataset.amStayResult || '';
        try {
          const calendarParams = new URLSearchParams({ stay, start, end });
          const availability = parseAvailability(
            await fetchJson('/api/booking/availability', calendarParams), stay, start, end
          );
          const gaps = completeGaps(availability);
          if (!gaps.length || activeRun !== runId) return;

          const rates = parseRates(
            await fetchJson('/api/booking/rates', calendarParams), stay, start, end
          );
          const candidates = gaps
            .filter((gap) => rates[gap.startIndex].options.some((option) => optionAllows(option, gap.nights)))
            .map((gap) => ({
              gap,
              promotion: promotions.find((promotion) =>
                promotion.stay === stay && promotion.guests === guests &&
                promotion.arrival === gap.arrival && promotion.departure === gap.departure
              )
            }))
            .sort((left, right) =>
              Number(Boolean(right.promotion)) - Number(Boolean(left.promotion)) ||
              compareGaps(left.gap, right.gap)
            )
            .slice(0, MAX_QUOTE_ATTEMPTS_PER_STAY);

          for (const { gap, promotion } of candidates) {
            if (activeRun !== runId) return;
            try {
              const { currency, grossTotal } = await quoteGap(stay, gap, guests);
              if (activeRun !== runId) return;
              offers.push({
                stay, card, gap, currency, grossTotal,
                regularTotal: getRegularTotal(promotion, currency, grossTotal)
              });
              return;
            } catch (failure) {
              // Try the next complete gap when Lodgify declines a stay.
              if ((failure as RequestFailure).code !== 'quote_unavailable') technicalFailures += 1;
            }
          }
        } catch {
          technicalFailures += 1;
        }
      });

      if (activeRun !== runId) return;
      const guestText = countLabel(guests === 1 ? 'guest' : 'guestsPlural', guests);
      const selectedOffers = offers
        .sort((left, right) =>
          Number(right.regularTotal !== null) - Number(left.regularTotal !== null) ||
          compareGaps(left.gap, right.gap) ||
          left.stay.localeCompare(right.stay)
        )
        .slice(0, MAX_PUBLIC_OFFERS);
      for (const { stay, card, gap, currency, grossTotal, regularTotal } of selectedOffers) {
        const dateLine = card.querySelector<HTMLElement>('[data-am-last-minute-dates]');
        const party = card.querySelector<HTMLElement>('[data-am-last-minute-party]');
        const price = card.querySelector<HTMLElement>('[data-am-stay-result-price]');
        const discount = card.querySelector<HTMLElement>('[data-am-last-minute-discount]');
        const referencePrice = card.querySelector<HTMLElement>('[data-am-last-minute-regular-price]');
        if (!dateLine || !party || !price || !discount || !referencePrice) continue;
        const amount = new Intl.NumberFormat(language, { style: 'currency', currency });
        dateLine.textContent = formatGap(gap);
        party.textContent = countLabel(gap.nights === 1 ? 'night' : 'nights', gap.nights) + ' · ' + guestText;
        price.textContent = amount.format(grossTotal);
        referencePrice.textContent = regularTotal === null ? '' : amount.format(regularTotal);
        discount.hidden = regularTotal === null;

        for (const link of card.querySelectorAll<HTMLAnchorElement>(
          '[data-am-stay-result-link], [data-am-stay-booking-link]'
        )) {
          const url = new URL(link.dataset.amStayResultBaseHref || link.href, document.baseURI);
          url.searchParams.set('arrival', gap.arrival);
          url.searchParams.set('departure', gap.departure);
          url.searchParams.set('guests', String(guests));
          if (card.dataset.amStayDestination) url.searchParams.set('destination', card.dataset.amStayDestination);
          if (link.hasAttribute('data-am-stay-booking-link')) url.hash = stay + '-booking';
          link.href = url.href;
        }
        grid.append(card);
        card.hidden = false;
      }
      status.classList.add('sr-only');
      status.textContent = selectedOffers.length ? copy.ready.replace('{guests}', guestText) : '';
      results.hidden = selectedOffers.length === 0;
      empty.hidden = selectedOffers.length > 0 || technicalFailures > 0;
      error.hidden = selectedOffers.length > 0 || technicalFailures === 0;
      root.setAttribute('aria-busy', 'false');
    };

    const { selection } = readSelection();
    if (guestsInput.querySelector(`option[value="${selection.guests}"]`)) {
      guestsInput.value = String(selection.guests);
    }
    guestsInput.addEventListener('change', () => {
      rememberSelection({ ...selection, guests: Number(guestsInput.value) });
      void loadOffers();
    });
    void loadOffers();
  });
}
