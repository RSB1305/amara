/**
 * AMARA global navigation — authored content and menu definition
 *
 * Architectural intent:
 * This module owns what the header says and in which order, and nothing else.
 * It performs no link resolution and knows nothing about the current route, so
 * the menu can be reasoned about as authored content rather than behaviour.
 */
import { magazineLabels } from '../../content/magazineLabels';
import { trustLabels } from '../../content/trustLabels';
import { AMARA_LANGUAGE_LABELS } from '../../lib/languageLabels';
import type { LinkToken } from '../../lib/linkResolver';
import type { LocalizedText } from '../../types/content';
import type { AmaraLanguage } from '../../types/seo';

export type NavigationLanguageOption = { code: AmaraLanguage; label: string };

export const navigationLanguages: NavigationLanguageOption[] = [
  { code: 'en', label: AMARA_LANGUAGE_LABELS.en },
  { code: 'de', label: AMARA_LANGUAGE_LABELS.de },
  { code: 'es', label: AMARA_LANGUAGE_LABELS.es },
  { code: 'nl', label: AMARA_LANGUAGE_LABELS.nl },
  { code: 'sv', label: AMARA_LANGUAGE_LABELS.sv }
];

/** The menu group is "About us". Its first link opens the story behind AMARA. */
export const storyLabels: LocalizedText = {
  en: 'Our story',
  de: 'Unsere Geschichte',
  es: 'Nuestra historia',
  nl: 'Ons verhaal',
  sv: 'Vår historia'
};

export const shortContextLabels = {
  story: { en: 'Our story', de: 'Geschichte', es: 'Historia', nl: 'Verhaal', sv: 'Historia' },
  reviews: { en: 'Reviews', de: 'Bewertungen', es: 'Reseñas', nl: 'Reviews', sv: 'Omdömen' },
  benefits: { en: 'Benefits', de: 'Vorteile', es: 'Ventajas', nl: 'Voordelen', sv: 'Fördelar' },
  comfort: { en: 'Comfort', de: 'Komfort', es: 'Confort', nl: 'Comfort', sv: 'Komfort' },
  direct: { en: 'Direct booking', de: 'Direktbuchung', es: 'Reserva directa', nl: 'Direct boeken', sv: 'Direktbokning' }
} satisfies Record<string, LocalizedText>;

/** Breadcrumb label of the availability + direct-booking page (the stays search results). */
export const availabilityBookingLabels: Record<AmaraLanguage, string> = {
  en: 'Availability and Booking',
  de: 'Verfügbarkeit und Buchung',
  es: 'Disponibilidad y reserva',
  nl: 'Beschikbaarheid en boeking',
  sv: 'Tillgänglighet och bokning'
};

/** Narrowest supported header label; the destination is still the availability search. */
export const defaultCtaCompactLabels: Record<AmaraLanguage, string> = {
  en: 'Dates',
  de: 'Termine',
  es: 'Fechas',
  nl: 'Data',
  sv: 'Datum'
};

/**
 * One wording covers entering and running the availability search, because to a
 * guest those are the same intention. It stops at the stay page, where choosing
 * dates and booking are separate, named steps.
 */
export const globalCtaLabels: Record<AmaraLanguage, string> = {
  en: 'Check availability',
  de: 'Verfügbarkeit prüfen',
  es: 'Consultar disponibilidad',
  nl: 'Beschikbaarheid bekijken',
  sv: 'Se tillgänglighet'
};

export type NavigationUtilityLabels = {
  menu: string;
  closeMenu: string;
  openAmaraExperience: string;
  selectLanguage: string;
  mobileNavigation: string;
  bookingLinks: string;
};

