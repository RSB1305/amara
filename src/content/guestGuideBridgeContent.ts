import type { LocalizedText } from '../types/content';

/**
 * The one public-to-guest transition block (Content Playbook §20, DR-GUEST-005).
 *
 * The meaning: the private Guest Guide is a direct-booking advantage that helps
 * guests prepare for their destination before they travel. The block names only
 * what the guide really holds for the topic: the lines are built from the
 * recommendation records, so a topic without contacts shows no contact line.
 * `{destination}` is the destination name and `{x}` is the optional promise of
 * recommendations shared only with AMARA guests.
 */
export const guestGuideBridgeContent = {
  eyebrow: {
    en: 'Your direct-booking advantage',
    de: 'Euer Direktbuchungs-Vorteil',
    es: 'Vuestra ventaja al reservar directamente',
    nl: 'Jullie voordeel bij direct boeken',
    sv: 'Er fördel när ni bokar direkt'
  } satisfies LocalizedText,
  title: {
    en: 'Local tips for your stay',
    de: 'Persönliche Tipps für euren Aufenthalt',
    es: 'Nuestras recomendaciones para vuestra estancia',
    nl: 'Onze tips voor jullie verblijf',
    sv: 'Våra tips för er vistelse'
  } satisfies LocalizedText,
  lead: {
    en: 'When you book directly with us, you get access to our Guest Guide for {destination}.',
    de: 'Wenn ihr direkt bei uns bucht, bekommt ihr unseren Gästeguide für {destination}.',
    es: 'Si reserváis directamente con nosotros, tendréis acceso a nuestra guía de {destination}.',
    nl: 'Boeken jullie rechtstreeks bij ons, dan krijgen jullie onze gastengids voor {destination}.',
    sv: 'När ni bokar direkt hos oss får ni vår gästguide för {destination}.'
  } satisfies LocalizedText,
  landingLabel: {
    en: 'Discover the Guest Guide',
    de: 'Den Gästeguide entdecken',
    es: 'Descubrir la guía para huéspedes',
    nl: 'Ontdek de Gastengids',
    sv: 'Upptäck Gästguiden'
  } satisfies LocalizedText,
  lines: {
    places: {
      en: 'Restaurants, beaches and walks around {destination}{x}',
      de: 'Restaurants, Strände und Spaziergänge rund um {destination}{x}',
      es: 'Restaurantes, playas y paseos por {destination} y alrededores{x}',
      nl: 'Restaurants, stranden en wandelingen rond {destination}{x}',
      sv: 'Restauranger, stränder och promenader runt {destination}{x}'
    } satisfies LocalizedText,
    exclusive: {
      en: ', with more places we recommend',
      de: ', mit weiteren Adressen für euren Aufenthalt',
      es: ', con otros lugares que os recomendamos',
      nl: ', met extra adressen voor jullie verblijf',
      sv: ', med fler tips för er vistelse'
    } satisfies LocalizedText,
    contacts: {
      en: 'Phone or WhatsApp for reservations',
      de: 'Telefon oder WhatsApp zum Reservieren',
      es: 'Teléfono o WhatsApp para reservar',
      nl: 'Telefoon of WhatsApp om te reserveren',
      sv: 'Telefon eller WhatsApp för att boka'
    } satisfies LocalizedText,
    access: {
      en: 'The way from your front door, in minutes',
      de: 'Der Weg von eurer Haustür, in Minuten',
      es: 'El camino desde vuestra puerta, en minutos',
      nl: 'De route vanaf jullie voordeur, in minuten',
      sv: 'Vägen från er dörr, i minuter'
    } satisfies LocalizedText,
    planB: {
      en: 'A second address in case the first one is full',
      de: 'Eine zweite Adresse, falls die erste voll ist',
      es: 'Una segunda dirección por si la primera está llena',
      nl: 'Een tweede adres voor als het eerste vol is',
      sv: 'En andra adress om den första är full'
    } satisfies LocalizedText,
    firstHand: {
      en: 'What we experienced there ourselves',
      de: 'Was wir dort selbst erlebt haben',
      es: 'Lo que hemos vivido allí nosotros mismos',
      nl: 'Wat we er zelf hebben beleefd',
      sv: 'Vad vi själva har upplevt där'
    } satisfies LocalizedText
  }
};
