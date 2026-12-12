import type { LocalizedText } from '../types/content';
import type { LinkToken } from '../lib/linkResolver';
import type { AmaraAuthoringSeo, AmaraLanguage } from '../types/seo';
import type { VacationRentalBookingKey } from './vacationRentalEntities';

const l = (en: string, de: string, es: string, nl: string, sv: string): LocalizedText => ({
  en,
  de,
  es,
  nl,
  sv
});

export interface LastMinutePromotion {
  stay: VacationRentalBookingKey;
  arrival: string;
  departure: string;
  guests: number;
  regularTotalCents: number;
}

// The regular EUR total must be the genuine price for these dates, guests and fees.
// The live Lodgify quote must already include the reduction.
export const lastMinutePromotions: readonly LastMinutePromotion[] = [];

export const lastMinuteStaysSeo: AmaraAuthoringSeo = {
  version: '2026-12-11-last-minute-stays-v3.0-D',
  pageType: 'D',
  schemaType: 'none',
  entityKey: 'amara-brand',
  languages: {
    en: {
      title: 'Last-minute stays in Frigiliana, Nerja & Tarifa | AMARA',
      description: 'Book a spontaneous stay in Andalusia. See available dates and the total price for each stay in the next three weeks.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    de: {
      title: 'Last Minute in Frigiliana, Nerja & Tarifa | AMARA',
      description: 'Bucht eure spontane Auszeit in Andalusien. Hier findet ihr freie Reisetermine in den nächsten drei Wochen mit Gesamtpreis für den Aufenthalt.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    es: {
      title: 'Estancias de última hora en Frigiliana, Nerja y Tarifa | AMARA',
      description: 'Reservad una escapada a Andalucía. Consultad las fechas disponibles en las próximas tres semanas y el precio total de cada estancia.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    nl: {
      title: 'Last minute in Frigiliana, Nerja & Tarifa | AMARA',
      description: 'Boek een spontane vakantie in Andalusië. Bekijk de vrije data in de komende drie weken met de totaalprijs per verblijf.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    sv: {
      title: 'Sista minuten i Frigiliana, Nerja och Tarifa | AMARA',
      description: 'Boka en spontan resa till Andalusien. Se lediga datum de närmaste tre veckorna med totalpris för varje vistelse.',
      robots: 'index, follow',
      canonical: 'auto'
    }
  },
  ogImage: '/images/hero-frigiliana.jpg'
};

