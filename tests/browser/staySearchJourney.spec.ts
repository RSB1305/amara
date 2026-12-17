import { expect, test, type Page, type Route } from '@playwright/test';
import { dev } from 'astro';
import { fileURLToPath } from 'node:url';

const PORT = 4326;
const ORIGIN = 'http://127.0.0.1:' + PORT;
const DESKTOP = { width: 1280, height: 900 };
const MOBILE = { width: 390, height: 844 };
const STAYS = ['farah', 'lounis', 'zaid', 'maha', 'playa', 'tarifa'];
const SEARCH_STAYS = [
  { stay: 'farah', destination: 'frigiliana', capacity: 2, nightlyRate: 121 },
  { stay: 'lounis', destination: 'frigiliana', capacity: 2, nightlyRate: 109 },
  { stay: 'zaid', destination: 'frigiliana', capacity: 2, nightlyRate: 135 },
  { stay: 'maha', destination: 'frigiliana', capacity: 2, nightlyRate: 146 },
  { stay: 'playa', destination: 'nerja', capacity: 2, nightlyRate: 173 },
  { stay: 'tarifa', destination: 'tarifa', capacity: 4, nightlyRate: 188 }
] as const;

let astroServer: Awaited<ReturnType<typeof dev>> | undefined;

test.beforeAll(async () => {
  astroServer = await dev({
    root: fileURLToPath(new URL('../../', import.meta.url)),
    server: { host: '127.0.0.1', port: PORT },
    logLevel: 'silent'
  });
});

test.afterAll(async () => {
  await astroServer?.stop();
});

const futureIso = (days: number) => {
  const date = new Date();
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

const enumerateDays = (start: string, end: string) => {
  const result: string[] = [];
  const current = new Date(start + 'T00:00:00.000Z');
  const last = new Date(end + 'T00:00:00.000Z');
  while (current <= last) {
    result.push(current.toISOString().slice(0, 10));
    current.setUTCDate(current.getUTCDate() + 1);
  }
  return result;
};

type GatewayOptions = {
  unavailable?: Set<string>;
  unavailableDates?: Set<string>;
  technicalError?: Set<string>;
  quoteError?: Set<string>;
  quoteUnavailable?: Set<string>;
  searchCalendarFailures?: number;
};

async function mockGateway(page: Page, options: GatewayOptions = {}) {
  const requests: URL[] = [];
  let remainingSearchCalendarFailures = options.searchCalendarFailures ?? 0;
  await page.route('**/api/booking/**', async (route: Route) => {
    const url = new URL(route.request().url());
    requests.push(url);
    const stay = url.searchParams.get('stay') || '';
    const operation = url.pathname.split('/').pop();
    if (operation === 'search-calendar') {
      if (remainingSearchCalendarFailures > 0) {
        remainingSearchCalendarFailures -= 1;
        await route.fulfill({
          status: 502,
          contentType: 'application/json',
          body: JSON.stringify({ error: { code: 'booking_data_unavailable' } })
        });
        return;
      }
      const destination = url.searchParams.get('destination') || '';
      const guests = Number(url.searchParams.get('guests'));
      const start = url.searchParams.get('start') || '';
      const end = url.searchParams.get('end') || '';
      const candidates = SEARCH_STAYS.filter((candidate) =>
        (destination === 'all' || candidate.destination === destination) &&
        candidate.capacity >= guests
      );
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          destination,
          guests,
          start,
          end,
          stays: candidates.map((candidate) => ({
            stay: candidate.stay,
            days: enumerateDays(start, end).map((date) => ({
              date,
              available:
                !options.unavailable?.has(candidate.stay) &&
                !options.unavailableDates?.has(date),
              currency: 'EUR',
              options: [{ nightlyRate: candidate.nightlyRate, minStay: 3, maxStay: 45 }]
            }))
          }))
        })
      });
      return;
    }
    if (options.technicalError?.has(stay) || (operation === 'quote' && options.quoteError?.has(stay))) {
      await route.fulfill({
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({ error: { code: 'booking_data_unavailable', message: 'Live booking data is temporarily unavailable.' } })
      });
      return;
    }
    if (operation === 'quote' && options.quoteUnavailable?.has(stay)) {
      await route.fulfill({
        status: 409,
        contentType: 'application/json',
        body: JSON.stringify({ error: { code: 'quote_unavailable', message: 'A current quote is unavailable for this stay.' } })
      });
      return;
    }
    if (operation === 'availability') {
      const start = url.searchParams.get('start') || '';
      const end = url.searchParams.get('end') || '';
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          stay,
          start,
          end,
          days: enumerateDays(start, end).map((date) => ({
            date,
            available:
              !options.unavailable?.has(stay) &&
              !options.unavailableDates?.has(date)
          }))
        })
      });
      return;
    }
    if (operation === 'quote') {
      const adults = Number(url.searchParams.get('adults'));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          stay,
          arrival: url.searchParams.get('arrival'),
          departure: url.searchParams.get('departure'),
          guests: { adults, children: 0, pets: 0 },
          currency: 'EUR',
          grossTotal: 700 + STAYS.indexOf(stay) * 33
        })
      });
      return;
    }
    const start = url.searchParams.get('start') || '';
    const end = url.searchParams.get('end') || '';
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        stay,
        start,
        end,
        days: enumerateDays(start, end).map((date) => ({
          date,
          currency: 'EUR',
          options: [{ nightlyRate: 117, minStay: 1, maxStay: 45, additionalGuestsFrom: null, additionalGuestRate: 0 }]
        }))
      })
    });
  });
  return requests;
}

