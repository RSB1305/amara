import type { BookingSelection } from './bookingSelection';
import { addDays, nightsBetween } from './calendarDates';

type RequestFailure = Error & { status?: number; code?: string };
export const CONCURRENCY = 2;

async function fetchJson(pathname: string, params: URLSearchParams, signal: AbortSignal) {
  const response = await fetch(pathname + '?' + params.toString(), {
    method: 'GET', signal, headers: { Accept: 'application/json' }
  });
  let payload: unknown;
  try { payload = await response.json(); } catch { payload = undefined; }
  if (!response.ok) {
    const source = payload as { error?: { code?: unknown } } | undefined;
    const error = new Error('Stay search request failed.') as RequestFailure;
    error.status = response.status;
    if (typeof source?.error?.code === 'string') error.code = source.error.code;
    throw error;
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error('Stay search response contract failed.');
  }
  return payload as Record<string, unknown>;
}

// The results page and the rental calendar use the same live checks and links.
// An unavailable stay is a normal result. Transport and contract errors propagate.
export async function fillStayCard(
  card: HTMLElement, input: Pick<BookingSelection, 'arrival' | 'departure' | 'guests'>,
  language: string, summary: string, signal: AbortSignal, alternative = false
): Promise<boolean> {
  const nights = nightsBetween(input.arrival, input.departure);
  const stay = card.dataset.amStayResult || '';
  try {
    // The gateway includes both endpoints. A 45-night trip needs exactly
    // 45 occupied dates, excluding the morning of departure.
    const lastNight = addDays(input.departure, -1);
    const availabilityPayload = await fetchJson('/api/booking/availability', new URLSearchParams({
      stay, start: input.arrival, end: lastNight
    }), signal);
    const days = availabilityPayload.days as Array<{ date?: unknown; available?: unknown }> | undefined;
    const expected = Array.from({ length: nights }, (_, index) => addDays(input.arrival, index));
    const availabilityValid = availabilityPayload.stay === stay &&
      availabilityPayload.start === input.arrival && availabilityPayload.end === lastNight &&
      Array.isArray(days) && days.length === expected.length && days.every((day, index) =>
        day.date === expected[index] && typeof day.available === 'boolean');
    if (!availabilityValid) throw new Error('Availability contract failed.');
    if (signal.aborted || !days.every(day => day.available === true)) return false;

    const quote = await fetchJson('/api/booking/quote', new URLSearchParams({
      stay, arrival: input.arrival, departure: input.departure,
      adults: String(input.guests), children: '0', pets: '0'
    }), signal);
    if (signal.aborted) return false;
    const quoteGuests = quote.guests as { adults?: unknown; children?: unknown; pets?: unknown } | undefined;
    if (quote.stay !== stay || quote.arrival !== input.arrival || quote.departure !== input.departure ||
      quoteGuests?.adults !== input.guests || quoteGuests.children !== 0 || quoteGuests.pets !== 0 ||
      typeof quote.currency !== 'string' || !Number.isFinite(quote.grossTotal)) {
      throw new Error('Quote contract failed.');
    }
    const cardSummary = card.querySelector<HTMLElement>('[data-am-stay-result-summary]');
    const priceWrap = card.querySelector<HTMLElement>('[data-am-stay-result-price-wrap]');
    const price = card.querySelector<HTMLElement>('[data-am-stay-result-price]');
    if (!cardSummary || !priceWrap || !price) throw new Error('Result card contract failed.');
    cardSummary.textContent = summary;
    price.textContent = new Intl.NumberFormat(language, {
      style: 'currency', currency: String(quote.currency)
    }).format(Number(quote.grossTotal));
    const cardHref = (base: string) => {
      const url = new URL(base, location.href);
      url.searchParams.set('arrival', input.arrival);
      url.searchParams.set('departure', input.departure);
      url.searchParams.set('guests', String(input.guests));
      if (alternative) url.searchParams.set('destination', card.dataset.amStayDestination!);
      return url.pathname + url.search + url.hash;
    };
    const links = card.querySelectorAll<HTMLAnchorElement>('[data-am-stay-result-base-href]');
    if (!card.querySelector('[data-am-stay-booking-link]')) throw new Error('Stay link is missing.');
    links.forEach(link => { link.href = cardHref(link.dataset.amStayResultBaseHref!); });
    card.hidden = false;
    cardSummary.hidden = !summary;
    priceWrap.hidden = false;
    return true;
  } catch (error) {
    const failure = error as RequestFailure;
    if (failure.status === 409 && failure.code === 'quote_unavailable') return false;
    throw error;
  }
}