export const lastMinuteStaysCopy = {
  hero: {
    breadcrumb: l('Last Minute', 'Last Minute', 'Última hora', 'Last minute', 'Sista minuten'),
    title: l('Last minute in Andalusia', 'Last Minute in Andalusien', 'Última hora en Andalucía', 'Last minute in Andalusië', 'Sista minuten i Andalusien'),
    lead: l(
      'A few days together in the hills or by the sea.',
      'Ein paar Tage zu zweit zwischen Bergdorf und Meer.',
      'Unos días en pareja entre pueblos blancos y mar.',
      'Een paar dagen samen in de heuvels of aan zee.',
      'Några dagar tillsammans bland bergen eller vid havet.'
    )
  },
  live: {
    title: l('Available stays', 'Freie Reisetermine', 'Estancias disponibles', 'Beschikbare verblijven', 'Lediga vistelser'),
    intro: l(
      'Selected dates in the next three weeks.',
      'Ausgewählte Termine in den nächsten drei Wochen.',
      'Fechas seleccionadas para las próximas tres semanas.',
      'Geselecteerde data in de komende drie weken.',
      'Utvalda datum de närmaste tre veckorna.'
    ),
    guests: l('Guests', 'Gäste', 'Huéspedes', 'Gasten', 'Gäster'),
    guest: l('{count} guest', '{count} Gast', '{count} huésped', '{count} gast', '{count} gäst'),
    guestsPlural: l('{count} guests', '{count} Gäste', '{count} huéspedes', '{count} gasten', '{count} gäster'),
    loading: l('Checking the calendar…', 'Wir schauen in den Kalender …', 'Miramos el calendario…', 'We kijken in de kalender…', 'Vi tittar i kalendern…'),
    ready: l('Free for {guests}', 'Frei für {guests}', 'Libre para {guests}', 'Vrij voor {guests}', 'Ledigt för {guests}'),
    empty: l('There are currently no last-minute stays for this number of guests. See all dates to find more availability.', 'Für eure Gästezahl ist gerade kein Last-Minute-Aufenthalt dabei. In der Suche findet ihr weitere freie Termine.', 'Ahora mismo no tenemos estancias de última hora para ese número de huéspedes. En el buscador encontraréis más fechas libres.', 'Voor dit aantal gasten hebben we op dit moment geen lastminuteverblijven. In de zoekfunctie vinden jullie meer vrije data.', 'Just nu har vi inga sista minuten-vistelser för det här antalet gäster. I sökningen hittar ni fler lediga datum.'),
    error: l('Our calendar is not responding right now. Try again in a moment or use the regular availability search.', 'Unser Kalender antwortet gerade nicht. Versucht es gleich noch einmal oder nutzt die normale Verfügbarkeitssuche.', 'Nuestro calendario no responde ahora mismo. Probad de nuevo en un momento o usad la búsqueda normal de disponibilidad.', 'Onze kalender reageert even niet. Probeer het zo opnieuw of gebruik de gewone beschikbaarheidszoeker.', 'Vår kalender svarar inte just nu. Försök igen om en stund eller använd den vanliga tillgänglighetssökningen.'),
    totalPrice: l('Last-minute total', 'Last-Minute-Gesamtpreis', 'Total de última hora', 'Totaalprijs last minute', 'Totalpris sista minuten'),
    regularPrice: l('Regular total', 'Regulärer Gesamtpreis', 'Precio total habitual', 'Normale totaalprijs', 'Ordinarie totalpris'),
    discount: l('−10%', '−10 %', '−10 %', '−10%', '−10 %'),
    bookStay: l('Book this stay', 'Aufenthalt buchen', 'Reservar estancia', 'Boek dit verblijf', 'Boka vistelsen'),
    viewStayDetails: l('View stay', 'Unterkunft ansehen', 'Ver alojamiento', 'Verblijf bekijken', 'Visa boendet'),
    night: l('{count} night', '{count} Nacht', '{count} noche', '{count} nacht', '{count} natt'),
    nights: l('{count} nights', '{count} Nächte', '{count} noches', '{count} nachten', '{count} nätter'),
    noScript: l('JavaScript is required for the live search. You can still use the regular availability search.', 'Für die Live-Suche ist JavaScript erforderlich. Ihr könnt weiterhin die reguläre Verfügbarkeitssuche nutzen.', 'La búsqueda en directo necesita JavaScript. También podéis utilizar la búsqueda habitual de disponibilidad.', 'Voor de live zoekopdracht is JavaScript nodig. Jullie kunnen ook de gewone beschikbaarheidszoeker gebruiken.', 'JavaScript krävs för live-sökningen. Ni kan också använda den vanliga tillgänglighetssökningen.'),
    regularSearch: l('See all dates', 'Alle Termine ansehen', 'Ver todas las fechas', 'Alle data bekijken', 'Se alla datum')
  },
  destinationsTitle: l('Three places, a few nights', 'Drei Orte, ein paar Nächte', 'Tres lugares, unas noches', 'Drie plekken, een paar nachten', 'Tre platser, några nätter'),
  destinations: [
    {
      id: 'frigiliana',
      token: 'location_frigiliana' as LinkToken,
      title: l('Frigiliana · a few nights in the mountain village', 'Frigiliana · ein paar Nächte im Bergdorf', 'Frigiliana · unas noches en el pueblo de montaña', 'Frigiliana · een paar nachten in het bergdorp', 'Frigiliana · några nätter i bergsbyn'),
      body: l('White lanes, evenings that turn quiet once the day visitors have left, and four apartments in one house, so four chances of a gap.', 'Weiße Gassen, Abende, die ruhig werden, sobald die Tagesgäste weg sind, und vier Wohnungen in einem Haus, also vier Chancen auf eine Lücke.', 'Callejuelas blancas, noches que se calman en cuanto se van los visitantes de día, y cuatro apartamentos en una casa, o sea cuatro oportunidades de encontrar un hueco.', 'Witte steegjes, avonden die rustig worden zodra de dagjesmensen weg zijn, en vier appartementen in één huis, dus vier kansen op een gat.', 'Vita gränder, kvällar som blir stilla när dagsbesökarna åkt, och fyra lägenheter i ett hus, alltså fyra chanser till en lucka.'),
      linkLabel: l('Discover Frigiliana', 'Frigiliana entdecken', 'Descubrir Frigiliana', 'Ontdek Frigiliana', 'Upptäck Frigiliana')
    },
    {
      id: 'nerja',
      token: 'location_nerja' as LinkToken,
      title: l('Nerja · Mediterranean days close to the beach', 'Nerja · Mittelmeertage nahe am Strand', 'Nerja · días mediterráneos cerca de la playa', 'Nerja · mediterrane dagen dicht bij het strand', 'Nerja · medelhavsdagar nära stranden'),
      body: l('AMARA Playa: 200 metres to the beach, 500 to the Balcón, a morning swim and tapas in the evening. For a spontaneous weekend that is more than enough.', 'AMARA Playa: 200 Meter zum Strand, 500 zum Balcón, morgens ins Meer und abends Tapas. Für ein spontanes Wochenende reicht das völlig.', 'AMARA Playa: 200 metros a la playa, 500 al Balcón, un baño por la mañana y tapas por la noche. Para un fin de semana improvisado sobra.', 'AMARA Playa: 200 meter naar het strand, 500 naar de Balcón, ’s ochtends de zee in en ’s avonds tapas. Voor een spontaan weekend is dat ruim genoeg.', 'AMARA Playa: 200 meter till stranden, 500 till Balcón, ett morgondopp och tapas på kvällen. För en spontan helg räcker det gott och väl.'),
      linkLabel: l('Discover Nerja', 'Nerja entdecken', 'Descubrir Nerja', 'Ontdek Nerja', 'Upptäck Nerja')
    },
    {
      id: 'tarifa',
      token: 'location_tarifa' as LinkToken,
      title: l('Tarifa · wind, Atlantic and room for four', 'Tarifa · Wind, Atlantik und Platz für vier', 'Tarifa · viento, Atlántico y sitio para cuatro', 'Tarifa · wind, Atlantische Oceaan en plek voor vier', 'Tarifa · vind, Atlanten och plats för fyra'),
      body: l('Family & Surf: 75 m² over two floors, a west-facing balcony over the Atlantic, underground garage and the beach on foot. When the wind is up, you see it from the balcony.', 'Family & Surf: 75 m² auf zwei Etagen, Balkon nach Westen über den Atlantik, Tiefgarage und der Strand zu Fuß. Wenn der Wind steht, seht ihr es vom Balkon.', 'Family & Surf: 75 m² en dos plantas, balcón al oeste sobre el Atlántico, garaje subterráneo y la playa a pie. Cuando hay viento, lo veis desde el balcón.', 'Family & Surf: 75 m² over twee verdiepingen, balkon op het westen boven de Atlantische Oceaan, ondergrondse garage en het strand te voet. Als de wind staat, zien jullie het vanaf het balkon.', 'Family & Surf: 75 m² på två plan, balkong mot väster över Atlanten, garage under huset och stranden till fots. När vinden ligger på ser ni det från balkongen.'),
      linkLabel: l('Discover Tarifa', 'Tarifa entdecken', 'Descubrir Tarifa', 'Ontdek Tarifa', 'Upptäck Tarifa')
    }
  ],
  faqTitle: l('Quick questions', 'Kurz gefragt', 'Preguntas rápidas', 'Kort gevraagd', 'Kort frågat'),
  faq: [
    {
      id: 'price',
      question: l('What does the total cover?', 'Für welche Nächte gilt der Gesamtpreis?', '¿Qué cubre el precio total?', 'Waarvoor geldt de totaalprijs?', 'Vad omfattar totalpriset?'),
      answer: l('The total applies to all the nights shown and the number of guests selected. Any discount shown is already included.', 'Der Gesamtpreis gilt für alle angegebenen Nächte und die ausgewählte Gästezahl. Ein angezeigter Rabatt ist bereits eingerechnet.', 'El total corresponde a todas las noches indicadas y al número de huéspedes seleccionado. Si veis un descuento, ya está incluido.', 'De totaalprijs geldt voor alle getoonde nachten en het gekozen aantal gasten. Een getoonde korting is al verrekend.', 'Totalpriset gäller alla nätter som visas och det valda antalet gäster. En eventuell rabatt som visas är redan avdragen.')
    },
    {
      id: 'selection',
      question: l('Can we book different dates?', 'Können wir andere Reisedaten buchen?', '¿Podemos reservar otras fechas?', 'Kunnen we andere data boeken?', 'Kan vi boka andra datum?'),
      answer: l('Use our availability search for more dates and their current prices.', 'In unserer Verfügbarkeitssuche findet ihr weitere Termine mit den aktuellen Preisen.', 'En nuestro buscador de disponibilidad encontraréis más fechas con sus precios actuales.', 'In onze zoekfunctie vinden jullie meer vrije data en de actuele prijzen.', 'I vår sökning hittar ni fler lediga datum och deras aktuella priser.')
    },
    {
      id: 'confirmation',
      question: l('When are the dates reserved for us?', 'Ab wann ist der Termin für uns reserviert?', '¿Cuándo quedan reservadas las fechas?', 'Wanneer staan de data voor ons vast?', 'När är datumen reserverade för oss?'),
      answer: l('Your dates are reserved as soon as your booking is confirmed.', 'Mit eurer Buchungsbestätigung ist der Aufenthalt für euch reserviert.', 'Las fechas quedan reservadas en cuanto se confirma vuestra reserva.', 'Jullie data staan vast zodra jullie boeking is bevestigd.', 'Datumen är reserverade för er så snart bokningen är bekräftad.')
    }
  ]
} as const;

export const lastMinuteLocale: Record<AmaraLanguage, string> = {
  en: 'en-GB',
  de: 'de-DE',
  es: 'es-ES',
  nl: 'nl-NL',
  sv: 'sv-SE'
};