const searchUrl = (destination: string, arrival: string, departure: string, guests = 2) =>
  ORIGIN + '/en/stays/availability-booking?destination=' + destination + '&arrival=' + arrival +
  '&departure=' + departure + '&guests=' + guests;

test('homepage finder refreshes live dates for destination changes and returns quoted stays', async ({ page }) => {
  test.setTimeout(45_000);
  await page.setViewportSize(DESKTOP);
  const arrival = futureIso(3);
  const departure = futureIso(10);
  const requests = await mockGateway(page, { unavailableDates: new Set([departure]) });
  await page.goto(ORIGIN + '/en', { waitUntil: 'domcontentloaded' });
  const homeFinder = page.locator('[data-am-stay-search-variant="home"]');
  const overlayRadius = await page.locator('body').evaluate((body) => {
    const probe = document.createElement('div');
    probe.style.borderRadius = 'var(--radius-overlay)';
    body.append(probe);
    const resolvedRadius = getComputedStyle(probe).borderRadius;
    probe.remove();
    return resolvedRadius;
  });
  await expect(homeFinder).toHaveCSS('border-radius', overlayRadius);
  const destinationSelect = page.locator('[data-am-stay-search-destination]');
  const destinationTrigger = page.locator(
    '[data-am-select-menu="destination"] [data-am-select-menu-trigger]'
  );
  const destinationPopover = page.locator(
    '[data-am-select-menu="destination"] [data-am-select-menu-popover]'
  );
  await expect(destinationSelect).toBeHidden();
  await expect(page.locator('[data-am-stay-search-guests]')).toBeHidden();
  await expect(destinationTrigger).toBeVisible();
  await expect(page.locator('[data-am-select-menu="guests"] [data-am-select-menu-trigger]')).toBeVisible();
  const nativeDateFields = page.locator('.am-stay-search__native-date');
  await expect(nativeDateFields).toHaveCount(2);
  await expect(nativeDateFields.nth(0)).toBeHidden();
  await expect(nativeDateFields.nth(1)).toBeHidden();
  await expect(page.locator('[data-am-stay-search-arrival-trigger]')).toBeVisible();
  expect(requests).toHaveLength(0);
  await expect(page.getByRole('button', { name: 'Check availability' })).toHaveCount(0);
  await destinationTrigger.click();
  await expect(destinationPopover).toBeVisible();
  await expect(destinationPopover).toHaveCSS('border-radius', overlayRadius);
  await expect(destinationPopover.getByRole('option')).toHaveCount(4);
  await destinationPopover.locator('[data-am-select-menu-option="nerja"]').click();
  await expect(destinationSelect).toHaveValue('nerja');
  const submit = page.getByRole('button', { name: 'Check availability' });
  await expect(submit).toBeVisible();
  await expect(submit).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Close calendar' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Start over' })).toBeDisabled();
  await expect.poll(() => requests.filter((url) => url.pathname.endsWith('/search-calendar')).length).toBe(2);
  await expect(page.locator('.am-booking-calendar__month')).toHaveCount(2);
  await expect(page.locator('[data-am-booking-day="' + arrival + '"] .am-booking-calendar__day-price')).toContainText('from');
  await expect(page.locator('[data-am-booking-day="' + arrival + '"] .am-booking-calendar__day-price')).toContainText('€173');
  await destinationTrigger.click();
  await destinationPopover.locator('[data-am-select-menu-option="frigiliana"]').click();
  await expect.poll(() => requests.filter((url) => url.pathname.endsWith('/search-calendar')).length).toBe(4);
  await expect(page.locator('[data-am-booking-day="' + arrival + '"] .am-booking-calendar__day-price')).toContainText('€109');
  expect(requests.filter((url) => url.pathname.endsWith('/search-calendar')).map((url) =>
    url.searchParams.get('destination'))).toEqual(['nerja', 'nerja', 'frigiliana', 'frigiliana']);
  await page.locator('[data-am-booking-day="' + arrival + '"]').click();
  await expect(page.locator('.am-booking-calendar__day-price')).toHaveCount(0);
  await expect(page.locator('[data-am-booking-calendar-status]')).toContainText('Minimum stay');
  await expect(page.locator('[data-am-booking-calendar-status]')).toHaveAttribute(
    'data-am-booking-calendar-status-state',
    'minimum-stay'
  );
  const earlierArrival = futureIso(2);
  const earlierArrivalButton = page.locator('[data-am-booking-day="' + earlierArrival + '"]');
  await expect(earlierArrivalButton).toBeEnabled();
  await expect(earlierArrivalButton).toHaveAttribute('data-am-booking-selection', 'arrival');
  await earlierArrivalButton.click();
  await expect(page.locator('[data-am-stay-search-arrival]')).toHaveValue(earlierArrival);
  await expect(page.locator('[data-am-stay-search-departure]')).toHaveValue('');
  await page.getByRole('button', { name: 'Start over' }).click();
  await expect(page.locator('[data-am-stay-search-arrival]')).toHaveValue('');
  await expect(page.getByRole('button', { name: 'Start over' })).toBeDisabled();
  await page.locator('[data-am-booking-day="' + arrival + '"]').click();
  const departureButton = page.locator('[data-am-booking-day="' + departure + '"]');
  await expect(departureButton).toBeEnabled();
  await departureButton.click();
  await expect(submit).toBeEnabled();
  await expect(page.locator('[data-am-booking-calendar-status]')).toContainText(
    'Your dates are set'
  );
  await page.locator('[data-am-booking-day="' + arrival + '"]').click();
  await expect(page.locator('[data-am-stay-search-departure]')).toHaveValue('');
  await expect(submit).toBeDisabled();
  await expect(departureButton).toBeEnabled();
  await departureButton.click();
  await submit.click();
  await expect(page).toHaveURL(searchUrl('frigiliana', arrival, departure));
  await expect(page.locator('[data-am-stay-result]:visible')).toHaveCount(4);
  expect(requests).toHaveLength(12);
  expect(requests.filter((url) => url.pathname.endsWith('/rates'))).toHaveLength(0);
  await expect(page.locator('[data-am-stay-result-price]:visible').first()).toContainText('€');
  const publicHtml = await page.locator('html').textContent();
  expect(publicHtml).not.toContain('Lodgify');
  expect(publicHtml).not.toContain('Provider');
});

