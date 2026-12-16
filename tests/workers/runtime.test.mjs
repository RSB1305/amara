import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { after, before, mock, test } from 'node:test';
import { createTestHarness } from 'wrangler';
import { getLodgifyStayMapping } from '../../booking-gateway/stays.mjs';
import { guestDocuments } from '../../dist-workers/guest-documents.mjs';
import {
  GUEST_GUIDE_SEGMENTS,
  experienceAccessHref,
  experienceGuideHubHref,
  guestGuideRootHref
} from '../../guest-experience/guide-routes.mjs';
import { madridDateString, sealExperienceSession } from '../../guest-experience/session.mjs';
import { PUBLIC_ROUTES, buildPublicRoutePath } from '../../src/lib/publicRouteManifest.mjs';

process.env.WRANGLER_WRITE_LOGS = 'false';
process.env.CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV = 'false';

const preview = 'https://amara-lodging-migration-staging.example.workers.dev';
const production = 'https://amara-lodging.es';
const languages = Object.keys(GUEST_GUIDE_SEGMENTS);
const publicDir = 'dist-workers/public';
const testSecrets = {
  LODGIFY_API_KEY: 'synthetic-booking-key-for-worker-tests',
  AEMET_API_KEY: 'synthetic-weather-key-for-worker-tests',
  AMARA_EXPERIENCE_SESSION_SECRET: 'synthetic-session-secret-for-worker-tests-only'
};
const staging = { configPath: './wrangler.jsonc', env: 'staging' };
const server = createTestHarness({ workers: [{ ...staging, secrets: testSecrets }] });
const bookingOperations = ['availability', 'rates', 'quote', 'search-calendar', 'checkout'];
const aemetRoutes = ['frigiliana', 'nerja', 'tarifa', 'tarifa-kite', 'tarifa-warnings'];
const dateIn = (days) => madridDateString(new Date(Date.now() + days * 86_400_000));
const arrival = dateIn(2);
const departure = dateIn(6);
const end = dateIn(3);
const booking = {
  id: 'synthetic-booking-worker-test',
  property_id: getLodgifyStayMapping('maha').propertyId,
  arrival,
  departure,
  status: 'Booked',
  guest: { first_name: 'Synthetic' }
};
const calendar = `stay=maha&start=${arrival}&end=${end}`;
const quote = `stay=maha&arrival=${arrival}&departure=${departure}&adults=2`;
let upstreamCalls = 0;
let refusedRequests = 0;
let bookingStatus = booking.status;
let quoteStatus = 200;
let weatherStatus = 200;