export const navigationUtilityLabels: Record<AmaraLanguage, NavigationUtilityLabels> = {
  en: {
    menu: 'Open menu',
    closeMenu: 'Close menu',
    openAmaraExperience: 'Open the Guest Guide',
    selectLanguage: 'Select language',
    mobileNavigation: 'Main navigation',
    bookingLinks: 'Booking links'
  },
  de: {
    menu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    openAmaraExperience: 'Gästeguide öffnen',
    selectLanguage: 'Sprache auswählen',
    mobileNavigation: 'Hauptnavigation',
    bookingLinks: 'Links zur Buchung'
  },
  es: {
    menu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    openAmaraExperience: 'Abrir la guía para huéspedes',
    selectLanguage: 'Seleccionar idioma',
    mobileNavigation: 'Navegación principal',
    bookingLinks: 'Opciones de reserva'
  },
  nl: {
    menu: 'Menu openen',
    closeMenu: 'Menu sluiten',
    openAmaraExperience: 'Gastengids openen',
    selectLanguage: 'Taal selecteren',
    mobileNavigation: 'Hoofdnavigatie',
    bookingLinks: 'Boekingslinks'
  },
  sv: {
    menu: 'Öppna meny',
    closeMenu: 'Stäng meny',
    openAmaraExperience: 'Öppna gästguiden',
    selectLanguage: 'Välj språk',
    mobileNavigation: 'Huvudnavigering',
    bookingLinks: 'Bokningslänkar'
  }
};

