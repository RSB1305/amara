import type { LocalizedText } from '../types/content';
import type { LinkToken } from '../lib/linkResolver';
import type { AmaraAuthoringSeo, AmaraLanguage } from '../types/seo';

const l = (en: string, de: string, es: string, nl: string, sv: string): LocalizedText => ({
  en,
  de,
  es,
  nl,
  sv
});

export const lastMinuteStaysSeo: AmaraAuthoringSeo = {
  version: '2026-08-25-last-minute-stays-v2.0-D',
  pageType: 'D',
  schemaType: 'none',
  entityKey: 'amara-brand',
  languages: {
    en: {
      title: 'Last-minute stays in Frigiliana, Nerja and Tarifa | AMARA',
      description: 'See which AMARA apartments are available over the next three weeks and what each stay costs in total.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    de: {
      title: 'Kurzfristig frei in Frigiliana, Nerja & Tarifa | AMARA',
      description: 'Welche AMARA-Wohnung in den nächsten drei Wochen noch frei ist, mit Nächten und Gesamtpreis direkt aus unserem Kalender.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    es: {
      title: 'Libre a corto plazo en Frigiliana, Nerja y Tarifa | AMARA',
      description: 'Qué apartamento AMARA sigue libre en las próximas tres semanas, con noches y precio total directamente de nuestro calendario.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    nl: {
      title: 'Op korte termijn vrij in Frigiliana, Nerja & Tarifa | AMARA',
      description: 'Welk AMARA-appartement de komende drie weken nog vrij is, met nachten en totaalprijs rechtstreeks uit onze kalender.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    sv: {
      title: 'Ledigt med kort varsel i Frigiliana, Nerja & Tarifa | AMARA',
      description: 'Vilken AMARA-lägenhet som fortfarande är ledig de närmaste tre veckorna, med nätter och totalpris direkt från vår kalender.',
      robots: 'index, follow',
      canonical: 'auto'
    }
  },
  ogImage: '/images/hero-frigiliana.jpg'
};