test('finder explains a broken stay range and resets for a new arrival', async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  const arrival = futureIso(20);
  const firstValidDeparture = futureIso(23);
  const blockedNight = firstValidDeparture;
  const invalidDeparture = futureIso(26);
  const laterArrival = futureIso(29);
  await mockGateway(page, { unavailableDates: new Set([blockedNight]) });
  await page.goto(ORIGIN + '/en/stays/availability-booking?destination=frigiliana');
  await page.getByRole('button', { name: 'Choose arrival' }).click();
  const arrivalButton = page.locator('[data-am-booking-day="' + arrival + '"]');
  await expect(arrivalButton).toBeEnabled();
  await arrivalButton.click();

  const validDepartureButton = page.locator(
    '[data-am-booking-day="' + firstValidDeparture + '"]'
  );
  const invalidDepartureButton = page.locator(
    '[data-am-booking-day="' + invalidDeparture + '"]'
  );
  await expect(validDepartureButton).toBeEnabled();
  await expect(invalidDepartureButton).toBeEnabled();
  await expect(invalidDepartureButton).toHaveAttribute(
    'data-am-booking-restriction',
    'stay-continuity'
  );
  await expect(invalidDepartureButton).not.toHaveAttribute('aria-label', /Available/);
  await expect(invalidDepartureButton).toHaveAttribute('aria-label', /No single place/);
  await validDepartureButton.hover();
  await expect(page.locator('[data-range="middle"]')).not.toHaveCount(0);
  await invalidDepartureButton.hover();
  await expect(page.locator('[data-range="middle"]')).toHaveCount(0);
  await invalidDepartureButton.click();
  await expect(page.locator('[data-am-booking-calendar-status]')).toContainText(
    'None of the places in this search is available for the whole stay'
  );
  const otherPlaces = page.locator('[data-am-booking-calendar-status] a');
  await expect(otherPlaces).toHaveAttribute('href', searchUrl('all', arrival, invalidDeparture).slice(ORIGIN.length));
  await expect(page.locator('[data-am-stay-search-arrival]')).toHaveValue('');
  await expect(page.locator('[data-am-stay-search-departure]')).toHaveValue('');
  await expect(page.getByRole('button', { name: 'Choose arrival' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Check availability' })).toBeDisabled();

  const laterArrivalButton = page.locator('[data-am-booking-day="' + laterArrival + '"]');
  await expect(laterArrivalButton).toBeEnabled();
  await laterArrivalButton.click();
  await expect(otherPlaces).toHaveCount(0);
  await expect(page.locator('[data-am-stay-search-arrival]')).toHaveValue(laterArrival);
  await expect(page.locator('[data-am-stay-search-departure]')).toHaveValue('');
  await expect(page.locator('[data-am-booking-calendar-status]')).toContainText(
    'Minimum stay from this arrival'
  );
});

test('finder retries transient live-calendar failures once', async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  const requests = await mockGateway(page, { searchCalendarFailures: 2 });
  await page.goto(ORIGIN + '/en/stays/availability-booking?destination=frigiliana');
  await page.getByRole('button', { name: 'Choose arrival' }).click();
  await expect.poll(() => requests.filter(
    (url) => url.pathname.endsWith('/search-calendar')
  ).length).toBe(4);
  await expect(page.locator('[data-am-booking-calendar-status]')).toContainText(
    'Choose arrival and departure'
  );
});

test('candidate sets issue only availability plus quotes with controlled destination counts', async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  const arrival = futureIso(20);
  const departure = futureIso(48); // The maximum stay covers 28 occupied nights.
  for (const [destination, expected] of [['nerja', 2], ['tarifa', 2], ['all', 12]] as const) {
    const requests = await mockGateway(page);
    await page.goto(searchUrl(destination, arrival, departure));
    const cards = destination === 'all' ? 6 : 1;
    await expect(page.locator('[data-am-stay-result]:visible')).toHaveCount(cards);
    await expect(page.locator('#stay-search-title')).toHaveText(
      cards === 1 ? 'One place is available' : '6 places are available'
    );
    await expect(page.locator('[data-am-stay-search-summary]')).toContainText('28 nights');
    await expect(page.locator('[data-am-stay-result-price]:visible').first()).toBeInViewport();
    expect(requests).toHaveLength(expected);
    for (const request of requests) {
      if (request.pathname.endsWith('/availability')) expect(request.searchParams.get('end')).toBe(futureIso(47));
      else expect(request.searchParams.get('departure')).toBe(departure);
    }
    expect(Math.max(...STAYS.map((stay) => requests.filter((url) => url.searchParams.get('stay') === stay).length))).toBeLessThanOrEqual(2);
    await page.unroute('**/api/booking/**');
  }
});

