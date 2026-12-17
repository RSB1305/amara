// Shared UTC date helpers for the two booking calendars — the multi-stay search
// finder and the single-stay booking calendar. Pure functions and constants
// only: no DOM, no state, no locale. Both controllers previously carried
// byte-identical copies of these.

import { MAX_STAY_NIGHTS as MAX_NIGHTS } from '../lib/bookingLimits.mjs';

export const DAY_MS = 86_400_000;
export { MAX_NIGHTS };
export const MAX_ADVANCE_DAYS = 730;

export const isoDay = (date: Date): string => date.toISOString().slice(0, 10);

export const dateFromIso = (value: string): Date => new Date(value + 'T00:00:00.000Z');

export const addDays = (value: string, amount: number): string => {
  const date = dateFromIso(value);
  date.setUTCDate(date.getUTCDate() + amount);
  return isoDay(date);
};

export const addMonths = (date: Date, amount: number): Date =>
  new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + amount, 1));

export const monthStart = (value: string | Date): Date => {
  const date = typeof value === 'string' ? dateFromIso(value) : value;
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1));
};

export const monthEnd = (date: Date): Date =>
  new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0));

export const monthKey = (date: Date): string => isoDay(date).slice(0, 7);

export const nightsBetween = (arrival: string, departure: string): number =>
  Math.round(
    (Date.parse(departure + 'T00:00:00.000Z') - Date.parse(arrival + 'T00:00:00.000Z')) / DAY_MS
  );

export const validIsoDay = (value: string | null): string => {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const date = dateFromIso(value);
  return Number.isNaN(date.valueOf()) || isoDay(date) !== value ? '' : value;
};

// Weekday index with Monday as 0 (JS getUTCDay uses Sunday as 0), used to place
// the leading blanks of a month grid.
export const mondayFirstWeekday = (date: Date): number => (date.getUTCDay() + 6) % 7;

type StayDay = {
  available: boolean;
  options: { minStay: number | null; maxStay: number | null }[];
};

// Each occupied night must offer a rate for the full length of this trip.
// The departure day itself can be occupied by the next guest.
function stayStatus(arrival: string, departure: string, days: ReadonlyMap<string, StayDay>) {
  const nights = nightsBetween(arrival, departure);
  if (!Number.isInteger(nights) || nights < 1 || nights > MAX_NIGHTS) return 'blocked';
  for (let date = arrival; date < departure; date = addDays(date, 1)) {
    const day = days.get(date);
    if (!day) return date === arrival ? 'blocked' : 'incomplete';
    if (!day.available || !day.options.some(option =>
      nights >= (option.minStay || 1) && nights <= (option.maxStay || MAX_NIGHTS)
    )) return 'blocked';
  }
  return 'eligible';
}

export function allowsStay(arrival: string, departure: string, days: ReadonlyMap<string, StayDay>) {
  return stayStatus(arrival, departure, days) === 'eligible';
}

// Keep the earliest departure and the selectable dates in sync, even when
// the minimum changes mid-trip. Never join nights from different properties.
export function departureChoices(
  arrival: string, latest: string, calendars: ReadonlyMap<string, StayDay>[]
) {
  const dates = new Set<string>();
  let minimum = 0;
  if (arrival) {
    for (let nights = 1; nights <= MAX_NIGHTS; nights++) {
      const departure = addDays(arrival, nights);
      if (departure > latest) break;
      const states = calendars.map(days => stayStatus(arrival, departure, days));
      if (states.includes('eligible')) dates.add(departure);
      // A partial month gives a lower bound, never a selectable departure.
      if (!minimum && (states.includes('eligible') || states.includes('incomplete'))) {
        minimum = nights;
      }
    }
  }
  const pending = minimum > 0 && !dates.has(addDays(arrival, minimum));
  return { dates, minimum, pending };
}
