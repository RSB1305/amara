import {
  annotateLodgifyProviderError,
  createLodgifyClient,
  LodgifyProviderError,
  normalizeAvailability,
  normalizeRates,
  quoteSummary,
} from './lodgify-adapter.mjs';
import {
  BookingGatewayError,
  isCheckoutCurrency,
  parseCalendarRequest,
  parseCheckoutRequest,
  parseQuoteRequest,
  parseSearchCalendarRequest,
} from './request-contract.mjs';
import { buildLodgifyCheckoutUrl } from './lodgify-checkout.mjs';

const PROVIDER_STEPS = new Set(['properties', 'rooms', 'availability', 'rates', 'quote']);
const PROVIDER_ERROR_CATEGORIES = new Set([
  'network',
  'http',
  'malformed_response',
  'normalization',
]);
const SEARCH_CONCURRENCY = 2;

async function withProviderStep(providerStep, operation) {
  try {
    return await operation();
  } catch (error) {
    throw annotateLodgifyProviderError(error, providerStep);
  }
}

function logProviderError(operationName, error) {
  const diagnostic = {
    operation: operationName,
    providerStep: PROVIDER_STEPS.has(error.providerStep) ? error.providerStep : operationName,
  };
  if (Number.isInteger(error.httpStatus) && error.httpStatus >= 100 && error.httpStatus <= 599) {
    diagnostic.providerHttpStatus = error.httpStatus;
  }
  diagnostic.category = PROVIDER_ERROR_CATEGORIES.has(error.category)
    ? error.category
    : 'normalization';
  console.error(JSON.stringify(diagnostic));
}

async function withMappedStay(apiKey, providerMapping, operation) {
  if (typeof apiKey !== 'string' || !apiKey.trim()) {
    throw new BookingGatewayError(503, 'service_unavailable', 'Live booking data is unavailable.');
  }
  const client = createLodgifyClient({ apiKey });
  return operation(client, providerMapping);
}

async function runWithConcurrency(items, worker) {
  let next = 0;
  const results = new Array(items.length);
  await Promise.all(Array.from(
    { length: Math.min(SEARCH_CONCURRENCY, items.length) },
    async () => {
      while (next < items.length) {
        const index = next++;
        results[index] = await worker(items[index]);
      }
    },
  ));
  return results;
}

async function availability(request, apiKey) {
  const input = parseCalendarRequest(request);
  const days = await withMappedStay(apiKey, input.providerMapping, async (client, mapping) => {
    return withProviderStep('availability', async () => {
      const payload = await client.getAvailability(
        mapping.propertyId,
        mapping.roomTypeId,
        input.start,
        input.end,
      );
      return normalizeAvailability(
        payload,
        mapping.propertyId,
        mapping.roomTypeId,
        input.start,
        input.end,
      );
    });
  });
  return { stay: input.stay, start: input.start, end: input.end, days };
}

async function rates(request, apiKey) {
  const input = parseCalendarRequest(request);
  const days = await withMappedStay(apiKey, input.providerMapping, async (client, mapping) => {
    return withProviderStep('rates', async () => {
      const payload = await client.getRates(
        mapping.propertyId,
        mapping.roomTypeId,
        input.start,
        input.end,
      );
      return normalizeRates(payload, input.start, input.end).map((day) => ({
        date: day.date,
        currency: day.currency,
        options: day.priceOptions.map((option) => ({
          nightlyRate: option.pricePerDay,
          minStay: option.minStay,
          maxStay: option.maxStay,
          additionalGuestsFrom: option.additionalGuestsStartsFrom,
          additionalGuestRate: option.pricePerAdditionalGuest,
        })),
      }));
    });
  });
  return { stay: input.stay, start: input.start, end: input.end, days };
}

