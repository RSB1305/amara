/**
 * AMARA global navigation — server-side view model
 *
 * Architectural intent:
 * All link resolution, gating and active-state logic for the header lives here,
 * so the Astro components stay presentational and the desktop and mobile views
 * are guaranteed to describe the same resolved routes.
 */
import { vacationRentalEntities } from '../../content/vacationRentalEntities';
import { routeImageSrc } from '../../lib/images/routeImages';
import { resolveLink, resolveOptionalLink, type LinkToken } from '../../lib/linkResolver';
import { isPublicLinkEnabled } from '../../lib/routeOwnership';
import type { AmaraLanguage } from '../../types/seo';
import { experienceAccessHref } from '../../../guest-experience/guide-routes.mjs';
import {
  createGlobalNavGroups,
  globalCtaLabels,
  globalBookingNavLinks,
  forcedEnabledNavTokens,
  navigationLanguages,
  navigationUtilityLabels,
  type GlobalNavItem,
  type NavigationUtilityLabels
} from './globalNavigationContent';

export type ResolvedGlobalNavItem = GlobalNavItem & {
  href: string | null;
  isActive: boolean;
  thumbnailSrc?: string;
};

export type ResolvedBookingNavLink = {
  token: (typeof globalBookingNavLinks)[number]['token'];
  href: string;
  label: string;
  isActive: boolean;
};

export type ResolvedGlobalNavGroup = {
  id: 'locations' | 'stays' | 'aboutAmara';
  label: string;
  dropdownId: string;
  items: ResolvedGlobalNavItem[];
  isActive: boolean;
  hasDescriptions: boolean;
};

export type ResolvedLanguageOption = {
  code: AmaraLanguage;
  label: string;
  href: string;
};

export type ResolvedNavigationCta = {
  label: string;
  href: string | null;
  /** True on the page the call to action would link to; the header omits it there. */
  hidden: boolean;
};

export type GlobalNavigationModel = {
  brandHref: string;
  utilityLabels: NavigationUtilityLabels;
  experienceAccessHref: string;
  groups: ResolvedGlobalNavGroup[];
  bookingLinks: ResolvedBookingNavLink[];
  languageOptions: ResolvedLanguageOption[];
  cta: ResolvedNavigationCta;
};

export type GlobalNavigationModelInput = {
  currentLang: AmaraLanguage;
  currentPath: string;
  currentToken?: LinkToken;
  languageToken?: LinkToken;
};

// The global call to action stays inside AMARA: it opens the owned stay search,
// where availability, dates and the authoritative quote are resolved. The
// external booking site is reached only through a validated checkout handoff.
const CTA_TOKEN: LinkToken = 'stay_search_results';

const destinationThumbnails: Partial<Record<LinkToken, string>> = {
  location_frigiliana: routeImageSrc('frigiliana.experience', 'hero'),
  location_nerja: routeImageSrc('nerja.experience.beaches', 'calahonda'),
  location_tarifa: routeImageSrc('tarifa', 'walk')
};

const normalizePath = (path: string) => {
  if (path === '/') return '/';
  return path.endsWith('/') ? path.slice(0, -1) : path;
};

export function createGlobalNavigationModel({
  currentLang,
  currentPath,
  currentToken,
  languageToken
}: GlobalNavigationModelInput): GlobalNavigationModel {
  const languageSwitchToken = currentToken ?? languageToken ?? 'home';

  const getLanguageHref = (token: LinkToken, code: AmaraLanguage) => {
    try {
      return resolveOptionalLink(token, code, { suppressMissing: true });
    } catch {
      return null;
    }
  };

  const languageOptions = navigationLanguages
    .map((language) => {
      const href = getLanguageHref(languageSwitchToken, language.code);
      return href ? { ...language, href } : null;
    })
    .filter((option): option is ResolvedLanguageOption => Boolean(option));

  /** Brand always targets the locale homepage, not the current page’s language-switch canonical. */
  const brandHref =
    resolveOptionalLink('home', currentLang, { suppressMissing: true }) ??
    (currentLang === 'es' ? '/' : `/${currentLang}/`);

  const getIsActive = (token: LinkToken, href: string) => {
    if (languageToken) {
      return token === languageToken;
    }

    return normalizePath(currentPath) === normalizePath(href);
  };

  const resolveGlobalNavItem = (item: GlobalNavItem): ResolvedGlobalNavItem => {
    const canResolve = isPublicLinkEnabled(item.token, {
      forceEnabled: forcedEnabledNavTokens.includes(item.token)
    });
    const href = canResolve ? resolveLink(item.token, currentLang) : null;

    return {
      ...item,
      href,
      isActive: href ? getIsActive(item.token, href) : false
    };
  };

  const groups: ResolvedGlobalNavGroup[] = createGlobalNavGroups(currentLang).map((group) => {
    const items = group.items.map((item) => ({
      ...resolveGlobalNavItem(item),
      thumbnailSrc: group.id === 'stays'
        ? vacationRentalEntities.find((rental) => rental.token === item.token)?.images[0]
        : destinationThumbnails[item.token]
    }));

    return {
      id: group.id,
      label: group.label,
      dropdownId: `am-nav-dropdown-${group.id}`,
      items,
      isActive: items.some((item) => item.isActive),
      hasDescriptions: items.some((item) => Boolean(item.description))
    };
  });
  const bookingLinks = globalBookingNavLinks.flatMap(({ token, labels }) => {
    const { href, label, isActive } = resolveGlobalNavItem({ token, label: labels[currentLang] });
    return href ? [{ token, href, label, isActive }] : [];
  });
  const ctaHref = isPublicLinkEnabled(CTA_TOKEN) ? resolveLink(CTA_TOKEN, currentLang) : null;
  // A call to action pointing at the page a guest is already reading is noise,
  // and on the search page it would stand next to the finder it duplicates.
  const ctaTargetsCurrentPage =
    ctaHref !== null && normalizePath(ctaHref) === normalizePath(currentPath);

  const cta: ResolvedNavigationCta = {
    label: globalCtaLabels[currentLang],
    href: ctaTargetsCurrentPage ? null : ctaHref,
    hidden: ctaTargetsCurrentPage
  };

  return {
    brandHref,
    utilityLabels: navigationUtilityLabels[currentLang] ?? navigationUtilityLabels.en,
    experienceAccessHref: experienceAccessHref(currentLang),
    groups,
    bookingLinks,
    languageOptions,
    cta
  };
}
