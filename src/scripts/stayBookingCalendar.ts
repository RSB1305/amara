import { startStaySearch, trackCheckout } from './analyticsConsent';
import { allDestinationsHref, discardLinkedSelection, readSelection, rememberSelection, validRange } from './bookingSelection';
import { CONCURRENCY, fillStayCard } from './staySearchCards';
import { buildCheckoutHandoffUrl } from '../lib/directBooking';
import type { AmaraLanguage } from '../types/seo';
import {
  MAX_NIGHTS,
  MAX_ADVANCE_DAYS,
  isoDay,
  dateFromIso,
  addDays,
  addMonths,
  monthStart,
  monthEnd,
  monthKey,
  nightsBetween,
  mondayFirstWeekday
} from './calendarDates';

type BookingCopy = Record<string, string>;

type RateOption = {
  nightlyRate: number;
  minStay: number | null;
  maxStay: number | null;
};

type CalendarDay = {
  available: boolean;
  currency: string;
  options: RateOption[];
};

type CacheEntry = {
  state: 'loading' | 'ready' | 'error';
};

type BookingRequestError = Error & {
  status?: number;
  code?: string;
};

type StickyBookingState =
  | { state: 'idle' | 'loading' }
  | { state: 'available'; price: string; checkoutHref: string };

const DESKTOP_MONTHS = '(min-width: 64rem)';

const element = <T extends Element>(root: ParentNode, selector: string) =>
  root.querySelector<T>(selector);

function checkoutHrefFromQuote(value: unknown, fallbackHref: string): string {
  if (typeof value !== 'string') return fallbackHref;
  try {
    const destination = new URL(value);
    if (destination.protocol === 'https:' && !destination.username && !destination.password) {
      return destination.href;
    }
  } catch {
    // The existing handoff can still resolve the provider destination.
  }
  return fallbackHref;
}