before(async () => {
  const localFetch = globalThis.fetch;
  mock.method(globalThis, 'fetch', async (input, init) => {
    const request = new Request(input, init);
    const url = new URL(request.url);
    if (['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) return localFetch(input, init);
    upstreamCalls++;
    const path = url.pathname;
    if (request.method === 'GET' && url.origin === 'https://api.lodgify.com' &&
        request.headers.get('X-ApiKey') === testSecrets.LODGIFY_API_KEY) {
      if (path === '/v2/reservations/bookings') return Response.json({ items: [booking] });
      if (path === '/v2/reservations/bookings/' + booking.id) {
        return Response.json({ ...booking, status: bookingStatus });
      }
      if (path.startsWith('/v2/availability/')) {
        const [, , , propertyId, roomTypeId] = path.split('/');
        return Response.json([{
          property_id: propertyId,
          room_type_id: roomTypeId,
          periods: [
            { start: arrival, end: arrival, available: true, closed_period: null },
            { start: end, end, available: false, closed_period: true }
          ]
        }]);
      }
      if (path === '/v2/rates/calendar') {
        return Response.json({
          rate_settings: { currency_code: 'EUR' },
          calendar_items: [arrival, end].map((date) => ({
            date, prices: [{ price_per_day: 172, min_stay: 3, max_stay: 14 }]
          }))
        });
      }
      if (path.startsWith('/v2/quote/')) {
        return Response.json({ currency_code: 'EUR', total_including_vat: 688 }, { status: quoteStatus });
      }
    }
    if (request.method === 'GET' && url.origin === 'https://opendata.aemet.es') {
      if (path.startsWith('/opendata/api/prediccion/especifica/municipio/diaria/')) {
        return Response.json({ estado: 200, datos: url.origin + '/opendata/sh/worker-test' });
      }
      if (path === '/opendata/sh/worker-test') {
        return Response.json([{
          elaborado: '2026-08-27T11:20:00',
          prediccion: { dia: [{ fecha: arrival, temperatura: { maxima: 31, minima: 21 } }] }
        }]);
      }
    }
    if (request.method === 'GET' && url.origin === 'https://api.open-meteo.com' && path === '/v1/forecast') {
      return Response.json({ current: {}, hourly: {}, daily: {} }, { status: weatherStatus });
    }
    refusedRequests++;
    throw new Error('Unexpected mocked upstream operation.');
  });
  await server.listen();
});

after(async () => {
  await server.close();
  mock.restoreAll();
  assert.equal(refusedRequests, 0, 'No unregistered provider destinations or write operations');
});

function get(path, init, origin = preview) {
  return server.fetch(origin + path, { redirect: 'manual', ...init });
}

function login(lang, firstName = booking.guest.first_name) {
  return get('/api/guest/session', {
    method: 'POST',
    headers: { Origin: preview, 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang, firstName, arrival })
  });
}

function cookieFrom(response) {
  const cookie = response.headers.get('set-cookie');
  assert.ok(cookie?.startsWith('__Host-amara_experience='));
  assert.ok(cookie.includes('HttpOnly; Secure; SameSite=Lax'));
  assert.ok(!cookie.includes('Domain='));
  return cookie.split(';')[0];
}

test('published public routes serve the identical Astro document in every locale', async () => {
  for (const route of PUBLIC_ROUTES) {
    for (const lang of route.locales) {
      const path = buildPublicRoutePath(route.key, lang);
      const file = path === '/' ? 'index.html' : path.slice(1) + '.html';
      const response = await get(path);
      assert.equal(response.status, 200, path);
      assert.ok(await response.text() === await readFile(join('dist', file), 'utf8'), path);
    }
  }
});

test('static assets, cache policy, preview indexing, sitemap, redirects and 404 hold in workerd', async () => {
  const home = await get('/');
  assert.equal(home.headers.get('x-robots-tag'), 'noindex');
  assert.equal(home.headers.get('x-frame-options'), 'DENY');
  assert.match(home.headers.get('content-security-policy'), /script-src-attr 'none'/);
  assert.equal((await get('/', undefined, production)).headers.get('x-robots-tag'), null);
  const immutable = 'public, max-age=31536000, immutable';
  const emitted = await readdir(join(publicDir, '_astro'));
  for (const extension of ['.js', '.webp', '.woff2']) {
    const path = '/_astro/' + emitted.find((file) => file.endsWith(extension));
    const response = await get(path);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get('cache-control'), immutable, path);
    await response.body?.cancel();
  }
  for (const path of ['/sitemap-index.xml', '/vacation-rentals-sitemap.xml', '/robots.txt']) {
    assert.equal((await get(path)).status, 200, path);
  }
  for (const [path, destination] of [
    ['/de/', '/de'],
    ['/es', '/'],
    ['/amara-experience/access', '/guia-huesped/acceso'],
    ['/de/book/', 'https://amara.lodgify.com/de/book/']
  ]) {
    const response = await get(path + '?utm_source=workers-test');
    assert.equal(response.status, 301, path);
    const location = new URL(response.headers.get('location'), preview);
    assert.equal(location.href, new URL(destination + '?utm_source=workers-test', preview).href, path);
  }
  const missing = await get('/amara-worker-missing-document');
  assert.equal(missing.status, 404);
  assert.ok(await missing.text() === await readFile('dist/404.html', 'utf8'));
});