test('empty availability and technical failures remain distinct', async ({ page }) => {
  const arrival = futureIso(30);
  const departure = futureIso(37);
  const unavailableRequests = await mockGateway(page, { unavailable: new Set(['farah', 'lounis', 'zaid', 'maha']) });
  await page.goto(searchUrl('frigiliana', arrival, departure));
  await expect(page.locator('[data-am-stay-search-empty]')).toBeVisible();
  await expect(page.locator('[data-am-stay-search-empty-copy]')).toContainText('no stays you can book for your chosen dates');
  await expect(page.locator('[data-am-stay-search-warning]')).toBeHidden();
  expect(unavailableRequests).toHaveLength(4);

  await page.unroute('**/api/booking/**');
  const errorRequests = await mockGateway(page, { technicalError: new Set(['playa']) });
  await page.goto(searchUrl('nerja', arrival, departure));
  await expect(page.locator('[data-am-stay-search-warning]')).toBeHidden();
  await expect(page.locator('[data-am-stay-search-empty]')).toBeVisible();
  await expect(page.locator('[data-am-stay-search-empty-copy]')).toContainText('cannot load availability and prices');
  expect(errorRequests).toHaveLength(1);
});

test('quote restrictions hide the affected stay without showing a technical warning', async ({ page }) => {
  const arrival = futureIso(30);
  const departure = futureIso(33);
  const requests = await mockGateway(page, { quoteUnavailable: new Set(['lounis']) });
  await page.goto(searchUrl('frigiliana', arrival, departure));

  await expect(page.locator('[data-am-stay-result]:visible')).toHaveCount(3);
  await expect(page.locator('[data-am-stay-result="lounis"]')).toBeHidden();
  await expect(page.locator('[data-am-stay-search-warning]')).toBeHidden();
  await expect(page.locator('[data-am-stay-search-empty]')).toBeHidden();
  expect(requests).toHaveLength(8);
  await page.goto(ORIGIN + '/en/stays/frigiliana/la-amara-lounis?arrival=' + arrival + '&departure=' + departure + '&guests=2');
  await expect(page.locator('[data-am-booking-result]')).toHaveAttribute('data-state', 'unavailable');
  const alternatives = page.locator('[data-am-alternatives-grid] [data-am-stay-result]');
  await expect(alternatives).toHaveCount(2);
  expect(await alternatives.evaluateAll(cards => cards.map(card => card.getAttribute('data-am-stay-result'))))
    .toEqual(['farah', 'zaid']);
  await expect(alternatives.first().locator('[data-am-stay-result-price]')).toContainText('700');
  expect(requests.slice(9).every(url => ['farah', 'zaid'].includes(url.searchParams.get('stay')!))).toBe(true);
  await page.locator('[data-am-booking-arrival-trigger]').click();
  await expect(page.locator('[data-am-booking-calendar-status]')).toHaveText('Not available');
  await expect(page.locator('[data-am-booking-checkout]')).not.toHaveAttribute('href', /.+/);
});

