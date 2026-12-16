import type { StaySearchDestination } from '../content/staySearchContent';
import { addDays, isoDay, MAX_ADVANCE_DAYS, MAX_NIGHTS, nightsBetween, validIsoDay } from './calendarDates';

export interface BookingSelection {
  destination: StaySearchDestination;
  arrival: string;
  departure: string;
  guests: number;
}

const key = 'amara.bookingSelection.v1';
const maxAge = 24 * 60 * 60 * 1000;
const fields = ['destination', 'arrival', 'departure', 'guests'] as const;

export function destinationOf(value: unknown): StaySearchDestination | undefined {
  return value === 'all' || value === 'frigiliana' || value === 'nerja' || value === 'tarifa'
    ? value : undefined;
}

function validGuests(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 4;
}

export function validRange(arrival: string, departure: string): boolean {
  const today = isoDay(new Date());
  return Boolean(validIsoDay(arrival) && validIsoDay(departure)) && arrival >= today &&
    departure > arrival && departure <= addDays(today, MAX_ADVANCE_DAYS) &&
    nightsBetween(arrival, departure) <= MAX_NIGHTS;
}

function savedSelection(): BookingSelection | undefined {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return;
    const { destination, arrival, departure, guests, updated } = JSON.parse(raw);
    const age = Date.now() - updated;
    if (Number.isFinite(updated) && age >= 0 && age < maxAge &&
        destinationOf(destination) && validGuests(guests) &&
        ((arrival === '' && departure === '') ||
         (typeof arrival === 'string' && typeof departure === 'string' && validRange(arrival, departure)))) {
      return { destination, arrival, departure, guests };
    }
    sessionStorage.removeItem(key);
  } catch {
    // A blocked or unreadable store must not prevent a normal URL handoff.
  }
}

// Only a complete, unambiguous link is permission to request a live quote on entry.
export function readSelection() {
  const saved = savedSelection();
  const params = new URLSearchParams(location.search);
  const destination = params.getAll('destination').length === 1
    ? destinationOf(params.get('destination')) : undefined;
  const arrival = params.get('arrival') ?? '';
  const departure = params.get('departure') ?? '';
  const guestParam = params.get('guests') ?? '';
  const guests = Number(guestParam);
  const explicit = fields.every(field => params.getAll(field).length <= 1) &&
    (!params.has('destination') || !!destination) && validGuests(guests) && String(guests) === guestParam &&
    validRange(arrival, departure);
  const selection: BookingSelection = {
    destination: destination ?? saved?.destination ?? 'all',
    arrival: explicit ? arrival : saved?.arrival ?? '',
    departure: explicit ? departure : saved?.departure ?? '',
    guests: explicit ? guests : saved?.guests ?? 2
  };
  return { selection, explicit, destination, remembered: !!saved };
}

export function rememberSelection({ destination, arrival, departure, guests }: BookingSelection) {
  if (!validGuests(guests) || !destinationOf(destination)) return;
  if (!validRange(arrival, departure)) arrival = departure = '';
  try {
    if (!arrival && destination === 'all' && guests === 2) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify({ destination, arrival, departure, guests, updated: Date.now() }));
  } catch {
    // Current form and explicit search links still work without session storage.
  }
}

// The guest explicitly broadens the destination while keeping the original trip.
export function allDestinationsHref(path: string, arrival: string, departure: string, guests: number) {
  const url = new URL(path, location.href);
  url.search = new URLSearchParams({ destination: 'all', arrival, departure, guests: String(guests) }).toString();
  return url.pathname + url.search;
}

// Don't let a superseded deep link undo a later edit or reset on refresh.
export function discardLinkedSelection() {
  const url = new URL(location.href);
  if (!fields.some(field => url.searchParams.has(field))) return;
  for (const field of fields) url.searchParams.delete(field);
  history.replaceState(history.state, '', url);
}