test('Dutch and Swedish legacy booking links reach the local finder with their query intact', async () => {
  const query = '?arrival=2027-01-12&departure=2027-01-17&guests=2&utm_source=workers-test';
  for (const [language, paths] of [
    ['nl', ['/nl/book', '/nl/book/', '/nl/boeken', '/nl/boeken/']],
    ['sv', ['/sv/book', '/sv/book/', '/sv/boka', '/sv/boka/']]
  ]) {
    const target = new URL(buildPublicRoutePath('stays.search', language) + query, preview);
    for (const path of paths) {
      const response = await get(path + query);
      assert.equal(response.status, 301, path);
      assert.equal(new URL(response.headers.get('location'), preview).href, target.href, path);
    }

    const destination = await get(target.pathname + target.search);
    assert.equal(destination.status, 200, target.pathname);
    assert.ok((await destination.text()).includes('data-am-stay-search-variant="results"'), target.pathname);
  }
});

test('the public upload contains neither Guest Guide HTML nor private fields and server artifacts', async () => {
  const privateValues = new Set([...guestDocuments.values()].flatMap((html) => [
    ...html.matchAll(/Password:\s*<strong[^>]*>([^<]+)<\/strong>/gi)
  ].map((match) => match[1])));
  assert.ok(privateValues.size > 0, 'The fixture must exercise the rendered private credential field');
  for (const [path, document] of guestDocuments) {
    assert.match(document, /<html\b/i, path);
    await assert.rejects(stat(join('dist', path.slice(1) + '.html')), { code: 'ENOENT' });
    await assert.rejects(stat(join(publicDir, path.slice(1) + '.html')), { code: 'ENOENT' });
  }
  const entries = await readdir(publicDir, { recursive: true, withFileTypes: true });
  for (const entry of entries.filter((entry) => entry.isFile())) {
    const file = join(entry.parentPath, entry.name);
    const extension = extname(file);
    assert.ok(!['.map', '.mjs', '.ts'].includes(extension) && !['_routes.json', '_worker.js'].includes(entry.name),
      relative(publicDir, file));
    if (['.html', '.js', '.json', '.xml', '.txt', '.css'].includes(extension)) {
      const content = await readFile(file, 'utf8');
      if (extension === '.html') assert.ok(!content.includes('data-am-guide-paths'), relative(publicDir, file));
      assert.ok(![...privateValues].some((value) => content.includes(value)), relative(publicDir, file));
      assert.ok(!Object.values(testSecrets).some((value) => content.includes(value)), relative(publicDir, file));
    }
  }
  for (const path of ['/_routes.json', '/_headers', '/_redirects', '/guest-documents.mjs', '/wrangler.jsonc', '/package.json']) {
    assert.equal((await get(path)).status, 404, path);
  }
});

test('all private routes fail closed, including alternate path spellings and preview hosts', async () => {
  for (const path of guestDocuments.keys()) {
    const response = await get(path);
    assert.equal(response.status, 302, path);
    assert.equal(response.headers.get('cache-control'), 'no-store, private', path);
    assert.equal(await response.text(), '', path);
  }
  for (const lang of languages) {
    const access = await get(experienceAccessHref(lang));
    assert.equal(access.status, 200, lang);
    assert.match(access.headers.get('x-robots-tag'), /noindex/);
    assert.equal(access.headers.get('cache-control'), 'no-store');
    assert.equal((await get(guestGuideRootHref(lang))).status, 301);
    const path = experienceGuideHubHref('maha', lang);
    const segment = path.split('/').at(-1);
    const encoded = path.slice(0, -segment.length) + '%6D' + segment.slice(1);
    for (const variant of [path + '/', path + '.html', path + '/index.html', encoded, path.toUpperCase()]) {
      const response = await get(variant, undefined, 'https://candidate.example.workers.dev');
      assert.ok([302, 307, 404].includes(response.status), variant);
      assert.ok(![...guestDocuments.values()].includes(await response.text()), variant);
    }
  }
});

