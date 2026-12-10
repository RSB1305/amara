import { expect, test } from '@playwright/test';
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  buildOwnedLocalizedPath,
  buildPrivateLocalizedPath,
  getOwnedLanguagesForRoute,
  getOwnedPublicRoutes,
  getOwnedRouteFromPathname,
  isSupportedLanguage
} from '../../src/lib/routeOwnership';
import { normalizeLanguage } from '../../src/lib/seo/resolve-seo-head';
import { buildLegacyPublicRoutePath, resolvePublicRoute } from '../../src/lib/publicRouteManifest.mjs';

test('declares Spanish as the unprefixed default language', () => {
  expect(DEFAULT_LANGUAGE).toBe('es');
  expect(SUPPORTED_LANGUAGES).toEqual(['en', 'de', 'es', 'nl', 'sv']);
});

test('normalizes supported regional language tags and rejects unsupported ones', () => {
  expect(normalizeLanguage('DE-de')).toBe('de');
  expect(normalizeLanguage('sv-SE')).toBe('sv');
  expect(normalizeLanguage('fr-FR')).toBe('es');
  expect(normalizeLanguage('')).toBe('es');
  expect(isSupportedLanguage('nl')).toBe(true);
  expect(isSupportedLanguage('fr')).toBe(false);
});

test('builds unprefixed Spanish and prefixed native routes from the manifest', () => {
  expect(buildOwnedLocalizedPath('home', 'es')).toBe('/');
  expect(buildOwnedLocalizedPath('home', 'en')).toBe('/en');
  expect(buildOwnedLocalizedPath('frigiliana.directions', 'es')).toBe(
    '/frigiliana/llegada-al-apartamento'
  );
  expect(buildOwnedLocalizedPath('frigiliana.directions', 'de')).toBe(
    '/de/frigiliana/anfahrt'
  );
  expect(buildOwnedLocalizedPath('frigiliana.experience.beaches', 'sv')).toBe(
    '/sv/frigiliana/upplevelser/strander'
  );
  expect(buildOwnedLocalizedPath('la-amara-farah', 'nl')).toBe('/nl/verblijven/frigiliana/la-amara-farah');
  expect(() => buildOwnedLocalizedPath('frigiliana-beaches', 'de')).toThrow(
    /Unknown public route key/
  );
});

test('resolves the owning route and language from localized and generated URLs', () => {
  expect(getOwnedRouteFromPathname('/frigiliana/llegada-al-apartamento')?.route.key).toBe(
    'frigiliana.directions'
  );
  expect(getOwnedRouteFromPathname('/de/frigiliana/anfahrt/')).toMatchObject({
    lang: 'de',
    route: { key: 'frigiliana.directions' }
  });
  expect(
    getOwnedRouteFromPathname('/sv/frigiliana/vagbeskrivning/index.html?source=test')?.lang
  ).toBe('sv');
  expect(getOwnedRouteFromPathname('/nl/frigiliana/routebeschrijving.html#map')?.route.key).toBe(
    'frigiliana.directions'
  );
  expect(getOwnedRouteFromPathname('/')?.route.key).toBe('home');
  expect(getOwnedRouteFromPathname('/en')?.route.key).toBe('home');
  expect(getOwnedRouteFromPathname('/de/frigiliana-beaches')).toBeNull();
  expect(getOwnedRouteFromPathname('/de/gaesteguide/zugang')).toBeNull();
});

test('keeps private routes on their own language while public routes own all five', () => {
  const publicMatch = getOwnedRouteFromPathname('/de/frigiliana/anfahrt');
  expect(getOwnedLanguagesForRoute(publicMatch, 'de')).toEqual(SUPPORTED_LANGUAGES);
  expect(getOwnedLanguagesForRoute(null, 'de')).toEqual(['de']);
  expect(buildPrivateLocalizedPath('/de/gaesteguide/zugang', 'sv')).toBe(
    '/sv/gastguide/atkomst'
  );
  expect(buildPrivateLocalizedPath('/guia-huesped/acceso', 'es')).toBe(
    '/guia-huesped/acceso'
  );
  expect(buildPrivateLocalizedPath('/de/gaesteguide/zugang', 'en')).toBe(
    '/en/guest-guide/access'
  );
  expect(buildPrivateLocalizedPath('/de/amara-experience/access', 'nl')).toBe(
    '/nl/gastengids/toegang'
  );
});