export const lastMinuteStaysCopy = {
  hero: {
    breadcrumb: l('Last Minute', 'Last Minute', 'Última hora', 'Last minute', 'Sista minuten'),
    eyebrow: l(
      'A few spontaneous days away',
      'Spontan ein paar schöne Tage',
      'Unos días de escapada improvisada',
      'Spontaan een paar fijne dagen weg',
      'Några fina dagar med kort varsel'
    ),
    title: l(
      'Last minute in Andalusia',
      'Last Minute in Andalusien',
      'Última hora en Andalucía',
      'Last minute in Andalusië',
      'Sista minuten i Andalusien'
    ),
    lead: l(
      'If you have time for a getaway together, see what’s available over the next three weeks in Frigiliana, Nerja and Tarifa.',
      'Wenn ihr kurzfristig Zeit für eine gemeinsame Auszeit habt, findet ihr hier freie Aufenthalte in den nächsten drei Wochen in Frigiliana, Nerja und Tarifa.',
      'Si os apetece una escapada juntos con poca antelación, aquí podéis ver las estancias disponibles durante las próximas tres semanas en Frigiliana, Nerja y Tarifa.',
      'Hebben jullie binnenkort tijd om er samen uit te gaan? Hier zien jullie welke verblijven de komende drie weken vrij zijn in Frigiliana, Nerja en Tarifa.',
      'Har ni tid för några dagar tillsammans med kort varsel? Här ser ni vad som är ledigt de närmaste tre veckorna i Frigiliana, Nerja och Tarifa.'
    ),
    support: l(
      'We check the booking calendar when you open this page and show the available nights and their total prices.',
      'Beim Öffnen laden wir die verfügbaren Nächte und ihre Gesamtpreise aus unserem Buchungskalender.',
      'Al abrir la página, consultamos el calendario de reservas y mostramos las noches disponibles con sus precios totales.',
      'Bij het openen van deze pagina halen we de beschikbare nachten en de bijbehorende totaalprijzen op uit onze boekingskalender.',
      'När ni öppnar sidan hämtar vi lediga nätter och deras totalpriser från vår bokningskalender.'
    )
  },
  live: {
    eyebrow: l('Free right now', 'Gerade frei', 'Libre ahora', 'Nu vrij', 'Ledigt just nu'),
    title: l('Available stays over the next three weeks', 'Freie Aufenthalte in den nächsten drei Wochen', 'Estancias disponibles en las próximas tres semanas', 'Vrije verblijven in de komende drie weken', 'Lediga vistelser de närmaste tre veckorna'),
    intro: l(
      'See up to four stays you can book, one per apartment, with the total price for each.',
      'Ihr seht bis zu vier buchbare Aufenthalte, höchstens einen pro Unterkunft, mit dem jeweiligen Gesamtpreis.',
      'Veréis hasta cuatro estancias que podéis reservar, como máximo una por apartamento, con su precio total.',
      'Jullie zien maximaal vier verblijven die jullie kunnen boeken, één per appartement, met de totaalprijs.',
      'Här visas upp till fyra vistelser som ni kan boka, en per lägenhet, med totalpriset för varje vistelse.'
    ),
    guests: l('Guests', 'Gäste', 'Huéspedes', 'Gasten', 'Gäster'),
    guest: l('{count} guest', '{count} Gast', '{count} huésped', '{count} gast', '{count} gäst'),
    guestsPlural: l('{count} guests', '{count} Gäste', '{count} huéspedes', '{count} gasten', '{count} gäster'),
    loading: l('Checking the calendar…', 'Wir schauen in den Kalender …', 'Miramos el calendario…', 'We kijken in de kalender…', 'Vi tittar i kalendern…'),
    ready: l('Free for {guests}', 'Frei für {guests}', 'Libre para {guests}', 'Vrij voor {guests}', 'Ledigt för {guests}'),
    empty: l('For this number of guests nothing is free at short notice in the next three weeks. The regular search shows all dates.', 'Für diese Gästezahl ist in den nächsten drei Wochen gerade nichts kurzfristig frei. Die normale Suche zeigt alle Termine.', 'Para este número de huéspedes no hay nada libre a corto plazo en las próximas tres semanas. La búsqueda normal muestra todas las fechas.', 'Voor dit aantal gasten is er de komende drie weken niets op korte termijn vrij. De gewone zoekfunctie toont alle data.', 'För det här antalet gäster är inget ledigt med kort varsel de närmaste tre veckorna. Den vanliga sökningen visar alla datum.'),
    error: l('Our calendar is not responding right now. Try again in a moment or use the regular availability search.', 'Unser Kalender antwortet gerade nicht. Versucht es gleich noch einmal oder nutzt die normale Verfügbarkeitssuche.', 'Nuestro calendario no responde ahora mismo. Probad de nuevo en un momento o usad la búsqueda normal de disponibilidad.', 'Onze kalender reageert even niet. Probeer het zo opnieuw of gebruik de gewone beschikbaarheidszoeker.', 'Vår kalender svarar inte just nu. Försök igen om en stund eller använd den vanliga tillgänglighetssökningen.'),
    availableWindow: l('Free at short notice', 'Kurzfristig frei', 'Libre a corto plazo', 'Op korte termijn vrij', 'Ledigt med kort varsel'),
    fromNight: l('bookable from {count} night', 'buchbar ab {count} Nacht', 'reservable desde {count} noche', 'te boeken vanaf {count} nacht', 'kan bokas från {count} natt'),
    fromNights: l('bookable from {count} nights', 'buchbar ab {count} Nächten', 'reservable desde {count} noches', 'te boeken vanaf {count} nachten', 'kan bokas från {count} nätter'),
    exampleStay: l('Example', 'Beispiel', 'Ejemplo', 'Voorbeeld', 'Exempel'),
    totalPrice: l('Total price', 'Gesamtpreis', 'Precio total', 'Totaalprijs', 'Totalpris'),
    viewStayDetails: l('View stay', 'Unterkunft ansehen', 'Ver alojamiento', 'Verblijf bekijken', 'Visa boendet'),
    night: l('{count} night', '{count} Nacht', '{count} noche', '{count} nacht', '{count} natt'),
    nights: l('{count} nights', '{count} Nächte', '{count} noches', '{count} nachten', '{count} nätter'),
    priceNote: l('These nights are shown at our usual direct booking price, with all mandatory charges included.', 'Der angezeigte Gesamtpreis entspricht unserem regulären Direktpreis für diese Nächte und enthält alle Pflichtkosten.', 'El precio total incluye todos los gastos obligatorios y corresponde a nuestra tarifa habitual de reserva directa para esas noches.', 'De totaalprijs is ons gebruikelijke rechtstreekse tarief voor die nachten, inclusief verplichte kosten.', 'Totalpriset är vårt ordinarie direktpris för de här nätterna och inkluderar alla obligatoriska avgifter.'),
    noScript: l('Turn on JavaScript and reload the page to see available dates and total prices.', 'Aktiviert JavaScript und ladet die Seite neu, um freie Termine und Gesamtpreise zu sehen.', 'Activad JavaScript y recargad la página para ver las fechas disponibles y los precios totales.', 'Schakel JavaScript in en laad de pagina opnieuw om vrije data en totaalprijzen te zien.', 'Aktivera JavaScript och ladda om sidan för att se lediga datum och totalpriser.'),
    noScriptContact: l('Email AMARA', 'Schreibt uns per E-Mail', 'Escribidnos por correo', 'Mail ons', 'Mejla oss'),
    regularSearch: l('See all dates', 'Alle Termine ansehen', 'Ver todas las fechas', 'Alle data bekijken', 'Se alla datum')
  },
  destinationsTitle: l('Three places, a few nights', 'Drei Orte, ein paar Nächte', 'Tres lugares, unas noches', 'Drie plekken, een paar nachten', 'Tre platser, några nätter'),
  destinations: [
    {
      id: 'frigiliana',
      token: 'location_frigiliana' as LinkToken,
      title: l('Frigiliana · a few nights in the mountain village', 'Frigiliana · ein paar Nächte im Bergdorf', 'Frigiliana · unas noches en el pueblo de montaña', 'Frigiliana · een paar nachten in het bergdorp', 'Frigiliana · några nätter i bergsbyn'),
      body: l('Once the day visitors leave, the whitewashed lanes quieten down. Our four apartments are in the same house in Frigiliana’s old town.', 'Wenn die Tagesgäste weitergezogen sind, wird es in den weißen Gassen ruhiger. Unsere vier Unterkünfte liegen im selben Haus mitten in Frigilianas Altstadt.', 'Cuando se marchan los visitantes de día, las callejuelas blancas se quedan más tranquilas. Nuestros cuatro alojamientos están en la misma casa, en el casco antiguo de Frigiliana.', 'Als de dagjesmensen weg zijn, wordt het rustiger in de witte straatjes. Onze vier appartementen liggen in hetzelfde huis in het oude centrum van Frigiliana.', 'När dagsbesökarna har åkt blir det lugnare i de vitkalkade gränderna. Våra fyra boenden ligger i samma hus i Frigilianas gamla stadskärna.'),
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
      body: l('Family & Surf has 75 m² over two floors and an underground parking space. The west-facing balcony looks out over the Atlantic, and you can walk to the beach.', 'Family & Surf hat 75 m² auf zwei Etagen und einen Tiefgaragenplatz. Vom Westbalkon blickt ihr über den Atlantik, und den Strand erreicht ihr zu Fuß.', 'Family & Surf tiene 75 m² en dos plantas y una plaza de garaje. Desde el balcón orientado al oeste se ve el Atlántico, y podéis ir andando a la playa.', 'Family & Surf heeft 75 m² verdeeld over twee verdiepingen en een plek in de parkeergarage. Vanaf het balkon op het westen kijken jullie uit over de Atlantische Oceaan. Het strand ligt op loopafstand.', 'Family & Surf har 75 m² i två plan och en plats i garaget. Balkongen vetter mot väster med utsikt över Atlanten, och ni når stranden till fots.'),
      linkLabel: l('Discover Tarifa', 'Tarifa entdecken', 'Descubrir Tarifa', 'Ontdek Tarifa', 'Upptäck Tarifa')
    }
  ],
  faqTitle: l('Quick questions', 'Kurz gefragt', 'Preguntas rápidas', 'Kort gevraagd', 'Kort frågat'),
  faq: [
    {
      id: 'discount',
      question: l('Are these discounted prices?', 'Sind das reduzierte Preise?', '¿Son precios rebajados?', 'Zijn dit kortingsprijzen?', 'Är det rabatterade priser?'),
      answer: l('It is our normal direct price for these nights, all fees included.', 'Es ist unser normaler Direktpreis für diese Nächte, alle Gebühren inklusive.', 'Es nuestro precio directo normal para esas noches, con todas las tasas incluidas.', 'Het is onze normale directe prijs voor deze nachten, alle kosten inbegrepen.', 'Det är vårt vanliga direktpris för dessa nätter, alla avgifter inkluderade.')
    },
    {
      id: 'selection',
      question: l('Why do I only see four?', 'Warum sehe ich nur vier?', '¿Por qué solo veo cuatro?', 'Waarom zie ik er maar vier?', 'Varför ser jag bara fyra?'),
      answer: l('The page shows one gap per apartment from the next three weeks. All dates with prices are in the regular search.', 'Die Seite zeigt je Wohnung eine Lücke aus den nächsten drei Wochen. Alle Termine mit Preis stehen in der normalen Suche.', 'La página muestra un hueco por apartamento de las próximas tres semanas. Todas las fechas con precio están en la búsqueda normal.', 'De pagina toont per appartement één gat uit de komende drie weken. Alle data met prijs staan in de gewone zoekfunctie.', 'Sidan visar en lucka per lägenhet ur de närmaste tre veckorna. Alla datum med pris finns i den vanliga sökningen.')
    },
    {
      id: 'confirmation',
      question: l('Is the gap reserved for me?', 'Ist die Lücke für mich reserviert?', '¿El hueco está reservado para mí?', 'Is het gat voor mij gereserveerd?', 'Är luckan reserverad för mig?'),
      answer: l('Your stay is held for you once your booking is confirmed. Until then, availability can change.', 'Die Unterkunft ist für euch reserviert, sobald eure Buchung bestätigt ist. Bis dahin kann sich die Verfügbarkeit ändern.', 'El alojamiento queda reservado para vosotros cuando se confirma la reserva. Hasta entonces, la disponibilidad puede cambiar.', 'De accommodatie is voor jullie gereserveerd zodra jullie boeking is bevestigd. Tot die tijd kan de beschikbaarheid veranderen.', 'Boendet är reserverat för er så snart er bokning har bekräftats. Fram till dess kan tillgängligheten ändras.')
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