test('session scope, authenticated delivery, cache isolation, profile and logout', async () => {
  for (const lang of languages) {
    const response = await login(lang);
    assert.equal(response.status, 200, lang);
    const cookie = cookieFrom(response);
    const hub = experienceGuideHubHref('maha', lang);
    assert.deepEqual(await response.json(), { ok: true, code: 'session_open', guideHref: hub });
    const page = await get(hub, { headers: { Cookie: cookie } });
    assert.equal(page.status, 200, lang);
    assert.equal(page.headers.get('cache-control'), 'no-store, private');
    assert.match(page.headers.get('x-robots-tag'), /noindex, nofollow, noarchive/);
    assert.ok(await page.text() === guestDocuments.get(hub), lang);
    assert.equal((await get(hub)).status, 302, lang);
    assert.equal((await get(hub + '.html', { headers: { Cookie: cookie } })).status, 307, lang);
    const profile = await get('/api/guest/profile', { headers: { Cookie: cookie, 'Sec-Fetch-Site': 'same-origin' } });
    assert.deepEqual(await profile.json(), { firstName: 'Synthetic' });
    const logout = await get('/api/guest/session', { method: 'DELETE', headers: { Origin: preview, Cookie: cookie } });
    assert.equal(logout.status, 200);
    assert.ok(logout.headers.get('set-cookie').includes('Max-Age=0'));
  }
  assert.equal((await login('de', 'Unknown')).status, 401);
  assert.equal((await get('/api/guest/session', { method: 'POST', headers: { Origin: 'https://example.net' } })).status, 403);
  assert.equal((await get('/api/guest/session', { method: 'DELETE' })).status, 403);
  assert.equal((await get('/api/guest/session')).status, 405);
  assert.equal((await get('/api/guest/profile', { method: 'POST' })).status, 405);
  assert.equal((await get('/api/guest/profile', { headers: { 'Sec-Fetch-Site': 'cross-site' } })).status, 403);
  assert.equal((await get('/api/guest/profile', { headers: { Cookie: '__Host-amara_experience=invalid' } })).status, 401);
});

test('expired and revoked guest sessions fail closed and revalidation refreshes eligible sessions', async () => {
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    v: 1, bookingId: booking.id, stay: 'maha', destination: 'frigiliana',
    lang: 'de', guestFirstName: 'Synthetic', exp: now + 600, revalidateAfter: now - 1
  };
  const cookie = async (data) => '__Host-amara_experience=' + await sealExperienceSession(data, testSecrets.AMARA_EXPERIENCE_SESSION_SECRET);
  const hub = experienceGuideHubHref('maha', 'de');
  const expired = await cookie({ ...claims, exp: now - 10 });
  assert.equal((await get(hub, { headers: { Cookie: expired } })).status, 302);
  const refresh = { headers: { Cookie: await cookie(claims) } };
  const refreshed = await get(hub, refresh);
  assert.equal(refreshed.status, 200);
  cookieFrom(refreshed);
  bookingStatus = 'Cancelled';
  const revoked = await get(hub, refresh);
  bookingStatus = booking.status;
  assert.equal(revoked.status, 302);
  assert.match(revoked.headers.get('location'), /reason=session$/);
});