test('a partial technical failure keeps valid results and shows a neutral warning', async ({ page }) => {
  const arrival = futureIso(30);
  const departure = futureIso(33);
  const requests = await mockGateway(page, { quoteError: new Set(['lounis']) });
  await page.goto(searchUrl('frigiliana', arrival, departure));

  await expect(page.locator('[data-am-stay-result]:visible')).toHaveCount(3);
  await expect(page.locator('[data-am-stay-search-warning]')).toBeVisible();
  await expect(page.locator('[data-am-stay-search-warning]')).toContainText(
    'We could not check every stay right now'
  );
  const before = requests.length;
  await page.goto(ORIGIN + '/en/stays/frigiliana/la-amara-lounis?arrival=' + arrival + '&departure=' + departure + '&guests=2');
  await expect(page.locator('[data-am-booking-result]')).toHaveAttribute('data-state', 'error');
  await expect(page.locator('[data-am-alternatives]')).toBeHidden();
  expect(requests).toHaveLength(before + 1);
});

test('result handoff preserves provider-neutral search state and primes the stay quote', async ({ page }) => {
  const arrival = futureIso(40);
  const departure = futureIso(47);
  const requests = await mockGateway(page);
  await page.goto(searchUrl('frigiliana', arrival, departure));
  const maha = page.locator('[data-am-stay-result="maha"]');
  await expect(maha).toBeVisible();
  await expect(maha.locator('[data-am-stay-booking-link]')).toHaveAttribute(
    'href',
    new RegExp('/en/stays/frigiliana/la-amara-maha\\?arrival=' + arrival + '&departure=' + departure + '&guests=2')
  );
  const beforeHandoff = requests.length;
  await maha.locator('[data-am-stay-booking-link]').click();
  await expect(page).toHaveURL(new RegExp('/en/stays/frigiliana/la-amara-maha\\?arrival=' + arrival + '&departure=' + departure + '&guests=2'));
  await expect.poll(() => requests.length).toBe(beforeHandoff + 1);
  expect(requests[beforeHandoff]?.pathname).toMatch(/\/quote$/);
  await expect(page.locator('[data-am-booking-arrival-value]')).not.toHaveText('Choose arrival');
  await expect(page.locator('[data-am-booking-guests]')).toHaveValue('2');
  await page.locator('[data-am-booking-arrival-trigger]').click();
  await expect.poll(() => requests.length).toBe(beforeHandoff + 5);
  expect(requests.slice(beforeHandoff + 1).every((url) =>
    url.pathname.endsWith('/availability') || url.pathname.endsWith('/rates'))).toBe(true);

  await page.locator('[data-am-booking-calendar-close]').click();
  const beforeCompare = requests.length;
  await page.goto(ORIGIN + '/en/stays/frigiliana/la-amara-zaid');
  await expect(page.locator('[data-am-booking-arrival]')).toHaveValue(arrival);
  await expect(page.locator('[data-am-booking-departure]')).toHaveValue(departure);
  await expect(page.locator('[data-am-trip-quote]')).toBeVisible();
  expect(requests).toHaveLength(beforeCompare);
  await page.locator('[data-am-trip-quote]').click();
  await expect(page.locator('[data-am-booking-result]')).toHaveAttribute('data-state', 'available');
  expect(requests.at(-1)?.searchParams.get('stay')).toBe('zaid');

  await page.goto(ORIGIN + '/en/stays/availability-booking?destination=tarifa');
  await expect(page.locator('[data-am-stay-search-arrival]')).toHaveValue(arrival);
  await expect(page.locator('[data-am-stay-search-destination]')).toHaveValue('tarifa');
  await expect(page.locator('[data-am-search-resume]')).toBeVisible();
  expect(requests).toHaveLength(beforeCompare + 1);
  await page.locator('[data-am-search-resume]').click();
  await expect(page.locator('[data-am-stay-result="tarifa"]')).toBeVisible();
  await expect(page.locator('[data-am-stay-search-form]')).toBeHidden();
  await page.getByRole('button', { name: 'Change trip details' }).click();
  await expect(page.locator('[data-am-stay-search-arrival]')).toHaveValue(arrival);
  await page.locator('[data-am-select-menu="destination"] [data-am-select-menu-trigger]').click();
  await page.locator('[data-am-select-menu-option="nerja"]').click();
  await expect(page).toHaveURL(searchUrl('nerja', arrival, departure));
  await expect(page.locator('[data-am-stay-result="tarifa"]')).toBeHidden();
  await expect(page.locator('[data-am-stay-result="playa"]')).toBeVisible();
});