async function searchCalendar(request, apiKey) {
  const input = parseSearchCalendarRequest(request);
  if (!input.candidates.length) {
    return {
      destination: input.destination,
      guests: input.guests,
      start: input.start,
      end: input.end,
      stays: [],
    };
  }
  if (typeof apiKey !== 'string' || !apiKey.trim()) {
    throw new BookingGatewayError(503, 'service_unavailable', 'Live booking data is unavailable.');
  }
  const client = createLodgifyClient({ apiKey });
  // Each candidate stay is resolved independently. A single stay that fails to
  // load — a provider hiccup, or one malformed rate day in an otherwise healthy
  // month — must not blank the finder for every destination and every date, so a
  // failing candidate drops out and the others stand. This is the same
  // partial-failure tolerance the Results page already applies per stay card;
  // the failure is still logged as a safe diagnostic. Only when no candidate
  // resolves does the whole response fail, so the finder shows its error state
  // rather than a misleading "no availability".
  const settled = await runWithConcurrency(input.candidates, async (candidate) => {
    try {
      const availabilityDays = await withProviderStep('availability', async () => {
        const payload = await client.getAvailability(
          candidate.providerMapping.propertyId,
          candidate.providerMapping.roomTypeId,
          input.start,
          input.end,
        );
        return normalizeAvailability(
          payload,
          candidate.providerMapping.propertyId,
          candidate.providerMapping.roomTypeId,
          input.start,
          input.end,
        );
      });
      const rateDays = await withProviderStep('rates', async () => {
        const payload = await client.getRates(
          candidate.providerMapping.propertyId,
          candidate.providerMapping.roomTypeId,
          input.start,
          input.end,
        );
        return normalizeRates(payload, input.start, input.end);
      });
      const ratesByDate = new Map(rateDays.map((day) => [day.date, day]));
      return {
        stay: candidate.stay,
        days: availabilityDays.map((day) => {
          const rateDay = ratesByDate.get(day.date);
          return {
            date: day.date,
            available: day.available,
            currency: rateDay?.currency ?? null,
            options: (rateDay?.priceOptions ?? []).map((option) => ({
              nightlyRate: option.pricePerDay,
              minStay: option.minStay,
              maxStay: option.maxStay,
            })),
          };
        }),
      };
    } catch (error) {
      if (error instanceof LodgifyProviderError) {
        logProviderError('search-calendar', error);
      }
      return null;
    }
  });
  const stays = settled.filter((stay) => stay !== null);
  if (!stays.length) {
    throw new BookingGatewayError(
      502,
      'booking_data_unavailable',
      'Live booking data is temporarily unavailable.',
    );
  }
  return {
    destination: input.destination,
    guests: input.guests,
    start: input.start,
    end: input.end,
    stays,
  };
}

async function quote(request, apiKey) {
  const input = parseQuoteRequest(request);
  const summary = await withMappedStay(apiKey, input.providerMapping, async (client, mapping) => {
    return withProviderStep('quote', async () => {
      const payload = await client.getQuote(
        mapping.propertyId,
        mapping.roomTypeId,
        input.arrival,
        input.departure,
        input.guests,
      );
      return quoteSummary(payload);
    });
  });
  const result = {
    stay: input.stay,
    arrival: input.arrival,
    departure: input.departure,
    guests: input.guests,
    ...summary,
  };
  if (!input.lang || input.guests.children || input.guests.pets || !isCheckoutCurrency(summary.currency)) {
    return result;
  }

  // Link directly to the quoted provider checkout so the Google tag can decorate the anchor.
  return {
    ...result,
    checkoutUrl: buildLodgifyCheckoutUrl({
      propertyId: input.providerMapping.propertyId,
      lang: input.lang,
      currency: summary.currency,
      arrival: input.arrival,
      departure: input.departure,
      adults: input.guests.adults,
    }),
  };
}

function checkout(request) {
  const input = parseCheckoutRequest(request);
  const location = buildLodgifyCheckoutUrl({
    propertyId: input.providerMapping.propertyId,
    lang: input.lang,
    currency: input.currency,
    arrival: input.arrival,
    departure: input.departure,
    adults: input.adults,
  });
  return new Response(null, {
    status: 302,
    headers: {
      Location: location,
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

const OPERATIONS = Object.freeze({
  availability,
  rates,
  quote,
  checkout,
  'search-calendar': searchCalendar,
});

function jsonResponse(body, status, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      ...extraHeaders,
    },
  });
}

export function createBookingRoute(operationName) {
  const operation = OPERATIONS[operationName];
  if (!operation) throw new Error('Unknown booking gateway operation.');

  return async function onRequest(context) {
    if (context.request.method !== 'GET') {
      return jsonResponse(
        { error: { code: 'method_not_allowed', message: 'Only GET is supported.' } },
        405,
        { Allow: 'GET' },
      );
    }

    try {
      const result = await operation(context.request, context.env?.LODGIFY_API_KEY);
      if (result instanceof Response) return result;
      return jsonResponse(result, 200);
    } catch (error) {
      if (error instanceof BookingGatewayError) {
        return jsonResponse(
          { error: { code: error.code, message: error.message } },
          error.status,
        );
      }
      if (error instanceof LodgifyProviderError) {
        logProviderError(operationName, error);
      }
      if (
        operationName === 'quote'
        && error instanceof LodgifyProviderError
        && [400, 409, 422].includes(error.httpStatus)
      ) {
        return jsonResponse(
          { error: { code: 'quote_unavailable', message: 'A current quote is unavailable for this stay.' } },
          409,
        );
      }
      return jsonResponse(
        { error: { code: 'booking_data_unavailable', message: 'Live booking data is temporarily unavailable.' } },
        502,
      );
    }
  };
}