export const globalNavLabels = {
  locations: {
    en: 'Destinations',
    de: 'Reiseziele',
    es: 'Destinos',
    nl: 'Bestemmingen',
    sv: 'Resmål'
  },
  stays: {
    en: 'Stays',
    de: 'Unterkünfte',
    es: 'Alojamientos',
    nl: 'Verblijven',
    sv: 'Boenden'
  },
  amaraExperience: {
    en: 'AMARA Guest Guide',
    de: 'AMARA Gästeguide',
    es: 'Guía para huéspedes de AMARA',
    nl: 'AMARA Gastengids',
    sv: 'AMARA Gästguide'
  },
  amaraExperienceMeta: {
    en: 'Personal recommendations for your booked destination and its region.',
    de: 'Persönliche Empfehlungen für euer gebuchtes Reiseziel und die Region.',
    es: 'Recomendaciones personales para vuestro destino reservado y su entorno.',
    nl: 'Persoonlijke tips voor jullie geboekte bestemming en de regio.',
    sv: 'Personliga tips för ert bokade resmål och regionen.'
  },
  aboutAmara: {
    en: 'About us',
    de: 'Unter uns',
    es: 'Sobre nosotros',
    nl: 'Over ons',
    sv: 'Om oss'
  },
  locationFrigiliana: {
    en: 'Frigiliana',
    de: 'Frigiliana',
    es: 'Frigiliana',
    nl: 'Frigiliana',
    sv: 'Frigiliana'
  },
  locationNerja: {
    en: 'Nerja',
    de: 'Nerja',
    es: 'Nerja',
    nl: 'Nerja',
    sv: 'Nerja'
  },
  locationTarifa: {
    en: 'Tarifa',
    de: 'Tarifa',
    es: 'Tarifa',
    nl: 'Tarifa',
    sv: 'Tarifa'
  },
  locationFrigilianaMeta: {
    en: 'One of Spain’s most beautiful white villages.',
    de: 'Eines der schönsten weißen Dörfer Spaniens.',
    es: 'Uno de los pueblos blancos más bonitos de España.',
    nl: 'Een van de mooiste witte dorpen van Spanje.',
    sv: 'En av Spaniens vackraste vita byar.'
  },
  locationNerjaMeta: {
    en: 'Mediterranean coast, beaches and the Balcón de Europa.',
    de: 'Mediterraner Küstenort mit Stränden und Balcón de Europa.',
    es: 'Costa mediterránea, playas y el Balcón de Europa.',
    nl: 'Mediterrane kust, stranden en het Balcón de Europa.',
    sv: 'Medelhavskust, stränder och Balcón de Europa.'
  },
  locationTarifaMeta: {
    en: 'Wind, wide beaches and Africa on the horizon.',
    de: 'Wind, weite Strände und Afrika am Horizont.',
    es: 'Viento, playas anchas y África en el horizonte.',
    nl: 'Wind, brede stranden en Afrika aan de horizon.',
    sv: 'Vind, vida stränder och Afrika vid horisonten.'
  },
  allStays: trustLabels.romantic_hideaways,
  lastMinuteStays: {
    en: 'Last minute',
    de: 'Last Minute',
    es: 'Última hora',
    nl: 'Last minute',
    sv: 'Sista minuten'
  },
  currentOffers: {
    en: 'Free at short notice',
    de: 'Kurzfristig frei',
    es: 'Libre a corto plazo',
    nl: 'Op korte termijn vrij',
    sv: 'Ledigt med kort varsel'
  },
  currentOffersMeta: {
    en: 'What is still free in the next three weeks.',
    de: 'Was in den nächsten drei Wochen noch frei ist.',
    es: 'Lo que aún queda libre en las próximas tres semanas.',
    nl: 'Wat de komende drie weken nog vrij is.',
    sv: 'Det som fortfarande är ledigt de närmaste tre veckorna.'
  },
  farahMeta: {
    en: 'Compact suite · 2 guests',
    de: 'Kompakte Suite · 2 Gäste',
    es: 'Suite compacta · 2 huéspedes',
    nl: 'Compacte suite · 2 gasten',
    sv: 'Kompakt svit · 2 gäster'
  },
  lounisMeta: {
    en: 'Historic apartment · 2 guests',
    de: 'Altstadt-Apartment · 2 Gäste',
    es: 'Apartamento histórico · 2 huéspedes',
    nl: 'Historisch appartement · 2 gasten',
    sv: 'Historisk lägenhet · 2 gäster'
  },
  zaidMeta: {
    en: 'Terrace apartment · 2 guests',
    de: 'Terrassen-Apartment · 2 Gäste',
    es: 'Apartamento con terraza · 2 huéspedes',
    nl: 'Terrasappartement · 2 gasten',
    sv: 'Terrasslägenhet · 2 gäster'
  },
  mahaMeta: {
    en: 'Apartment with large terrace · 2 guests',
    de: 'Apartment mit großer Terrasse · 2 Gäste',
    es: 'Apartamento con gran terraza · 2 huéspedes',
    nl: 'Appartement met groot terras · 2 gasten',
    sv: 'Lägenhet med stor terrass · 2 gäster'
  },
  playaMeta: {
    en: 'Beach apartment · 2 guests',
    de: 'Strandapartment · 2 Gäste',
    es: 'Apartamento de playa · 2 huéspedes',
    nl: 'Strandappartement · 2 gasten',
    sv: 'Strandlägenhet · 2 gäster'
  },
  familySurfMeta: {
    en: 'Penthouse on the Atlantic · up to 4 guests',
    de: 'Penthouse am Atlantik · bis 4 Gäste',
    es: 'Ático junto al Atlántico · hasta 4 huéspedes',
    nl: 'Penthouse aan de Atlantische Oceaan · tot 4 gasten',
    sv: 'Takvåning vid Atlanten · upp till 4 gäster'
  },
  aboutMeta: {
    en: 'Meet the people behind AMARA and find out how it all began in Frigiliana.',
    de: 'Wie alles in Frigiliana begann und wer euch heute bei AMARA willkommen heißt.',
    es: 'Cómo nació AMARA en Frigiliana y quiénes os reciben hoy.',
    nl: 'Hoe het allemaal begon in Frigiliana en wie jullie nu bij AMARA verwelkomen.',
    sv: 'Hur allt började i Frigiliana och vilka som välkomnar er till AMARA i dag.'
  },
  reviewsMeta: {
    en: 'What guests write after their stay.',
    de: 'Was Gäste nach ihrem Aufenthalt schreiben.',
    es: 'Lo que escriben los huéspedes después de su estancia.',
    nl: 'Wat gasten na hun verblijf schrijven.',
    sv: 'Vad gäster skriver efter sin vistelse.'
  },
  directBookingMeta: {
    en: 'Best rate, direct contact and a mid-stay clean from eight nights.',
    de: 'Bestpreis, direkter Kontakt und Zwischenreinigung ab acht Nächten.',
    es: 'Mejor precio, contacto directo y limpieza durante la estancia a partir de ocho noches.',
    nl: 'Beste prijs, direct contact en tussentijdse schoonmaak vanaf acht nachten.',
    sv: 'Bästa pris, direktkontakt och mellanstädning från åtta nätter.'
  },
  amenitiesMeta: {
    en: 'Comfort and services across all stays.',
    de: 'Komfort und Leistungen aller Unterkünfte im Überblick.',
    es: 'Comodidad y servicios de todos los alojamientos.',
    nl: 'Comfort en services van alle verblijven.',
    sv: 'Komfort och service i alla boenden.'
  },
  faqMeta: {
    en: 'Answers about booking, arrival and your stay.',
    de: 'Antworten zu Buchung, Anreise und Aufenthalt.',
    es: 'Respuestas sobre reserva, llegada y estancia.',
    nl: 'Antwoorden over boeken, aankomst en verblijf.',
    sv: 'Svar om bokning, ankomst och vistelse.'
  }
} satisfies Record<string, Record<AmaraLanguage, string>>;