export function enhanceStayBookingCalendars() {
  document.querySelectorAll<HTMLElement>('[data-am-stay-booking-calendar]').forEach((container) => {
    if (container.dataset.amBookingEnhanced === 'true') return;

    const copy = JSON.parse(container.dataset.amBookingCopy || '{}') as BookingCopy;
    const language = container.dataset.amBookingLanguage || 'en';
    const stay = container.dataset.amBookingStay || '';
    const form = element<HTMLFormElement>(container, '[data-am-booking-form]');
    const arrivalInput = element<HTMLInputElement>(container, '[data-am-booking-arrival]');
    const departureInput = element<HTMLInputElement>(container, '[data-am-booking-departure]');
    const guestsInput = element<HTMLSelectElement>(container, '[data-am-booking-guests]');
    const arrivalTriggerWrap = element<HTMLElement>(
      container,
      '[data-am-booking-arrival-trigger-wrap]'
    );
    const departureTriggerWrap = element<HTMLElement>(
      container,
      '[data-am-booking-departure-trigger-wrap]'
    );
    const arrivalTrigger = element<HTMLButtonElement>(
      container,
      '[data-am-booking-arrival-trigger]'
    );
    const departureTrigger = element<HTMLButtonElement>(
      container,
      '[data-am-booking-departure-trigger]'
    );
    const arrivalValue = element<HTMLElement>(container, '[data-am-booking-arrival-value]');
    const departureValue = element<HTMLElement>(container, '[data-am-booking-departure-value]');
    const calendar = element<HTMLElement>(container, '[data-am-booking-calendar]');
    const calendarStatus = element<HTMLElement>(
      container,
      '[data-am-booking-calendar-status]'
    );
    const monthsRoot = element<HTMLElement>(container, '[data-am-booking-calendar-months]');
    const previousButton = element<HTMLButtonElement>(
      container,
      '[data-am-booking-calendar-prev]'
    );
    const nextButton = element<HTMLButtonElement>(container, '[data-am-booking-calendar-next]');
    const resetButton = element<HTMLButtonElement>(container, '[data-am-booking-calendar-reset]');
    const closeButton = element<HTMLButtonElement>(container, '[data-am-booking-calendar-close]');
    const result = element<HTMLElement>(container, '[data-am-booking-result]');
    const status = element<HTMLElement>(container, '[data-am-booking-status]');
    const summary = element<HTMLElement>(container, '[data-am-booking-summary]');
    const priceWrap = element<HTMLElement>(container, '[data-am-booking-price-wrap]');
    const price = element<HTMLElement>(container, '[data-am-booking-price]');
    const note = element<HTMLElement>(container, '[data-am-booking-note]');
    const checkout = element<HTMLAnchorElement>(container, '[data-am-booking-checkout]');
    const actions = element<HTMLElement>(container, '[data-am-trip-actions]');
    const checkPrice = element<HTMLButtonElement>(container, '[data-am-trip-quote]');
    const clear = element<HTMLButtonElement>(container, '[data-am-trip-clear]');

    if (
      !stay ||
      !form ||
      !arrivalInput ||
      !departureInput ||
      !guestsInput ||
      !arrivalTriggerWrap ||
      !departureTriggerWrap ||
      !arrivalTrigger ||
      !departureTrigger ||
      !arrivalValue ||
      !departureValue ||
      !calendar ||
      !calendarStatus ||
      !monthsRoot ||
      !previousButton ||
      !nextButton ||
      !resetButton ||
      !closeButton ||
      !result ||
      !status ||
      !summary ||
      !priceWrap ||
      !price ||
      !note ||
      !actions || !checkPrice || !clear ||
      !checkout
    ) {
      return;
    }

    container.dataset.amBookingEnhanced = 'true';
    arrivalTriggerWrap.hidden = false;
    departureTriggerWrap.hidden = false;
    arrivalInput.required = false;
    departureInput.required = false;

    const compactGuestLabels = window.matchMedia('(max-width: 639px)');
    const renderGuestLabels = () => {
      guestsInput.querySelectorAll<HTMLOptionElement>('option').forEach((option) => {
        option.textContent = compactGuestLabels.matches
          ? option.dataset.amGuestLabelCompact || option.dataset.amGuestLabel || option.textContent
          : option.dataset.amGuestLabel || option.textContent;
      });
    };
    renderGuestLabels();
    compactGuestLabels.addEventListener('change', renderGuestLabels);

    const today = isoDay(new Date());
    const latest = addDays(today, MAX_ADVANCE_DAYS);
    const firstMonth = monthStart(today);
    const lastMonth = monthStart(latest);
    const desktopQuery = window.matchMedia(DESKTOP_MONTHS);
    const monthCache = new Map<string, CacheEntry>();
    const dayData = new Map<string, CalendarDay>();
    let anchorMonth = firstMonth;
    let selectionMode: 'arrival' | 'departure' | 'complete' = 'arrival';
    let activeTrigger = arrivalTrigger;
    let hoverDate = '';
    let quoteSignature = '';
    let activeOffer: { nights: number; value: number; currency: string } | undefined;
    let quoteGeneration = 0;
    let calendarFeedback = '';

    arrivalInput.min = today;
    arrivalInput.max = latest;
    departureInput.min = addDays(today, 1);
    departureInput.max = latest;

    const { selection, explicit, remembered } = readSelection();
    const capacity = Number(guestsInput.options[guestsInput.options.length - 1].value);
    const exceedsCapacity = () => Number(guestsInput.value) > capacity;
    // Keep an oversized party visible until the guest makes an explicit choice.
    if (selection.guests > capacity) {
      const option = new Option(copy.guestOptionPlural.replace('{count}', String(selection.guests)), String(selection.guests));
      option.disabled = true;
      guestsInput.add(option);
    }
    guestsInput.value = String(selection.guests);
    arrivalInput.value = selection.arrival;
    departureInput.value = selection.departure;
    if (selection.arrival) {
      departureInput.min = addDays(selection.arrival, 1);
      selectionMode = 'complete';
      anchorMonth = monthStart(selection.arrival);
    }
    if (explicit || remembered) rememberSelection(selection);
    const saveChoice = () => {
      discardLinkedSelection();
      rememberSelection({
        destination: selection.destination, arrival: arrivalInput.value,
        departure: departureInput.value, guests: Number(guestsInput.value)
      });
    };
    const updateActions = () => {
      actions.hidden = !departureInput.value && guestsInput.value === '2' && selection.destination === 'all';
      checkPrice.hidden = !departureInput.value || exceedsCapacity() ||
        (!result.hidden && result.dataset.state !== 'error');
    };
    const completeStatus = () => {
      if (result.hidden) return copy.checkPrice;
      if (result.dataset.state === 'available') return copy.completeHelp;
      return status.textContent || '';
    };

    const visibleMonthCount = () => (desktopQuery.matches ? 2 : 1);
    const maxAnchorMonth = () => addMonths(lastMonth, -(visibleMonthCount() - 1));
    const replaceCount = (template: string, count: number) =>
      template.replace('{count}', String(count));
    const nightLabel = (count: number) =>
      replaceCount(count === 1 ? copy.night : copy.nights, count);
    const guestLabel = (count: number) =>
      replaceCount(count === 1 ? copy.guestOption : copy.guestOptionPlural, count);
    const shortDate = new Intl.DateTimeFormat(language, {
      day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
    });
    const formatDate = (value: string) => shortDate.format(dateFromIso(value));
    const formatFullDate = (value: string) =>
      new Intl.DateTimeFormat(language, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
      }).format(dateFromIso(value));
    const formatMonth = (date: Date) =>
      new Intl.DateTimeFormat(language, {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
      }).format(date);
    const weekdays = Array.from({ length: 7 }, (_, index) =>
      new Intl.DateTimeFormat(language, {
        weekday: 'short',
        timeZone: 'UTC'
      }).format(new Date(Date.UTC(2026, 0, 5 + index)))
    );

    const announceStickyBookingState = (detail: StickyBookingState) => {
      container.dispatchEvent(new CustomEvent('am:stay-booking-state', {
        bubbles: true,
        detail
      }));
    };

    const alternatives = element<HTMLElement>(container, '[data-am-alternatives]')!;
    const originalDates = element<HTMLElement>(alternatives, '[data-am-original-dates]')!;
    const flexibleHelp = element<HTMLElement>(alternatives, '[data-am-flexible-help]')!;
    const alternativeStatus = element<HTMLElement>(alternatives, '[data-am-alternatives-status]')!;
    const alternativeGrid = element<HTMLElement>(alternatives, '[data-am-alternatives-grid]')!;
    const alternativeError = element<HTMLElement>(alternatives, '[data-am-alternatives-error]')!;
    const otherPlaces = element<HTMLAnchorElement>(alternatives, '[data-am-alternatives-all]')!;
    const searchPath = otherPlaces.pathname;
    const flexibleCheck = element<HTMLButtonElement>(alternatives, '[data-am-flexible-check]')!;
    const flexibleStatus = element<HTMLElement>(alternatives, '[data-am-flexible-status]')!;
    const flexibleOptions = element<HTMLUListElement>(alternatives, '[data-am-flexible-options]')!;
    const optionTemplate = element<HTMLTemplateElement>(alternatives, '[data-am-flexible-option]')!;
    let alternativeRequest: AbortController | undefined;

    const clearAlternatives = () => {
      alternativeRequest?.abort();
      flexibleOptions.replaceChildren();
      flexibleStatus.textContent = '';
      flexibleHelp.hidden = flexibleCheck.hidden = false;
      flexibleStatus.classList.remove('sr-only');
      originalDates.hidden = true;
      flexibleCheck.removeAttribute('aria-disabled');
      flexibleCheck.removeAttribute('aria-busy');
      alternatives.hidden = true;
      alternativeGrid.replaceChildren();
      alternativeError.hidden = otherPlaces.hidden = true;
      otherPlaces.removeAttribute('href');
      alternativeStatus.textContent = '';
    };

    const tripSummary = (arrival: string, departure: string, guests: number) => [
      shortDate.formatRange(dateFromIso(arrival), dateFromIso(departure)),
      nightLabel(nightsBetween(arrival, departure)), guestLabel(guests)
    ].join(' · ');

    const findAlternatives = async (arrival: string, departure: string, guests: number) => {
      alternativeRequest = new AbortController();
      const { signal } = alternativeRequest;
      const trip = { arrival, departure, guests };
      const description = tripSummary(arrival, departure, guests);
      const groups = alternatives.querySelectorAll<HTMLTemplateElement>('[data-am-alternative-group]');
      alternatives.hidden = false;
      originalDates.hidden = !groups.length;
      alternativeStatus.textContent = groups.length ? copy.checkingAlternatives : '';
      // Keep the editorial order, even when the second quote comes back first.
      // Templates stay inert until a card has passed both live checks.
      const limit = 2;
      for (const group of groups) {
        const candidates = [...group.content.querySelectorAll<HTMLElement>('[data-am-stay-result]')]
          .filter(card => Number(card.dataset.amStayOccupancy) >= guests);
        const matches: HTMLElement[] = [];
        for (let i = 0; i < candidates.length && matches.length < limit;) {
          const batch = candidates.slice(i, i + Math.min(CONCURRENCY, limit - matches.length));
          i += batch.length;
          const checked = await Promise.allSettled(batch.map(async source => {
            const card = source.cloneNode(true) as HTMLElement;
            return await fillStayCard(card, trip, language, description, signal, true) ? card : null;
          }));
          if (signal.aborted) return;
          for (const item of checked) {
            if (item.status === 'rejected') alternativeError.hidden = false;
            else if (item.value) matches.push(item.value);
          }
        }
        if (matches.length) {
          alternativeStatus.textContent = group.dataset.amAlternativeGroup!;
          alternativeGrid.replaceChildren(...matches);
          return;
        }
        // A failed check is no reason to widen the search to another town.
        if (!alternativeError.hidden) break;
      }
      alternativeStatus.textContent = '';
      originalDates.hidden = alternativeError.hidden;
      if (alternativeError.hidden && Number(otherPlaces.dataset.amOtherCapacity) >= guests) {
        otherPlaces.href = allDestinationsHref(searchPath, arrival, departure, guests);
        otherPlaces.hidden = false;
      }
    };

    const showState = ({
      state,
      title,
      body,
      priceText,
      detail,
      checkoutHref
    }: {
      state: string;
      title: string;
      body: string;
      priceText?: string;
      detail: string;
      checkoutHref?: string;
    }) => {
      activeOffer = undefined;
      clearAlternatives();
      checkout.hidden = true;
      checkout.removeAttribute('href');
      result.hidden = false;
      result.dataset.state = state;
      status.textContent = title;
      summary.textContent = body;
      priceWrap.hidden = !priceText;
      price.textContent = priceText || '';
      delete price.dataset.amBookingPriceLabel;
      note.textContent = detail;
      updateActions();
      if (arrivalInput.value && departureInput.value) calendarStatus.textContent = completeStatus();
      if (state === 'available' && priceText && checkoutHref) {
        checkout.href = checkoutHref;
        checkout.hidden = false;
        const duration = nightLabel(nightsBetween(arrivalInput.value, departureInput.value));
        price.dataset.amBookingPriceLabel = [copy.totalPrice, duration].join(' · ');
        announceStickyBookingState({ state: 'available', price: priceText, checkoutHref });
      } else {
        announceStickyBookingState({ state: state === 'loading' ? 'loading' : 'idle' });
      }
    };

    const clearResult = () => {
      activeOffer = undefined;
      clearAlternatives();
      quoteGeneration += 1;
      form.removeAttribute('aria-busy');
      result.hidden = true;
      result.removeAttribute('data-state');
      price.textContent = '';
      delete price.dataset.amBookingPriceLabel;
      updateActions();
      checkout.hidden = true;
      checkout.removeAttribute('href');
      announceStickyBookingState({ state: 'idle' });
    };

    const fetchJson = async (path: string, searchParams: URLSearchParams, signal?: AbortSignal) => {
      const response = await fetch(path + '?' + searchParams.toString(), {
        method: 'GET',
        credentials: 'same-origin',
        signal,
        headers: { Accept: 'application/json' }
      });
      let payload: Record<string, unknown>;
      try {
        payload = (await response.json()) as Record<string, unknown>;
      } catch {
        payload = {};
      }
      if (!response.ok) {
        const requestError = new Error('Booking gateway request failed.') as BookingRequestError;
        const publicError = payload.error as { code?: string } | undefined;
        requestError.status = response.status;
        requestError.code = publicError?.code;
        throw requestError;
      }
      return payload;
    };

    const visibleMonths = () =>
      Array.from({ length: visibleMonthCount() }, (_, index) => addMonths(anchorMonth, index));
    const visibleEntries = () => visibleMonths().map((date) => monthCache.get(monthKey(date)));
    const visibleLoading = () =>
      visibleEntries().some((entry) => !entry || entry.state === 'loading');
    const visibleError = () => visibleEntries().some((entry) => entry?.state === 'error');

    const monthWindow = (date: Date) => {
      const rawStart = isoDay(date);
      const rawEnd = isoDay(monthEnd(date));
      const start = rawStart < today ? today : rawStart;
      const end = rawEnd > latest ? latest : rawEnd;
      return start <= end ? { start, end } : null;
    };

    const validRateOption = (option: unknown): option is RateOption => {
      const candidate = option as Partial<RateOption> | null;
      return (
        Number.isFinite(candidate?.nightlyRate) &&
        Number(candidate?.nightlyRate) >= 0 &&
        (candidate?.minStay === null ||
          (Number.isInteger(candidate?.minStay) && Number(candidate?.minStay) >= 0)) &&
        (candidate?.maxStay === null ||
          (Number.isInteger(candidate?.maxStay) && Number(candidate?.maxStay) >= 0))
      );
    };

    const loadDays = async (
      window: { start: string; end: string }, days: Map<string, CalendarDay>, signal?: AbortSignal
    ) => {
      const params = new URLSearchParams({ stay, start: window.start, end: window.end });
      const [availability, rates] = await Promise.all([
        fetchJson('/api/booking/availability', params, signal),
        fetchJson('/api/booking/rates', params, signal)
      ]);
      const expectedDates = Array.from(
        { length: nightsBetween(window.start, window.end) + 1 },
        (_, index) => addDays(window.start, index)
      );
      const availabilityDays = availability.days as
        | Array<{ date?: string; available?: boolean }>
        | undefined;
      const rateDays = rates.days as
        | Array<{ date?: string; currency?: string; options?: unknown[] }>
        | undefined;
      const availabilityValid =
        availability.stay === stay &&
        availability.start === window.start &&
        availability.end === window.end &&
        Array.isArray(availabilityDays) &&
        availabilityDays.length === expectedDates.length &&
        availabilityDays.every(
          (day, index) =>
            day.date === expectedDates[index] && typeof day.available === 'boolean'
        );
      const ratesValid =
        rates.stay === stay &&
        rates.start === window.start &&
        rates.end === window.end &&
        Array.isArray(rateDays) &&
        rateDays.length === expectedDates.length &&
        rateDays.every(
          (day, index) =>
            day.date === expectedDates[index] &&
            typeof day.currency === 'string' &&
            Array.isArray(day.options) &&
            day.options.every(validRateOption)
        );
      if (!availabilityValid || !ratesValid || !availabilityDays || !rateDays) {
        throw new Error('Booking gateway calendar contract failed.');
      }

      expectedDates.forEach((value, index) => {
        const availabilityDay = availabilityDays[index];
        const rateDay = rateDays[index];
        days.set(value, {
          available: availabilityDay.available === true,
          currency: rateDay.currency || '',
          options: (rateDay.options || []).filter(validRateOption)
        });
      });
    };

    const loadMonth = async (date: Date) => {
      const key = monthKey(date);
      const existing = monthCache.get(key);
      if (existing) return existing;
      const window = monthWindow(date);
      if (!window) {
        const empty: CacheEntry = { state: 'ready' };
        monthCache.set(key, empty);
        return empty;
      }

      const loading: CacheEntry = { state: 'loading' };
      monthCache.set(key, loading);
      renderCalendar();
      try {
        await loadDays(window, dayData);
        const ready: CacheEntry = { state: 'ready' };
        monthCache.set(key, ready);
        return ready;
      } catch {
        const failed: CacheEntry = { state: 'error' };
        monthCache.set(key, failed);
        return failed;
      } finally {
        renderCalendar();
      }
    };

    const stayOptionAllows = (option: RateOption, nights: number) => {
      const minimum =
        Number.isInteger(option.minStay) && Number(option.minStay) > 0
          ? Number(option.minStay)
          : 1;
      const maximum =
        Number.isInteger(option.maxStay) && Number(option.maxStay) > 0
          ? Math.min(Number(option.maxStay), MAX_NIGHTS)
          : MAX_NIGHTS;
      return minimum <= maximum && nights >= minimum && nights <= maximum;
    };

    const minimumStayForArrival = () => {
      const options = dayData.get(arrivalInput.value)?.options ?? [];
      if (!options.length) return 1;
      return Math.min(
        ...options.map((option) =>
          Number.isInteger(option.minStay) && Number(option.minStay) > 0
            ? Number(option.minStay)
            : 1
        )
      );
    };

    const isMinimumStayViolation = (value: string) => {
      const arrival = arrivalInput.value;
      if (!arrival || value <= arrival) return false;
      const nights = nightsBetween(arrival, value);
      return nights >= 1 && nights < minimumStayForArrival();
    };

    const minimumStayFeedback = () => {
      const minimumStay = minimumStayForArrival();
      return copy.minimumStayViolation
        .replace('{arrival}', formatDate(arrivalInput.value))
        .replace('{count}', String(minimumStay))
        .replace('{departure}', formatDate(addDays(arrivalInput.value, minimumStay)));
    };

    const canSelectArrival = (value: string) => {
      const day = dayData.get(value);
      return (
        value >= today &&
        value <= latest &&
        day?.available === true &&
        day.options.some(validRateOption)
      );
    };

    const allowsStay = (arrival: string, value: string, days: Map<string, CalendarDay>) => {
      if (!arrival || value <= arrival || value > latest) return false;
      const nights = nightsBetween(arrival, value);
      if (!Number.isInteger(nights) || nights < 1 || nights > MAX_NIGHTS) return false;
      for (let index = 0; index < nights; index += 1) {
        const night = days.get(addDays(arrival, index));
        if (!night || night.available !== true) return false;
      }
      return (
        days.get(arrival)?.options.some((option) => stayOptionAllows(option, nights)) === true
      );
    };

    const canSelectDeparture = (value: string) => allowsStay(arrivalInput.value, value, dayData);

    const canRestartArrival = (value: string) =>
      selectionMode === 'departure' &&
      value <= arrivalInput.value &&
      canSelectArrival(value);

    const lowestNightlyPrice = (day: CalendarDay | undefined) =>
      day?.options.reduce(
        (lowest, option) => Math.min(lowest, option.nightlyRate),
        Number.POSITIVE_INFINITY
      );

    const priceDetails = (day: CalendarDay | undefined) => {
      const amount = lowestNightlyPrice(day);
      if (!Number.isFinite(amount) || !day?.currency) return undefined;
      const formatted = new Intl.NumberFormat(language, {
        style: 'currency',
        currency: day.currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(Number(amount));
      return {
        label: copy.fromPrice.replace('{price}', formatted),
        prefix: copy.fromPrice.replace('{price}', '').trim(),
        amount: formatted
      };
    };

    const applyRange = (preview = '') => {
      const arrival = arrivalInput.value;
      const departure = departureInput.value || preview;
      monthsRoot.querySelectorAll<HTMLElement>('[data-am-booking-day]').forEach((button) => {
        const value = button.dataset.amBookingDay || '';
        button.removeAttribute('data-range');
        if (!arrival) return;
        if (!departure) {
          if (value === arrival) button.dataset.range = 'start';
          return;
        }
        if (value < arrival || value > departure) return;
        if (value === arrival) button.dataset.range = 'start';
        else if (value === departure) button.dataset.range = 'end';
        else button.dataset.range = 'middle';
      });
    };

    const dayAriaLabel = (
      value: string,
      selectable: boolean,
      day: CalendarDay | undefined,
      restartsArrival: boolean
    ) => {
      const parts = [formatFullDate(value)];
      if (selectionMode === 'departure' && value === arrivalInput.value) {
        parts.push(copy.selectedArrival);
      } else if (restartsArrival) {
        parts.push(copy.newArrivalDay);
      } else if (selectable) {
        parts.push(copy.availableDay);
        const price = selectionMode !== 'departure' && day ? priceDetails(day) : undefined;
        if (price) parts.push(price.label);
      } else if (selectionMode === 'departure' && day?.available) {
        parts.push(isMinimumStayViolation(value) ? copy.minimumStayDeparture : copy.invalidDeparture);
      } else {
        parts.push(copy.unavailableDay);
      }
      return parts.join(', ');
    };

    const renderMonth = (date: Date) => {
      const monthState = monthCache.get(monthKey(date))?.state;
      const section = document.createElement('section');
      section.className = 'am-booking-calendar__month';
      section.dataset.amBookingMonth = monthKey(date);

      const heading = document.createElement('h3');
      heading.className = 'am-booking-calendar__month-title';
      heading.textContent = formatMonth(date);
      section.append(heading);

      const weekdayRow = document.createElement('div');
      weekdayRow.className = 'am-booking-calendar__weekdays';
      weekdays.forEach((weekday) => {
        const label = document.createElement('span');
        label.className =
          'am-booking-calendar__weekday am-text-label am-text-label--sm text-on-surface-variant';
        label.textContent = weekday;
        weekdayRow.append(label);
      });
      section.append(weekdayRow);

      const days = document.createElement('div');
      days.className = 'am-booking-calendar__days';
      const leadingBlanks = mondayFirstWeekday(date);
      for (let index = 0; index < leadingBlanks; index += 1) {
        const blank = document.createElement('span');
        blank.className = 'am-booking-calendar__blank';
        blank.setAttribute('aria-hidden', 'true');
        days.append(blank);
      }

      const count = monthEnd(date).getUTCDate();
      for (let number = 1; number <= count; number += 1) {
        const value = isoDay(
          new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), number))
        );
        const day = dayData.get(value);
        const unresolved = value >= today && value <= latest && monthState !== 'ready';
        const loading = unresolved && monthState !== 'error';
        const restartsArrival = !unresolved && canRestartArrival(value);
        const selectable =
          !unresolved &&
          (selectionMode === 'departure'
            ? canSelectDeparture(value) || restartsArrival
            : canSelectArrival(value));
        const explainsMinimumStay =
          !unresolved &&
          selectionMode === 'departure' &&
          day?.available === true &&
          !selectable &&
          isMinimumStayViolation(value);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'am-booking-calendar__day';
        button.dataset.amBookingDay = value;
        if (restartsArrival) button.dataset.amBookingSelection = 'arrival';
        if (unresolved) button.dataset.amBookingDayState = loading ? 'loading' : 'error';
        else if (selectionMode === 'departure' && value === arrivalInput.value) {
          button.dataset.amBookingDayState = 'selected';
        }
        else if (selectionMode === 'departure' && day?.available === true && !selectable) {
          button.dataset.amBookingDayState = 'restricted';
        }
        if (explainsMinimumStay) button.dataset.amBookingRestriction = 'minimum-stay';
        button.disabled = !selectable && !explainsMinimumStay;
        button.setAttribute('aria-disabled', String(!selectable && !explainsMinimumStay));
        if (loading) button.setAttribute('aria-busy', 'true');
        button.setAttribute(
          'aria-label',
          unresolved
            ? [formatFullDate(value), loading ? copy.loadingCalendar : copy.calendarError].join(', ')
            : dayAriaLabel(value, selectable, day, restartsArrival)
        );
        button.tabIndex =
          selectable &&
          (value === departureInput.value ||
            value === arrivalInput.value ||
            (!arrivalInput.value && value === today))
            ? 0
            : -1;

        const dayNumber = document.createElement('span');
        dayNumber.className = 'am-booking-calendar__day-number';
        dayNumber.textContent = String(number);
        button.append(dayNumber);
        const price = selectionMode !== 'departure' && selectable && day ? priceDetails(day) : undefined;
        if (unresolved) {
          const loadingIndicator = document.createElement('span');
          loadingIndicator.className = 'am-booking-calendar__day-loading';
          loadingIndicator.setAttribute('aria-hidden', 'true');
          button.append(loadingIndicator);
        } else if (price) {
          const priceText = document.createElement('span');
          priceText.className = 'am-booking-calendar__day-price';
          const pricePrefix = document.createElement('span');
          pricePrefix.className = 'am-booking-calendar__day-price-prefix';
          pricePrefix.textContent = price.prefix;
          const priceAmount = document.createElement('span');
          priceAmount.className = 'am-booking-calendar__day-price-amount';
          priceAmount.textContent = price.amount;
          priceText.append(pricePrefix, priceAmount);
          button.append(priceText);
        }
        days.append(button);
      }
      section.append(days);
      return section;
    };

    const renderMonthsRoot = monthsRoot;
    const renderPreviousButton = previousButton;
    const renderNextButton = nextButton;
    const renderCalendarStatus = calendarStatus;
    const renderArrivalInput = arrivalInput;
    const renderDepartureInput = departureInput;
    const renderResetButton = resetButton;

    function renderCalendar() {
      renderMonthsRoot.replaceChildren(...visibleMonths().map(renderMonth));
      renderPreviousButton.disabled = anchorMonth <= firstMonth || visibleLoading();
      renderNextButton.disabled = anchorMonth >= maxAnchorMonth() || visibleLoading();
      delete renderCalendarStatus.dataset.amBookingCalendarStatusState;
      if (visibleLoading()) renderCalendarStatus.textContent = copy.loadingCalendar;
      else if (visibleError()) renderCalendarStatus.textContent = copy.calendarError;
      else if (calendarFeedback) {
        renderCalendarStatus.textContent = calendarFeedback;
        renderCalendarStatus.dataset.amBookingCalendarStatusState = 'minimum-stay';
      }
      else if (renderArrivalInput.value && !renderDepartureInput.value) {
        const minimumStay = minimumStayForArrival();
        renderCalendarStatus.textContent = minimumStay > 1
          ? copy.minimumStayHelp
            .replace('{count}', String(minimumStay))
            .replace('{departure}', formatDate(addDays(renderArrivalInput.value, minimumStay)))
          : copy.departureHelp;
        if (minimumStay > 1) renderCalendarStatus.dataset.amBookingCalendarStatusState = 'minimum-stay';
      }
      else if (renderArrivalInput.value && renderDepartureInput.value) {
        renderCalendarStatus.textContent = completeStatus();
      }
      else renderCalendarStatus.textContent = copy.calendarHelp;
      renderResetButton.disabled = !(renderArrivalInput.value || renderDepartureInput.value);
      applyRange(hoverDate);

      const enabledDays = Array.from(
        renderMonthsRoot.querySelectorAll<HTMLButtonElement>(
          '[data-am-booking-day]:not(:disabled)'
        )
      );
      if (enabledDays.length && !enabledDays.some((button) => button.tabIndex === 0)) {
        enabledDays[0].tabIndex = 0;
      }
    }

    const ensureVisibleMonths = async () => {
      renderCalendar();
      await Promise.all(visibleMonths().map(loadMonth));
      renderCalendar();
    };

    const updateTriggerValues = () => {
      arrivalValue.textContent = arrivalInput.value
        ? formatDate(arrivalInput.value)
        : copy.chooseArrival;
      departureValue.textContent = departureInput.value
        ? formatDate(departureInput.value)
        : copy.chooseDeparture;
    };

    const openCalendar = async (
      mode: 'arrival' | 'departure',
      trigger: HTMLButtonElement
    ) => {
      selectionMode = mode === 'departure' && arrivalInput.value ? 'departure' : 'arrival';
      calendarFeedback = '';
      activeTrigger = trigger;
      const selected =
        selectionMode === 'departure'
          ? departureInput.value || arrivalInput.value
          : arrivalInput.value;
      if (selected) {
        anchorMonth = monthStart(selected);
        if (anchorMonth > maxAnchorMonth()) anchorMonth = maxAnchorMonth();
      }
      calendar.hidden = false;
      arrivalTrigger.setAttribute('aria-expanded', String(trigger === arrivalTrigger));
      departureTrigger.setAttribute('aria-expanded', String(trigger === departureTrigger));
      await ensureVisibleMonths();
      // Move focus into the calendar so arrow-key day navigation and Escape
      // (both bound on the calendar element) work; closeCalendar() returns focus
      // to the trigger. Fall back to the close button when no day is selectable
      // (a fully-booked visible month or a load/error state) so focus still lands
      // inside the calendar and Escape always closes it.
      const initialDay =
        monthsRoot.querySelector<HTMLButtonElement>('[data-am-booking-day][tabindex="0"]') ??
        monthsRoot.querySelector<HTMLButtonElement>('[data-am-booking-day]:not(:disabled)');
      (initialDay ?? closeButton).focus();
    };

    const closeCalendar = (restoreFocus = true) => {
      calendar.hidden = true;
      arrivalTrigger.setAttribute('aria-expanded', 'false');
      departureTrigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) activeTrigger.focus();
    };
    const revealBookingResultOnMobile = () => {
      if (!compactGuestLabels.matches || calendar.hidden) return;
      closeCalendar(false);
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.requestAnimationFrame(() => {
        result.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'center'
        });
      });
    };
    const resetDateSelection = () => {
      arrivalInput.value = '';
      departureInput.value = '';
      departureInput.min = addDays(today, 1);
      selectionMode = 'arrival';
      activeTrigger = arrivalTrigger;
      hoverDate = '';
      calendarFeedback = '';
      quoteSignature = '';
      saveChoice();
      if (exceedsCapacity()) showCapacity();
      else clearResult();
      updateTriggerValues();
      renderCalendar();
    };

    const showCapacity = () => {
      clearResult();
      showState({
        state: 'capacity', title: copy.capacity.replace('{max}', String(capacity)), body: '', detail: ''
      });
    };

    const fetchQuote = async (arrival: string, departure: string, guests: number, signal?: AbortSignal) => {
      const params = new URLSearchParams({
        stay,
        lang: language,
        arrival,
        departure,
        adults: String(guests),
        children: '0',
        pets: '0'
      });
      const quote = await fetchJson('/api/booking/quote', params, signal);
      const quoteGuests = quote.guests as
        | { adults?: number; children?: number; pets?: number }
        | undefined;
      if (
        quote.stay !== stay ||
        quote.arrival !== arrival ||
        quote.departure !== departure ||
        quoteGuests?.adults !== guests ||
        quoteGuests.children !== 0 ||
        quoteGuests.pets !== 0 ||
        typeof quote.currency !== 'string' ||
        !Number.isFinite(quote.grossTotal)
      ) {
        throw new Error('Booking gateway quote contract failed.');
      }
      const formattedPrice = new Intl.NumberFormat(language, {
        style: 'currency',
        currency: quote.currency,
      }).format(Number(quote.grossTotal));
      return { quote, formattedPrice };
    };

    const unavailableQuote = (error: unknown) => {
      const failure = error as BookingRequestError;
      return failure.status === 409 && failure.code === 'quote_unavailable';
    };

    // Only calendar picks have local month data. Only an incoming trip starts a quote automatically.
    const requestQuote = async (source: 'calendar' | 'selected' | 'prefilled' = 'calendar') => {
      if (exceedsCapacity()) {
        showCapacity();
        return;
      }
      const arrival = arrivalInput.value;
      const departure = departureInput.value;
      const guests = Number(guestsInput.value);
      if (!validRange(arrival, departure) || (source === 'calendar' && !canSelectDeparture(departure))) {
        showState({ state: 'error', title: copy.invalidDates, body: '', detail: '' });
        return;
      }
      const signature = [arrival, departure, guests].join('|');
      if (quoteSignature === signature && (result.dataset.state === 'available' || result.dataset.state === 'loading')) return;
      quoteSignature = signature;
      const generation = ++quoteGeneration;
      const nights = nightsBetween(arrival, departure);
      const received = startStaySearch(stay, nights, source === 'prefilled');
      form.setAttribute('aria-busy', 'true');
      showState({ state: 'loading', title: copy.loading, body: '', detail: '' });
      try {
        const { quote, formattedPrice } = await fetchQuote(arrival, departure, guests);
        if (
          generation !== quoteGeneration ||
          [arrivalInput.value, departureInput.value, Number(guestsInput.value)].join('|') !== signature
        ) return;
        const handoffUrl = buildCheckoutHandoffUrl({
          stay,
          lang: language as AmaraLanguage,
          arrival,
          departure,
          adults: guests,
          currency: String(quote.currency)
        });
        const checkoutHref = checkoutHrefFromQuote(quote.checkoutUrl, handoffUrl);
        showState({
          state: 'available',
          title: copy.available,
          body: tripSummary(arrival, departure, guests),
          priceText: formattedPrice,
          detail: copy.quoteNote,
          checkoutHref
        });
        activeOffer = { nights, currency: String(quote.currency), value: Number(quote.grossTotal) };
        received();
        revealBookingResultOnMobile();
      } catch (error) {
        if (generation !== quoteGeneration) return;
        quoteSignature = '';
        if (unavailableQuote(error)) {
          showState({
            state: 'unavailable',
            title: copy.unavailable,
            body: copy.unavailableBody,
            detail: formatDate(arrival) + ' – ' + formatDate(departure)
          });
          void findAlternatives(arrival, departure, guests);
        } else {
          showState({
            state: 'error',
            title: copy.error,
            body: '',
            detail: ''
          });
        }
        revealBookingResultOnMobile();
      } finally {
        if (generation === quoteGeneration) form.removeAttribute('aria-busy');
      }
    };

    const addDateOption = (
      arrival: string, departure: string, guests: number, total: string, signal: AbortSignal
    ) => {
      const row = optionTemplate.content.cloneNode(true) as DocumentFragment;
      const label = tripSummary(arrival, departure, guests);
      const range = shortDate.formatRange(dateFromIso(arrival), dateFromIso(departure));
      element(row, '[data-am-flexible-summary]')!.textContent =
        [range, nightLabel(nightsBetween(arrival, departure))].join(' · ');
      element(row, '[data-am-flexible-total]')!.textContent = total;
      const select = element<HTMLButtonElement>(row, 'button')!;
      select.setAttribute('aria-label', [copy.flexibleSelect, label, copy.totalPrice, total].join(' · '));
      select.addEventListener('click', () => {
        if (signal.aborted) return;
        closeCalendar(false);
        arrivalInput.value = arrival;
        departureInput.min = addDays(arrival, 1);
        departureInput.value = departure;
        selectionMode = 'complete';
        hoverDate = calendarFeedback = '';
        updateTriggerValues();
        saveChoice();
        // Only a new quote for the guest's choice can enable checkout.
        void requestQuote('selected');
        result.focus({ preventScroll: true });
        result.scrollIntoView({ block: 'center' });
      });
      flexibleOptions.append(row);
    };

    flexibleCheck.addEventListener('click', async () => {
      const signal = alternativeRequest?.signal;
      if (!signal || signal.aborted || flexibleCheck.hasAttribute('aria-busy')) return;
      const guests = Number(guestsInput.value);
      const candidates = [-1, 1, -2, 2, -3, 3].map(offset => ({
        arrival: addDays(arrivalInput.value, offset),
        departure: addDays(departureInput.value, offset)
      })).filter(trip => validRange(trip.arrival, trip.departure));
      flexibleCheck.setAttribute('aria-disabled', 'true');
      flexibleCheck.setAttribute('aria-busy', 'true');
      flexibleOptions.replaceChildren();
      flexibleHelp.hidden = true;
      flexibleStatus.textContent = copy.flexibleLoading;
      try {
        // Check the overlapping nights once, without changing the open calendar or the trip.
        const days = new Map<string, CalendarDay>();
        if (!candidates.length) {
          flexibleStatus.textContent = copy.invalidDates;
          return;
        }
        const starts = candidates.map(trip => trip.arrival).sort();
        const nights = nightsBetween(arrivalInput.value, departureInput.value);
        const lastNight = addDays(starts[starts.length - 1], nights - 1);
        for (let start = starts[0]; start <= lastNight; start = addDays(start, MAX_NIGHTS)) {
          const end = addDays(start, MAX_NIGHTS - 1);
          await loadDays({ start, end: end < lastNight ? end : lastNight }, days, signal);
          if (signal.aborted) return;
        }
        const eligible = candidates.filter(trip => allowsStay(trip.arrival, trip.departure, days));
        const limit = 2;
        let failed = false;
        while (eligible.length && flexibleOptions.childElementCount < limit && !failed) {
          const batch = eligible.splice(0, Math.min(CONCURRENCY, limit - flexibleOptions.childElementCount));
          const prices = await Promise.allSettled(batch.map(trip =>
            fetchQuote(trip.arrival, trip.departure, guests, signal)
          ));
          if (signal.aborted) return;
          prices.forEach((price, index) => {
            if (price.status === 'rejected') {
              if (!unavailableQuote(price.reason)) failed = true;
              return;
            }
            const { arrival, departure } = batch[index];
            addDateOption(arrival, departure, guests, price.value.formattedPrice, signal);
          });
        }
        flexibleStatus.textContent = failed ? copy.flexibleError :
          flexibleOptions.childElementCount ? copy.flexibleFound : copy.flexibleEmpty;
        if (!failed) {
          flexibleStatus.classList.toggle('sr-only', flexibleOptions.childElementCount > 0);
          if (document.activeElement === flexibleCheck) flexibleStatus.focus({ preventScroll: true });
          flexibleCheck.hidden = true;
        }
      } catch {
        if (!signal.aborted) flexibleStatus.textContent = copy.flexibleError;
      } finally {
        if (!signal.aborted) {
          flexibleCheck.removeAttribute('aria-disabled');
          flexibleCheck.removeAttribute('aria-busy');
        }
      }
    });

    alternatives.querySelector('[data-am-alternatives-dates]')?.addEventListener('click', () => {
      void openCalendar('arrival', arrivalTrigger);
    });
    const onCheckout = (event: MouseEvent) => {
      const action = event.currentTarget;
      if (!(action instanceof HTMLAnchorElement) || !action.hasAttribute('href') ||
          action.hasAttribute('data-am-booking-open') || event.defaultPrevented ||
          event.button > 1 || event.detail > 1 || !activeOffer || checkout.hidden ||
          result.dataset.state !== 'available') return;
      trackCheckout(stay, activeOffer, action !== checkout);
    };
    const sticky = document.querySelector<HTMLAnchorElement>('[data-am-stay-sticky-action]');
    for (const action of [checkout, sticky]) {
      action?.addEventListener('click', onCheckout);
      action?.addEventListener('auxclick', onCheckout);
    }

    arrivalTrigger.addEventListener('click', () => void openCalendar('arrival', arrivalTrigger));
    departureTrigger.addEventListener('click', () =>
      void openCalendar('departure', departureTrigger)
    );
    resetButton.addEventListener('click', resetDateSelection);
    clear.addEventListener('click', () => {
      selection.destination = 'all';
      guestsInput.value = String(Math.min(2, capacity));
      guestsInput.querySelector('option:disabled')?.remove();
      resetDateSelection();
      closeCalendar(false);
      arrivalTrigger.focus();
    });
    closeButton.addEventListener('click', () => closeCalendar());
    previousButton.addEventListener('click', async () => {
      if (visibleLoading() || anchorMonth <= firstMonth) return;
      anchorMonth = addMonths(anchorMonth, -1);
      await ensureVisibleMonths();
    });
    nextButton.addEventListener('click', async () => {
      if (visibleLoading() || anchorMonth >= maxAnchorMonth()) return;
      anchorMonth = addMonths(anchorMonth, 1);
      await ensureVisibleMonths();
    });

    monthsRoot.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest<HTMLButtonElement>('[data-am-booking-day]');
      if (!button || button.disabled) return;
      const value = button.dataset.amBookingDay || '';
      if (
        selectionMode === 'arrival' ||
        selectionMode === 'complete' ||
        button.dataset.amBookingSelection === 'arrival'
      ) {
        arrivalInput.value = value;
        departureInput.value = '';
        departureInput.min = addDays(value, 1);
        selectionMode = 'departure';
        activeTrigger = departureTrigger;
        hoverDate = '';
        calendarFeedback = '';
        quoteSignature = '';
        saveChoice();
        if (exceedsCapacity()) showCapacity();
        else clearResult();
        updateTriggerValues();
        renderCalendar();
        return;
      }
      if (!canSelectDeparture(value)) {
        if (button.dataset.amBookingRestriction === 'minimum-stay') {
          calendarFeedback = minimumStayFeedback();
          calendarStatus.textContent = calendarFeedback;
        }
        return;
      }
      departureInput.value = value;
      selectionMode = 'complete';
      hoverDate = '';
      calendarFeedback = '';
      quoteSignature = '';
      updateTriggerValues();
      renderCalendar();
      saveChoice();
      void requestQuote();
    });

    monthsRoot.addEventListener('pointerover', (event) => {
      if (selectionMode !== 'departure' || departureInput.value) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest<HTMLButtonElement>('[data-am-booking-day]');
      if (!button || button.disabled || !canSelectDeparture(button.dataset.amBookingDay || '')) return;
      hoverDate = button.dataset.amBookingDay || '';
      applyRange(hoverDate);
    });
    monthsRoot.addEventListener('pointerleave', () => {
      hoverDate = '';
      applyRange();
    });
    monthsRoot.addEventListener('keydown', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const current = target.closest<HTMLButtonElement>('[data-am-booking-day]');
      if (!current) return;
      const currentDate = current.dataset.amBookingDay || '';
      const weekday = mondayFirstWeekday(dateFromIso(currentDate));
      const offsets: Record<string, number> = {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -7,
        ArrowDown: 7,
        Home: -weekday,
        End: 6 - weekday
      };
      if (!(event.key in offsets)) return;
      event.preventDefault();
      const direction = Math.sign(offsets[event.key]) || 1;
      let candidate = addDays(currentDate, offsets[event.key]);
      for (let step = 0; step < MAX_NIGHTS; step += 1) {
        const selector =
          '[data-am-booking-day="' + candidate + '"]:not(:disabled)';
        const next = monthsRoot.querySelector<HTMLButtonElement>(selector);
        if (next) {
          current.tabIndex = -1;
          next.tabIndex = 0;
          next.focus();
          return;
        }
        candidate = addDays(candidate, direction);
      }
    });

    guestsInput.addEventListener('change', () => {
      quoteSignature = '';
      guestsInput.querySelector('option:disabled')?.remove();
      saveChoice();
      if (arrivalInput.value && departureInput.value) void requestQuote('selected');
      else clearResult();
    });
    // A remembered selection waits for an explicit price check.
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!arrivalInput.value) {
        void openCalendar('arrival', arrivalTrigger);
        return;
      }
      if (!departureInput.value) {
        void openCalendar('departure', departureTrigger);
        return;
      }
      void requestQuote('selected');
    });

    // Page-level calls to action hand over to this module in place: they scroll
    // it into view and open the arrival picker, so the guest never lands on an
    // inert form and never leaves the page to check availability.
    document.querySelectorAll<HTMLElement>('[data-am-booking-open]').forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        if (!trigger.hasAttribute('data-am-booking-open')) return;
        event.preventDefault();
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        container.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start'
        });
        void openCalendar('arrival', arrivalTrigger);
      });
    });
    calendar.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeCalendar();
      }
    });
    document.addEventListener('pointerdown', (event) => {
      const target = event.target;
      if (
        calendar.hidden ||
        !(target instanceof Node) ||
        calendar.contains(target) ||
        arrivalTrigger.contains(target) ||
        departureTrigger.contains(target)
      ) return;
      closeCalendar(false);
    });
    desktopQuery.addEventListener('change', () => {
      if (anchorMonth > maxAnchorMonth()) anchorMonth = maxAnchorMonth();
      if (!calendar.hidden) void ensureVisibleMonths();
    });

    updateTriggerValues();

    // Arriving with a chosen stay, the guest should see its total straight away
    // and still be able to change the dates in the same place.
    updateActions();
    if (exceedsCapacity()) showCapacity();
    else if (explicit) void requestQuote('prefilled');
    window.addEventListener('pagehide', clearResult);
    window.addEventListener('pageshow', event => {
      if (event.persisted) location.reload();
    });
  });
}