test('booking availability, rates, quote, search calendar and checkout preserve the GET contracts', async () => {
  const availability = await get('/api/booking/availability?' + calendar);
  assert.equal(availability.status, 200);
  assert.deepEqual((await availability.json()).days, [{ date: arrival, available: true }, { date: end, available: false }]);
  const rates = await get('/api/booking/rates?' + calendar);
  assert.equal(rates.status, 200);
  const firstRate = (await rates.json()).days[0];
  assert.equal(firstRate.currency, 'EUR');
  assert.equal(firstRate.options[0].minStay, 3);
  assert.equal(firstRate.options[0].maxStay, 14);
  const search = await get(`/api/booking/search-calendar?destination=nerja&guests=2&start=${arrival}&end=${end}`);
  assert.equal(search.status, 200);
  assert.equal((await search.json()).stays[0].stay, 'playa');
  const offer = await get('/api/booking/quote?' + quote);
  assert.equal(offer.status, 200);
  assert.equal((await offer.json()).grossTotal, 688);
  assert.equal(offer.headers.get('cache-control'), 'no-store');
  const before = upstreamCalls;
  const checkout = await get('/api/booking/checkout?' + quote + '&lang=de&currency=EUR');
  assert.equal(checkout.status, 302);
  assert.equal(new URL(checkout.headers.get('location')).origin, 'https://checkout.lodgify.com');
  assert.equal(checkout.headers.get('cache-control'), 'no-store');
  assert.equal(upstreamCalls, before, 'Checkout builds a URL without contacting a provider');
  const invalidCheckout = await get('/api/booking/checkout?' + quote + '&lang=de&currency=EUR&returnTo=https://example.net');
  assert.equal(invalidCheckout.status, 400);
  assert.equal(invalidCheckout.headers.get('location'), null);
  for (const operation of bookingOperations) {
    const route = '/api/booking/' + operation;
    assert.equal((await get(route)).status, 400, route);
    const wrongMethod = await get(route, { method: 'POST' });
    assert.equal(wrongMethod.status, 405, route);
    assert.equal(wrongMethod.headers.get('allow'), 'GET', route);
  }
  quoteStatus = 502;
  const failure = await get('/api/booking/quote?' + quote);
  quoteStatus = 200;
  assert.equal(failure.status, 502);
  assert.equal((await failure.json()).error.code, 'booking_data_unavailable');
});

test('weather GET routes preserve cache semantics and safe unavailable responses', async () => {
  for (const destination of aemetRoutes.slice(0, 3)) {
    const response = await get('/api/weather/' + destination);
    assert.equal(response.status, 200, destination);
    assert.match(response.headers.get('cache-control'), /s-maxage=3600/);
    const body = await response.json();
    assert.equal(body.destination, destination);
    assert.equal(body.days[0].temperatureMax, 31);
  }
  const forecast = await get('/api/weather/guide-forecast?latitude=36&longitude=-5');
  assert.equal(forecast.status, 200);
  assert.match(forecast.headers.get('cache-control'), /s-maxage=1800/);
  weatherStatus = 503;
  const failure = await get('/api/weather/guide-forecast?latitude=37&longitude=-5');
  weatherStatus = 200;
  assert.equal(failure.status, 503);
  assert.equal(failure.headers.get('cache-control'), 'no-store');
  for (const route of [...aemetRoutes, 'guide-forecast']) {
    assert.ok([404, 405].includes((await get('/api/weather/' + route, { method: 'POST' })).status), route);
  }
});

test('an isolated preview without keys fails closed without contacting providers', async () => {
  const secrets = Object.fromEntries(Object.keys(testSecrets).map((name) => [name, '']));
  await server.update({ workers: [{ ...staging, secrets }] });
  const calls = upstreamCalls;
  const route = experienceGuideHubHref('maha', 'de');
  const response = await get(route);
  assert.equal(response.status, 302);
  assert.match(response.headers.get('location'), /reason=unavailable$/);
  assert.equal((await login('de')).status, 503);
  assert.equal((await get('/api/guest/profile')).status, 503);
  assert.equal((await get('/api/booking/availability?' + calendar)).status, 503);
  for (const route of aemetRoutes) {
    const weather = await get('/api/weather/' + route);
    assert.equal(weather.status, 503, route);
    assert.equal(weather.headers.get('cache-control'), 'no-store');
  }
  assert.equal(upstreamCalls, calls);
});