test('composes every child path beneath its parent in every language', () => {
  const routes = getOwnedPublicRoutes();
  const byKey = new Map(routes.map((route) => [route.key, route]));

  for (const route of routes) {
    if (!route.parent || route.identity) {
      continue;
    }

    const parent = byKey.get(route.parent);
    expect(parent, `${route.key} parent`).toBeDefined();

    for (const lang of route.locales) {
      const parentPath = buildOwnedLocalizedPath(route.parent, lang);
      const childPath = buildOwnedLocalizedPath(route.key, lang);
      expect(childPath.startsWith(`${parentPath}/`), `${route.key} ${lang}`).toBe(true);
    }
  }
});

test('publishes Bildungsurlaub only in German without language fallbacks', async () => {
  const { resolveOptionalLink } = await import('../../src/lib/linkResolver');
  const { createGlobalNavigationModel } = await import('../../src/components/navigation/globalNavigationModel');
  const { resolveSeoHead } = await import('../../src/lib/seo/resolve-seo-head');
  const key = 'tarifa.kitesurfing.bildungsurlaub';
  const path = '/de/tarifa/erlebnisse/kitesurfen/bildungsurlaub';
  for (const lang of SUPPORTED_LANGUAGES) {
    expect(getOwnedPublicRoutes(lang).some((route) => route.key === key)).toBe(lang === 'de');
    expect(resolveOptionalLink('tarifa_bildungsurlaub', lang, { suppressMissing: true })).toBe(lang === 'de' ? path : null);
    if (lang !== 'de') expect(() => buildOwnedLocalizedPath(key, lang)).toThrow(/no path/);
  }
  expect(getOwnedRouteFromPathname('/en/tarifa/experiences/kitesurfing/bildungsurlaub')).toBeNull();
  const head = resolveSeoHead(undefined, 'https://amara-lodging.es', path, 'de');
  expect(head.canonicalUrl).toBe('https://amara-lodging.es' + path);
  expect(head.hreflangs).toEqual([{ hreflang: 'de', href: head.canonicalUrl }]);
  const nav = createGlobalNavigationModel({ currentLang: 'de', currentPath: path, languageToken: 'tarifa_bildungsurlaub' });
  expect(nav.languageOptions.map((option) => option.code)).toEqual(['de']);
});

test('publishes the Málaga–Granada stay only in English as a new route', async () => {
  const { resolveOptionalLink } = await import('../../src/lib/linkResolver');
  const { resolveSeoHead } = await import('../../src/lib/seo/resolve-seo-head');
  const { malagaGranadaStaySeo } = await import('../../src/content/malagaGranadaStayContent');
  const { flattenGroupLinks, resolveSitemapGroups } = await import('../../src/page-families/sitemap/sitemapContent');
  const key = 'malaga-granada-stay';
  const slug = 'where-to-stay-between-malaga-and-granada';
  const path = '/en/' + slug;
  const origin = 'https://amara-lodging.es';

  expect(getOwnedRouteFromPathname(path)).toMatchObject({ lang: 'en', route: { key, paths: { en: slug } } });
  expect(buildLegacyPublicRoutePath(key, 'en')).toBeNull();
  for (const lang of SUPPORTED_LANGUAGES) {
    expect(getOwnedPublicRoutes(lang).some((route) => route.key === key)).toBe(lang === 'en');
    expect(resolveOptionalLink('malaga_granada_stay', lang, { suppressMissing: true })).toBe(lang === 'en' ? path : null);
    const sitemapLinks = resolveSitemapGroups(lang).flatMap(flattenGroupLinks);
    expect(sitemapLinks.filter((entry) => entry.href === path)).toHaveLength(lang === 'en' ? 1 : 0);
    if (lang !== 'en') {
      expect(resolvePublicRoute((lang === 'es' ? '' : '/' + lang) + '/' + slug)).toBeNull();
    }
  }

  const head = resolveSeoHead(malagaGranadaStaySeo, origin, path, 'en');
  expect(head.canonicalUrl).toBe(origin + path);
  expect(head.hreflangs).toEqual([{ hreflang: 'en', href: head.canonicalUrl }]);
});