export const globalBookingNavLinks = [
  {
    token: 'direct_booking_benefits',
    labels: { ...trustLabels.direct_booking_benefits, de: 'Direktbuchungsvorteile' }
  },
  { token: 'last_minute_stays', labels: globalNavLabels.lastMinuteStays }
] as const satisfies readonly { token: LinkToken; labels: Record<AmaraLanguage, string> }[];

export type GlobalNavItem = {
  token: LinkToken;
  label: string;
  description?: string;
  sectionLabel?: string;
  separatedSection?: boolean;
  overview?: boolean;
};

export type GlobalNavGroup = {
  id: 'locations' | 'stays' | 'aboutAmara';
  label: string;
  items: GlobalNavItem[];
};

/** Destination tokens stay reachable from the header even where they are gated elsewhere. */
export const forcedEnabledNavTokens: LinkToken[] = [
  'location_frigiliana',
  'location_nerja',
  'location_tarifa'
];

export function createGlobalNavGroups(currentLang: AmaraLanguage): GlobalNavGroup[] {
  const t = (key: keyof typeof globalNavLabels) =>
    globalNavLabels[key][currentLang] ?? globalNavLabels[key].en;

  return [
    {
      /**
       * One row per destination, no section heading. The destination pages carry the
       * onward bridge into their experience hub, so the header stays a place chooser
       * instead of repeating the same three names under a second ordering logic.
       */
      id: 'locations',
      label: t('locations'),
      items: [
        {
          token: 'location_frigiliana',
          label: t('locationFrigiliana'),
          description: t('locationFrigilianaMeta')
        },
        {
          token: 'location_nerja',
          label: t('locationNerja'),
          description: t('locationNerjaMeta')
        },
        {
          token: 'location_tarifa',
          label: t('locationTarifa'),
          description: t('locationTarifaMeta')
        }
      ]
    },
    {
      id: 'stays',
      label: t('stays'),
      items: [
        { token: 'romantic_hideaways', label: t('allStays'), overview: true },
        {
          token: 'farah',
          label: 'Farah',
          description: t('farahMeta'),
          sectionLabel: t('locationFrigiliana')
        },
        { token: 'lounis', label: 'Lounis', description: t('lounisMeta') },
        { token: 'zaid', label: 'Zaid', description: t('zaidMeta') },
        { token: 'maha', label: 'Maha', description: t('mahaMeta') },
        {
          token: 'playa',
          label: 'Playa',
          description: t('playaMeta'),
          sectionLabel: t('locationNerja')
        },
        {
          token: 'tarifa',
          label: 'Family & Surf',
          description: t('familySurfMeta'),
          sectionLabel: t('locationTarifa')
        },
        {
          token: 'last_minute_stays',
          label: t('currentOffers'),
          description: t('currentOffersMeta'),
          sectionLabel: t('lastMinuteStays'),
          separatedSection: true
        }
      ]
    },
    {
      id: 'aboutAmara',
      label: t('aboutAmara'),
      items: [
        {
          token: 'about',
          label: storyLabels[currentLang],
          description: t('aboutMeta'),
          overview: true
        },
        {
          token: 'amara_magazine',
          label: magazineLabels.magazine[currentLang],
          description: magazineLabels.description[currentLang]
        },
        {
          token: 'amara_experience',
          label: t('amaraExperience'),
          description: t('amaraExperienceMeta')
        },
        {
          token: 'reviews_hub',
          label: trustLabels.reviews_hub[currentLang],
          description: t('reviewsMeta')
        },
        {
          token: 'direct_booking_benefits',
          label: trustLabels.direct_booking_benefits[currentLang],
          description: t('directBookingMeta')
        },
        {
          token: 'amenities',
          label: trustLabels.amenities[currentLang],
          description: t('amenitiesMeta')
        },
        {
          token: 'faq_general',
          label: trustLabels.faq_general[currentLang],
          description: t('faqMeta')
        }
      ]
    }
  ];
}
