import { guestDocuments, responseHeaders } from '../dist-workers/guest-documents.mjs';
import { createBookingRoute } from '../booking-gateway/gateway.mjs';
import {
  GUEST_GUIDE_SEGMENTS,
  experienceAccessHref,
  guestGuideRootHref
} from '../guest-experience/guide-routes.mjs';
import { handleExperienceSession } from '../guest-experience/handler.mjs';
import { handleExperienceGuide } from '../guest-experience/middleware.mjs';
import { handleExperienceProfile } from '../guest-experience/profile-handler.mjs';
import { createAemetForecastRoute } from '../weather-gateway/aemet-forecast.mjs';
import { createKiteBriefingRoute } from '../weather-gateway/aemet-kite.mjs';
import { createZoneWarningsRoute } from '../weather-gateway/aemet-warnings.mjs';
import { createGuideForecastRoute } from '../weather-gateway/open-meteo-forecast.mjs';

const bookingOperations = ['availability', 'rates', 'quote', 'search-calendar', 'checkout'];
const apiRoutes = new Map([
  ...bookingOperations.map((operation) => ['/api/booking/' + operation, createBookingRoute(operation)]),
  ['/api/guest/session', handleExperienceSession],
  ['/api/guest/profile', handleExperienceProfile]
]);
const weatherRoutes = new Map([
  ...['frigiliana', 'nerja', 'tarifa'].map((destination) => [
    '/api/weather/' + destination, createAemetForecastRoute({ destination })
  ]),
  ['/api/weather/guide-forecast', createGuideForecastRoute()],
  ['/api/weather/tarifa-kite', createKiteBriefingRoute({ site: 'tarifa' })],
  ['/api/weather/tarifa-warnings', createZoneWarningsRoute({ zone: 'tarifa' })]
]);
const languages = Object.keys(GUEST_GUIDE_SEGMENTS);
const guideRoots = languages.map(guestGuideRootHref);
const accessPaths = new Set(languages.map(experienceAccessHref));

function applyResponseHeaders(response, url) {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(responseHeaders)) {
    if (!headers.has(name)) headers.set(name, value);
  }
  if (url.hostname !== 'amara-lodging.es' && !headers.has('X-Robots-Tag')) {
    headers.set('X-Robots-Tag', 'noindex');
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

function serveGuestDocument(request, url, path, html) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  if (url.pathname !== path) {
    return new Response(null, { status: 307, headers: { Location: path + url.search } });
  }
  return new Response(request.method === 'HEAD' ? null : html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, '');
    const assets = () => env.ASSETS.fetch(request);
    try {
      const handler = apiRoutes.get(path) ?? (request.method === 'GET' ? weatherRoutes.get(path) : undefined);
      if (handler) {
        const response = await handler({ request, env, waitUntil: (promise) => ctx.waitUntil(promise) });
        return applyResponseHeaders(response, url);
      }

      if (guideRoots.some((root) => path.startsWith(root + '/'))) {
        const canonical = path.replace(/(?:\/index(?:\.html)?|\.html)$/, '');
        if (!accessPaths.has(canonical)) {
          const document = guestDocuments.get(canonical);
          const response = await handleExperienceGuide({
            request, env,
            next: document === undefined ? assets : () => serveGuestDocument(request, url, canonical, document)
          });
          return applyResponseHeaders(response, url);
        }
      }

      return await assets();
    } catch {
      console.error(JSON.stringify({ operation: 'worker-dispatch', category: 'unexpected' }));
      return applyResponseHeaders(new Response(null, {
        status: 500,
        headers: { 'Cache-Control': 'no-store' }
      }), url);
    }
  }
};