test('mobile finder uses one month and results stay in a single column without overflow', async ({ page }) => {
  await page.setViewportSize(MOBILE);
  const requests = await mockGateway(page);
  await page.goto(ORIGIN + '/en');
  // The consent banner sits over the lower calendar rows on a phone; which row
  // futureIso(2) lands in depends on the date, so settle it first as the
  // calendar spec does.
  await page.locator('[data-am-consent-choice="necessary"]').click();
  await page.getByRole('button', { name: 'Arrival' }).click();
  await expect(page.locator('.am-booking-calendar__month')).toHaveCount(1);
  await expect.poll(() => requests.length).toBe(1);
  expect(requests[0].pathname).toContain('/search-calendar');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(MOBILE.width);

  const partialArrival = futureIso(2);
  // The phone shows only the current month; in its last two days futureIso(2)
  // falls into the next one, so page forward once before picking it.
  if (partialArrival.slice(0, 7) !== futureIso(0).slice(0, 7)) {
    await page.locator('[data-am-booking-calendar-next]').click();
  }
  await page.locator('[data-am-booking-day="' + partialArrival + '"]').click();
  await expect(page.locator('[data-am-stay-search-arrival]')).toHaveValue(partialArrival);
  await page.mouse.click(5, 5);
  await expect(page.locator('[data-am-stay-search-arrival]')).toHaveValue('');
  await expect(page.locator('[data-am-booking-calendar]')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Start over' })).toBeDisabled();

  // A minimum spanning the month boundary must not clear the selected arrival.
  await page.locator('[data-am-booking-calendar-next]').click();
  const monthDays = page.locator('[data-am-booking-day]');
  const penultimate = monthDays.nth(-2);
  const selectedArrival = await penultimate.getAttribute('data-am-booking-day');
  await penultimate.click();
  await expect(monthDays.last()).toHaveAttribute('data-am-booking-restriction', 'minimum-stay');
  await monthDays.last().click();
  await expect(page.locator('[data-am-stay-search-arrival]')).toHaveValue(selectedArrival!);
  await expect(page.locator('[data-am-booking-calendar-status]')).toContainText('at least 3 nights');
  await page.locator('[data-am-booking-calendar-next]').click();
  await expect(page.locator('[data-am-booking-calendar-status]')).toContainText('Earliest possible departure');
  await expect(monthDays.nth(1)).toHaveAttribute('aria-label', /Available/);

  await page.goto(searchUrl('nerja', futureIso(50), futureIso(57)));
  await expect(page.locator('[data-am-stay-result]:visible')).toHaveCount(1);
  const boxes = await page.locator('[data-am-stay-result]:visible').evaluateAll((items) => items.map((item) => item.getBoundingClientRect().width));
  expect(boxes[0]).toBeGreaterThan(300);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(MOBILE.width);

  for (const guests of [3, 4]) {
    await page.goto(searchUrl('tarifa', futureIso(50), futureIso(57), guests));
    await expect(page.locator('[data-am-stay-search-guests]')).toHaveValue(String(guests));
    const tarifaCard = page.locator('[data-am-stay-result="tarifa"]');
    await expect(tarifaCard).toBeVisible();
    await expect(tarifaCard).toContainText('Up to 4 guests');
  }
  const beforeCapacity = requests.length;
  await page.goto(ORIGIN + '/en/stays/frigiliana/la-amara-zaid');
  await expect(page.locator('[data-am-booking-guests]')).toHaveValue('4');
  await expect(page.locator('[data-am-booking-result]')).toHaveAttribute('data-state', 'capacity');
  await expect(page.locator('[data-am-booking-checkout]')).toBeHidden();
  expect(requests).toHaveLength(beforeCapacity);
  await page.locator('[data-am-trip-clear]').click();
  await page.goto(ORIGIN + '/en/stays/availability-booking');
  await expect(page.locator('[data-am-stay-search-arrival]')).toHaveValue('');
  await expect(page.locator('[data-am-stay-search-guests]')).toHaveValue('2');
  await expect(page.locator('[data-am-stay-search-destination]')).toHaveValue('all');

  const dates = '?arrival=' + futureIso(50) + '&departure=' + futureIso(57) + '&guests=2';
  await page.unroute('**/api/booking/**');
  const rejected = new Set(['zaid', 'lounis', 'tarifa']);
  const occupied = new Set(['farah']);
  const checks = await mockGateway(page, { quoteUnavailable: rejected, unavailable: occupied });
  const zaid = ORIGIN + '/en/stays/frigiliana/la-amara-zaid' + dates;
  await page.goto(zaid);
  const suggestions = page.locator('[data-am-alternatives-grid]');
  const maha = suggestions.locator('[data-am-stay-result="maha"]');
  await expect(maha).toBeVisible();
  await expect(suggestions.locator('[data-am-stay-result]')).toHaveCount(1);
  await expect(maha.locator('[data-am-stay-result-price]')).toContainText('799');
  await expect(page.getByRole('heading', { name: 'For your original dates' })).toBeVisible();
  expect(checks.some(url => ['playa', 'tarifa'].includes(url.searchParams.get('stay')!))).toBe(false);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(MOBILE.width);
  await maha.locator('[data-am-stay-booking-link]').click();
  await expect(page).toHaveURL(ORIGIN + '/en/stays/frigiliana/la-amara-maha' + dates + '&destination=frigiliana');
  await expect(page.locator('[data-am-booking-result]')).toHaveAttribute('data-state', 'available');
  await expect(page.locator('[data-am-booking-price]')).toContainText('799');

  occupied.add('maha');
  await page.goto(zaid);
  await expect(suggestions.locator('[data-am-stay-result="playa"]')).toBeVisible();
  await expect(suggestions.locator('[data-am-stay-booking-link]')).toHaveAttribute(
    'href', '/en/stays/nerja/la-amara-playa' + dates + '&destination=nerja'
  );
  await page.locator('[data-am-trip-clear]').click();
  await expect(suggestions.locator('[data-am-stay-result]')).toHaveCount(0);

  const beforeTarifa = checks.length;
  await page.goto(ORIGIN + '/en/stays/tarifa/la-amara-family-and-surf' + dates);
  await expect(page.locator('[data-am-alternatives-all]')).toHaveAttribute(
    'href', searchUrl('all', futureIso(50), futureIso(57)).slice(ORIGIN.length)
  );
  expect(checks).toHaveLength(beforeTarifa + 1);

  // Only an explicit request checks other dates for the original rental.
  rejected.delete('tarifa');
  await page.getByRole('button', { name: 'Check other dates for Family & Surf' }).click();
  const options = page.locator('[data-am-flexible-options] li');
  await expect(options).toHaveCount(2);
  await expect(options.first()).toContainText('865');
  await expect(options.first()).toContainText('One extra night');
  await expect(options.first()).toContainText('8 nights');
  await expect(options.last()).toContainText('7 nights');
  await expect(page.locator('[data-am-flexible-help]')).toBeHidden();
  await expect(page.locator('[data-am-original-dates]')).toBeHidden();
  await expect(page.locator('[data-am-booking-arrival]')).toHaveValue(futureIso(50));
  await expect(page.locator('[data-am-booking-departure]')).toHaveValue(futureIso(57));
  await expect(page.locator('[data-am-booking-checkout]')).toBeHidden();
  const shifted = checks.slice(beforeTarifa + 1);
  expect(shifted.every(url => url.searchParams.get('stay') === 'tarifa')).toBe(true);
  expect(shifted.filter(url => url.pathname.endsWith('/quote'))
    .map(url => [url.searchParams.get('arrival'), url.searchParams.get('departure')]).sort())
    .toEqual([[futureIso(49), futureIso(56)], [futureIso(50), futureIso(58)]]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(MOBILE.width);

  const beforeChoice = checks.length;
  await options.first().getByRole('button').click();
  await expect(page.locator('[data-am-booking-result]')).toHaveAttribute('data-state', 'available');
  expect(checks).toHaveLength(beforeChoice + 1);
  expect(checks[beforeChoice].searchParams.get('arrival')).toBe(futureIso(50));
  expect(checks[beforeChoice].searchParams.get('departure')).toBe(futureIso(58));
  expect(checks[beforeChoice].searchParams.get('adults')).toBe('2');
  await expect(options).toHaveCount(0);
});

test('all five utility routes are noindex and localized without starting a search', async ({ page }) => {
  const routes = [
    ['/en/stays/availability-booking', 'Destination'], ['/de/unterkuenfte/verfuegbarkeit-buchung', 'Reiseziel'],
    ['/alojamientos/disponibilidad-reserva', 'Destino'], ['/nl/verblijven/beschikbaarheid-boeking', 'Bestemming'], ['/sv/boenden/tillganglighet-bokning', 'Resmål']
  ] as const;
  for (const [path, label] of routes) {
    const requests = await mockGateway(page);
    await page.goto(ORIGIN + path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
    await expect(page.getByText(label, { exact: true }).first()).toBeVisible();
    expect(requests).toHaveLength(0);
    await page.unroute('**/api/booking/**');
  }
});
