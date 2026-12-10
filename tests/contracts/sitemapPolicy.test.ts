import { expect, test } from '@playwright/test';
import {
  GUEST_GUIDE_PAGES,
  experienceAccessHref,
  experienceGuideEntryHref,
  guestGuideRootHref,
  legacyGuestGuideEntryHref
} from '../../guest-experience/guide-routes.mjs';
import { buildPublicRoutePath } from '../../src/lib/publicRouteManifest.mjs';
import { isSitemapPageAllowed, normalizeSitemapItem } from '../../src/lib/sitemapPolicy.mjs';

const ORIGIN = 'https://amara-lodging.es';
const LANGUAGES = ['es', 'en', 'de', 'nl', 'sv'] as const;

const pageUrl = (pathname: string) => new URL(pathname, ORIGIN).href;

test('keeps the gated Guest Guide out of the sitemap in every language', () => {
  for (const lang of LANGUAGES) {
    expect(isSitemapPageAllowed(pageUrl(guestGuideRootHref(lang))), lang).toBe(false);
    expect(isSitemapPageAllowed(pageUrl(experienceAccessHref(lang))), lang).toBe(false);

    for (const slug of Object.keys(GUEST_GUIDE_PAGES)) {
      const flatLegacyPath = lang === 'es' ? `/${slug}` : `/${lang}/${slug}`;

      expect(isSitemapPageAllowed(pageUrl(experienceGuideEntryHref(slug, lang))), `${slug} ${lang}`).toBe(false);
      expect(isSitemapPageAllowed(pageUrl(legacyGuestGuideEntryHref(slug, lang))), `${slug} ${lang}`).toBe(false);
      expect(isSitemapPageAllowed(pageUrl(flatLegacyPath)), `${slug} ${lang}`).toBe(false);
    }
  }
});

test('lists the public Guest Guide landing and follows the manifest sitemap flag', () => {
  expect(isSitemapPageAllowed(pageUrl('/'))).toBe(true);
  expect(isSitemapPageAllowed(pageUrl('/de'))).toBe(true);
  expect(isSitemapPageAllowed(pageUrl(buildPublicRoutePath('amara-experience', 'de')))).toBe(true);
  expect(isSitemapPageAllowed(pageUrl(buildPublicRoutePath('stays.frigiliana', 'de')))).toBe(true);
  expect(isSitemapPageAllowed(pageUrl(buildPublicRoutePath('la-amara-playa', 'en')))).toBe(true);
  // The single-stay location collections are indexable and listed too (findable);
  // each is a distinct editorial page and the stay keeps its own page as well.
  expect(isSitemapPageAllowed(pageUrl(buildPublicRoutePath('stays.nerja', 'de')))).toBe(true);
  expect(isSitemapPageAllowed(pageUrl(buildPublicRoutePath('stays.tarifa', 'de')))).toBe(true);

  const outOfSitemap = ['frigiliana.directions', 'nerja.directions', 'tarifa.directions'];

  for (const key of outOfSitemap) {
    for (const lang of LANGUAGES) {
      expect(isSitemapPageAllowed(pageUrl(buildPublicRoutePath(key, lang))), `${key} ${lang}`).toBe(false);
    }
  }
});

test('serializes manifest alternates in native paths and keeps only the root slash', () => {
  const stay = normalizeSitemapItem({ url: pageUrl('/de/unterkuenfte/frigiliana/la-amara-farah/') });

  expect(stay.url).toBe(`${ORIGIN}/de/unterkuenfte/frigiliana/la-amara-farah`);
  expect(stay.links).toEqual([
    { lang: 'es', url: `${ORIGIN}/alojamientos/frigiliana/la-amara-farah` },
    { lang: 'de', url: `${ORIGIN}/de/unterkuenfte/frigiliana/la-amara-farah` },
    { lang: 'en', url: `${ORIGIN}/en/stays/frigiliana/la-amara-farah` },
    { lang: 'nl', url: `${ORIGIN}/nl/verblijven/frigiliana/la-amara-farah` },
    { lang: 'sv', url: `${ORIGIN}/sv/boenden/frigiliana/la-amara-farah` }
  ]);

  const home = normalizeSitemapItem({ url: `${ORIGIN}/` });

  expect(home.url).toBe(`${ORIGIN}/`);
  expect(home.links?.map((link) => link.url)).toEqual([
    `${ORIGIN}/`,
    `${ORIGIN}/de`,
    `${ORIGIN}/en`,
    `${ORIGIN}/nl`,
    `${ORIGIN}/sv`
  ]);
});

test('excludes retired Bildungsurlaub locales from XML and HTML sitemaps', async () => {
  const { getPublicRoute, localizePublicPath } = await import('../../src/lib/publicRouteManifest.mjs');
  const { resolveSitemapGroups, flattenGroupLinks } = await import('../../src/page-families/sitemap/sitemapContent');
  const route = getPublicRoute('tarifa.kitesurfing.bildungsurlaub');
  const german = pageUrl(buildPublicRoutePath(route.key, 'de'));
  for (const lang of LANGUAGES) {
    const path = route.paths[lang];
    if (path === undefined) throw new Error('Missing Bildungsurlaub path for ' + lang);
    const url = pageUrl(localizePublicPath(path, lang));
    expect(isSitemapPageAllowed(url)).toBe(lang === 'de');
    expect(normalizeSitemapItem({ url }).links).toEqual(lang === 'de' ? [{ lang: 'de', url: german }] : []);
    const groups = resolveSitemapGroups(lang);
    const links = groups.flatMap(flattenGroupLinks).filter((link) => link.href.includes('/bildungsurlaub'));
    expect(links).toHaveLength(lang === 'de' ? 1 : 0);
    for (const group of groups) expect(group.count).toBe(flattenGroupLinks(group).length);
  }
});
