import { MAX_STAY_NIGHTS } from '../lib/bookingLimits.mjs';
import type { LocalizedText } from '../types/content';
import type { AmaraLanguage } from '../types/seo';

export type StaySearchDestination = 'all' | 'frigiliana' | 'nerja' | 'tarifa';

const localized = <T extends LocalizedText>(value: T) => value;

export const staySearchDestinations: Array<{
  value: StaySearchDestination;
  label: LocalizedText;
}> = [
  {
    value: 'all',
    label: localized({
      en: 'All destinations', de: 'Alle Reiseziele', es: 'Todos los destinos',
      nl: 'Alle bestemmingen', sv: 'Alla resmål'
    })
  },
  { value: 'frigiliana', label: localized({ en: 'Frigiliana', de: 'Frigiliana', es: 'Frigiliana', nl: 'Frigiliana', sv: 'Frigiliana' }) },
  { value: 'nerja', label: localized({ en: 'Nerja', de: 'Nerja', es: 'Nerja', nl: 'Nerja', sv: 'Nerja' }) },
  { value: 'tarifa', label: localized({ en: 'Tarifa', de: 'Tarifa', es: 'Tarifa', nl: 'Tarifa', sv: 'Tarifa' }) }
];

export const resetTripLabel = localized({
  en: 'Clear trip details', de: 'Reiseauswahl löschen', es: 'Borrar la selección',
  nl: 'Reisgegevens wissen', sv: 'Rensa reseuppgifter'
});

export const staySearchCopy = {
  capacity: localized({
    en: 'Up to {count} guests', de: 'Bis zu {count} Gäste', es: 'Hasta {count} huéspedes',
    nl: 'Maximaal {count} gasten', sv: 'Upp till {count} gäster'
  }),
  checkSelection: localized({
    en: 'Check availability to see total prices for these dates.',
    de: 'Prüft die Verfügbarkeit, um die Gesamtpreise für eure Reisedaten zu sehen.',
    es: 'Consultad la disponibilidad para ver el precio total de cada alojamiento.',
    nl: 'Controleer de beschikbaarheid om de totaalprijzen voor jullie verblijf te zien.',
    sv: 'Se vilka boenden som är lediga och vad hela vistelsen kostar genom att söka på era datum.'
  }),
  eyebrow: localized({ en: 'Find your AMARA stay', de: 'Eure AMARA-Unterkunft finden', es: 'Encontrad vuestro alojamiento AMARA', nl: 'Vind jullie AMARA-verblijf', sv: 'Hitta ert AMARA-boende' }),
  destination: localized({ en: 'Destination', de: 'Reiseziel', es: 'Destino', nl: 'Bestemming', sv: 'Resmål' }),
  arrival: localized({ en: 'Arrival', de: 'Anreise', es: 'Llegada', nl: 'Aankomst', sv: 'Ankomst' }),
  departure: localized({ en: 'Departure', de: 'Abreise', es: 'Salida', nl: 'Vertrek', sv: 'Avresa' }),
  guests: localized({ en: 'Guests', de: 'Gäste', es: 'Huéspedes', nl: 'Gasten', sv: 'Gäster' }),
  chooseArrival: localized({ en: 'Choose arrival', de: 'Anreise wählen', es: 'Elegir llegada', nl: 'Aankomst kiezen', sv: 'Välj ankomst' }),
  chooseDeparture: localized({ en: 'Choose departure', de: 'Abreise wählen', es: 'Elegir salida', nl: 'Vertrek kiezen', sv: 'Välj avresa' }),
  submit: localized({ en: 'Check availability', de: 'Verfügbarkeit prüfen', es: 'Consultar disponibilidad', nl: 'Beschikbaarheid bekijken', sv: 'Se tillgänglighet' }),
  guest: localized({ en: '{count} guest', de: '{count} Gast', es: '{count} huésped', nl: '{count} gast', sv: '{count} gäst' }),
  guestsPlural: localized({ en: '{count} guests', de: '{count} Gäste', es: '{count} huéspedes', nl: '{count} gasten', sv: '{count} gäster' }),
  guestsCompact: localized({ en: '{count} P.', de: '{count} P.', es: '{count} P.', nl: '{count} P.', sv: '{count} P.' }),
  calendarTitle: localized({ en: 'Choose your stay', de: 'Aufenthalt wählen', es: 'Elegid vuestra estancia', nl: 'Kies jullie verblijf', sv: 'Välj er vistelse' }),
  calendarHelp: localized({ en: `Choose arrival and departure — up to ${MAX_STAY_NIGHTS} nights.`, de: `Wählt eure Reisedaten für bis zu ${MAX_STAY_NIGHTS} Nächte.`, es: `Elegid las fechas de vuestra estancia de hasta ${MAX_STAY_NIGHTS} noches.`, nl: `Kies aankomst en vertrek — voor maximaal ${MAX_STAY_NIGHTS} nachten.`, sv: `Välj ankomst och avresa — för högst ${MAX_STAY_NIGHTS} nätter.` }),
  selectionCompleteHelp: localized({ en: 'Your dates are set. Check availability or choose a new arrival.', de: 'Eure Reisedaten stehen. Prüft jetzt die Verfügbarkeit oder wählt eine neue Anreise.', es: 'Ya tenéis las fechas. Consultad la disponibilidad o elegid otra llegada.', nl: 'Jullie data staan vast. Bekijk de beschikbaarheid of kies een nieuwe aankomst.', sv: 'Era datum är valda. Se tillgängligheten eller välj en ny ankomst.' }),
  loadingCalendar: localized({ en: 'Loading live availability for your destination…', de: 'Live-Verfügbarkeit für euer Reiseziel wird geladen…', es: 'Cargando la disponibilidad actual para vuestro destino…', nl: 'Live beschikbaarheid voor jullie bestemming wordt geladen…', sv: 'Aktuell tillgänglighet för ert resmål hämtas…' }),
  calendarError: localized({ en: 'We cannot load live availability right now, so dates are temporarily locked. Please reload the page and try again.', de: 'Wir können die Live-Verfügbarkeit gerade nicht laden. Deshalb ist die Datumsauswahl vorübergehend gesperrt. Bitte ladet die Seite neu und versucht es noch einmal.', es: 'Ahora mismo no podemos cargar la disponibilidad. Por eso, las fechas están bloqueadas temporalmente. Recargad la página e intentadlo de nuevo.', nl: 'We kunnen op dit moment niet zien welke data vrij zijn. Laad de pagina opnieuw en probeer het nog eens.', sv: 'Vi kan inte hämta aktuell tillgänglighet just nu. Därför går det tillfälligt inte att välja datum. Ladda om sidan och försök igen.' }),
  chooseDepartureHelp: localized({ en: `Now choose a departure, up to ${MAX_STAY_NIGHTS} nights after arrival.`, de: `Wählt euren Abreisetag. Ihr könnt bis zu ${MAX_STAY_NIGHTS} Nächte bleiben.`, es: `Ahora elegid una salida, hasta ${MAX_STAY_NIGHTS} noches después de la llegada.`, nl: `Kies nu een vertrek, maximaal ${MAX_STAY_NIGHTS} nachten na aankomst.`, sv: `Välj nu avresa, högst ${MAX_STAY_NIGHTS} nätter efter ankomst.` }),
  minimumStayHelp: localized({
    en: 'Minimum stay from this arrival: {count} nights. Earliest possible departure: {departure}.',
    de: 'Bei dieser Anreise bleibt ihr mindestens {count} Nächte. Früheste Abreise am {departure}.',
    es: 'Si llegáis ese día, la estancia mínima es de {count} noches. Podéis salir a partir del {departure}.',
    nl: 'Bij aankomst op deze dag blijven jullie minimaal {count} nachten. Vertrek kan vanaf {departure}.',
    sv: 'Om ni anländer den här dagen behöver ni boka minst {count} nätter. Tidigaste möjliga avresa är den {departure}.'
  }),
  minimumStayPending: localized({
    en: 'You’ll need at least {count} nights. Open the next month to see which departure dates are available.',
    de: 'Bei dieser Anreise bleibt ihr mindestens {count} Nächte. Im nächsten Monat seht ihr, wann ihr abreisen könnt.',
    es: 'Tendréis que quedaros al menos {count} noches. Pasad al mes siguiente para ver las fechas de salida disponibles.',
    nl: 'Jullie verblijven minimaal {count} nachten. Kijk in de volgende maand op welke dagen jullie kunnen vertrekken.',
    sv: 'Ni behöver stanna minst {count} nätter. Gå till nästa månad för att se vilka avresedagar som är lediga.'
  }),
  minimumStayViolation: localized({
    en: 'A minimum stay of {count} nights applies for arrival on {arrival}. Please choose a departure on or after {departure}.',
    de: 'Bei einer Anreise am {arrival} beträgt der Mindestaufenthalt {count} Nächte. Bitte wählt eine Abreise ab dem {departure}.',
    es: 'Para una llegada el {arrival}, la estancia mínima es de {count} noches. Elegid una salida a partir del {departure}.',
    nl: 'Bij aankomst op {arrival} geldt een minimumverblijf van {count} nachten. Kies een vertrek vanaf {departure}.',
    sv: 'Vid ankomst den {arrival} gäller minst {count} nätter. Välj avresa tidigast den {departure}.'
  }),
  stayContinuityViolation: localized({
    en: 'None of the places in this search is available for the whole stay from {arrival} to {departure}. You can choose a new arrival date.',
    de: 'Für den gesamten Zeitraum vom {arrival} bis zum {departure} ist in eurer Auswahl keine Unterkunft frei. Ihr könnt einen neuen Anreisetag wählen.',
    es: 'Ninguno de los alojamientos de esta búsqueda está libre del {arrival} al {departure} para toda la estancia. Podéis elegir otra fecha de llegada.',
    nl: 'Geen van de verblijven in deze selectie is de hele periode van {arrival} tot {departure} vrij. Kies gerust een andere aankomstdatum.',
    sv: 'Inget av boendena i sökningen är ledigt hela perioden från {arrival} till {departure}. Ni kan välja en annan ankomstdag.'
  }),
  previousMonth: localized({ en: 'Previous month', de: 'Vorheriger Monat', es: 'Mes anterior', nl: 'Vorige maand', sv: 'Föregående månad' }),
  nextMonth: localized({ en: 'Next month', de: 'Nächster Monat', es: 'Mes siguiente', nl: 'Volgende maand', sv: 'Nästa månad' }),
  resetDates: localized({ en: 'Start over', de: 'Neu wählen', es: 'Volver a elegir', nl: 'Opnieuw kiezen', sv: 'Välj på nytt' }),
  closeCalendar: localized({ en: 'Close calendar', de: 'Kalender schließen', es: 'Cerrar calendario', nl: 'Kalender sluiten', sv: 'Stäng kalendern' }),
  unavailableDay: localized({ en: 'Unavailable', de: 'Nicht wählbar', es: 'No disponible', nl: 'Niet beschikbaar', sv: 'Inte tillgänglig' }),
  availableDay: localized({ en: 'Available', de: 'Wählbar', es: 'Disponible', nl: 'Beschikbaar', sv: 'Tillgänglig' }),
  invalidDeparture: localized({
    en: 'not selectable as departure', de: 'nicht als Abreise auswählbar',
    es: 'no seleccionable como salida', nl: 'niet selecteerbaar als vertrek',
    sv: 'kan inte väljas som avresa'
  }),
  minimumStayDeparture: localized({
    en: 'Too early to check out. Select for the minimum stay.',
    de: 'Für die Abreise zu früh. Auswählen, um den Mindestaufenthalt zu erfahren.',
    es: 'Es demasiado pronto para salir. Seleccionad el día para ver la estancia mínima.',
    nl: 'Te vroeg voor vertrek. Selecteer de dag voor de minimale verblijfsduur.',
    sv: 'För tidigt för avresa. Välj dagen för att se minsta antal nätter.'
  }),
  stayContinuityDeparture: localized({
    en: 'No single place is free for the whole stay. Select for details.',
    de: 'Keine Unterkunft ist durchgehend frei. Auswählen für weitere Informationen.',
    es: 'No hay ningún alojamiento libre para toda la estancia. Seleccionad el día para ver los detalles.',
    nl: 'Geen enkel verblijf is de hele periode vrij. Selecteer de dag voor meer informatie.',
    sv: 'Inget boende är ledigt hela perioden. Välj dagen för mer information.'
  }),
  selectedArrival: localized({
    en: 'selected arrival', de: 'gewählte Anreise', es: 'llegada seleccionada',
    nl: 'gekozen aankomst', sv: 'vald ankomst'
  }),
  newArrivalDay: localized({
    en: 'select as new arrival', de: 'als neue Anreise wählen', es: 'elegir como nueva llegada',
    nl: 'als nieuwe aankomst kiezen', sv: 'välj som ny ankomst'
  }),
  fromPrice: localized({
    en: 'from {price}', de: 'ab {price}', es: 'desde {price}',
    nl: 'vanaf {price}', sv: 'från {price}'
  }),
  invalidSearch: localized({ en: 'Choose arrival and departure to see available stays and total prices.', de: 'Wählt An- und Abreise. Dann seht ihr freie Unterkünfte mit Gesamtpreis.', es: 'Elegid la llegada y la salida para ver alojamientos disponibles y precios totales.', nl: 'Kies aankomst en vertrek om beschikbare verblijven en totaalprijzen te zien.', sv: 'Välj ankomst och avresa för att se lediga boenden och totalpriser.' }),
  resultsEyebrow: localized({
    en: 'Your time away together starts here.',
    de: 'Eure gemeinsame Auszeit beginnt hier.',
    es: 'Vuestra escapada juntos empieza aquí.',
    nl: 'Jullie tijd samen begint hier.',
    sv: 'Er tid tillsammans börjar här.'
  }),
  resultsTitle: localized({
    en: 'Availability & booking',
    de: 'Verfügbarkeit & Buchung',
    es: 'Disponibilidad y reservas',
    nl: 'Beschikbaarheid en boeken',
    sv: 'Tillgänglighet och bokning'
  }),
  resultsLead: localized({
    en: 'Choose your travel dates to see which of our six AMARA stays are available and the total cost of your stay.',
    de: 'Wählt eure Reisedaten und seht, welche unserer sechs AMARA-Unterkünfte verfügbar sind und was euer Aufenthalt insgesamt kostet.',
    es: 'Elegid vuestras fechas y consultad cuáles de los seis alojamientos AMARA están disponibles y cuánto cuesta la estancia en total.',
    nl: 'Kies jullie reisdata en bekijk welke van onze zes AMARA-verblijven beschikbaar zijn en wat jullie verblijf in totaal kost.',
    sv: 'Välj era resedatum och se vilka av våra sex AMARA-boenden som är lediga och vad vistelsen kostar totalt.'
  }),
  oneAvailable: localized({
    en: 'One place is available', de: 'Eine Unterkunft ist für euch frei',
    es: 'Hay un alojamiento disponible', nl: 'Er is één verblijf vrij', sv: 'Ett boende är ledigt'
  }),
  severalAvailable: localized({
    en: '{count} places are available', de: '{count} Unterkünfte sind für euch frei',
    es: 'Hay {count} alojamientos disponibles', nl: 'Er zijn {count} verblijven vrij',
    sv: '{count} boenden är lediga'
  }),
  editTrip: localized({
    en: 'Change trip details', de: 'Reisedaten ändern', es: 'Modificar la búsqueda',
    nl: 'Reisgegevens wijzigen', sv: 'Ändra sökning'
  }),
  availableResultsTitle: localized({
    en: 'Available stays', de: 'Verfügbare Unterkünfte', es: 'Alojamientos disponibles',
    nl: 'Beschikbare verblijven', sv: 'Lediga boenden'
  }),
  directBookingNote: localized({
    en: 'Direct bookings include our lowest available price, with all applicable fees.',
    de: 'Bei einer Direktbuchung gilt unser niedrigster verfügbarer Preis inklusive aller anfallenden Gebühren.',
    es: 'Al reservar directamente con nosotros, obtenéis nuestro precio más bajo disponible, con todos los cargos aplicables incluidos.',
    nl: 'Bij een rechtstreekse boeking geldt onze laagst beschikbare prijs, inclusief alle toepasselijke kosten.',
    sv: 'Vid direktbokning gäller vårt lägsta tillgängliga pris, inklusive alla tillämpliga avgifter.'
  }),
  directBookingLinkLabel: localized({
    en: 'See the other benefits', de: 'Weitere Vorteile ansehen',
    es: 'Ver las demás ventajas', nl: 'Bekijk de andere voordelen', sv: 'Se de andra fördelarna'
  }),
  allStaysTitle: localized({ en: 'All AMARA stays', de: 'Alle AMARA-Unterkünfte', es: 'Todos los alojamientos AMARA', nl: 'Alle AMARA-verblijven', sv: 'Alla AMARA-boenden' }),
  destinationStaysTitle: localized({ en: 'Stays in {destination}', de: 'Unterkünfte in {destination}', es: 'Alojamientos en {destination}', nl: 'Verblijven in {destination}', sv: 'Boenden i {destination}' }),
  destinationStaysPrompt: localized({ en: 'Choose your dates to see available stays and total prices.', de: 'Wählt eure Reisedaten, um freie Unterkünfte und Gesamtpreise zu sehen.', es: 'Elegid vuestras fechas para ver los alojamientos disponibles y los precios totales.', nl: 'Kies jullie reisdata om beschikbare verblijven en totaalprijzen te zien.', sv: 'Välj era resedatum för att se lediga boenden och totalpriser.' }),
  loading: localized({ en: 'We are checking availability and total prices…', de: 'Wir prüfen Verfügbarkeit und Gesamtpreise…', es: 'Estamos comprobando la disponibilidad y los precios totales…', nl: 'We controleren beschikbaarheid en totaalprijzen…', sv: 'Vi kontrollerar tillgänglighet och totalpriser…' }),
  totalPrice: localized({ en: 'Total price', de: 'Gesamtpreis', es: 'Precio total', nl: 'Totaalprijs', sv: 'Totalpris' }),
  viewStay: localized({ en: 'View {stay}', de: '{stay} ansehen', es: 'Ver {stay}', nl: 'Bekijk {stay}', sv: 'Se {stay}' }),
  night: localized({ en: '{count} night', de: '{count} Nacht', es: '{count} noche', nl: '{count} nacht', sv: '{count} natt' }),
  nights: localized({ en: '{count} nights', de: '{count} Nächte', es: '{count} noches', nl: '{count} nachten', sv: '{count} nätter' }),
  empty: localized({
    en: 'There are no stays you can book for your chosen dates. Could a few days earlier or later work for you?',
    de: 'Für eure gewählten Reisedaten ist gerade keine passende Unterkunft buchbar. Vielleicht passen auch ein paar Tage davor oder danach?',
    es: 'Ahora mismo no hay ningún alojamiento que podáis reservar para las fechas elegidas. ¿Os vendrían bien unos días antes o después?',
    nl: 'Op de gekozen reisdata is er op dit moment geen passend verblijf te boeken. Schikt het jullie om een paar dagen eerder of later te komen?',
    sv: 'Just nu finns det inget boende att boka för de datum ni har valt. Skulle några dagar tidigare eller senare passa?'
  }),
  otherDestinations: localized({
    en: 'Check other destinations for these dates',
    de: 'Andere Orte für diese Reisedaten prüfen',
    es: 'Buscar en otros destinos para esas fechas',
    nl: 'Voor deze data op andere plekken zoeken',
    sv: 'Sök på andra resmål för samma datum'
  }),
  partialError: localized({ en: 'We could not check every stay right now. The available results shown are up to date.', de: 'Wir konnten gerade nicht alle Unterkünfte prüfen. Die angezeigten verfügbaren Ergebnisse sind aktuell.', es: 'Ahora mismo no hemos podido comprobar todos los alojamientos. Los resultados disponibles que se muestran están actualizados.', nl: 'We konden niet alle verblijven controleren. De getoonde beschikbare resultaten zijn actueel.', sv: 'Vi kunde inte kontrollera alla boenden just nu. De tillgängliga resultaten som visas är aktuella.' }),
  searchError: localized({ en: 'We cannot load availability and prices right now. Please reload the page and try again.', de: 'Wir können Verfügbarkeit und Preise gerade nicht laden. Bitte ladet die Seite neu und versucht es noch einmal.', es: 'Ahora mismo no podemos cargar la disponibilidad y los precios. Recargad la página e intentadlo de nuevo.', nl: 'We kunnen beschikbaarheid en prijzen nu niet laden. Laad de pagina opnieuw en probeer het nog eens.', sv: 'Vi kan inte hämta tillgänglighet och priser just nu. Ladda om sidan och försök igen.' }),
  changeSearch: localized({ en: 'Change search', de: 'Suche ändern', es: 'Cambiar búsqueda', nl: 'Zoekopdracht wijzigen', sv: 'Ändra sökning' })
} satisfies Record<string, LocalizedText>;

export const staySearchLocale: Record<AmaraLanguage, string> = {
  en: 'en-GB', de: 'de-DE', es: 'es-ES', nl: 'nl-NL', sv: 'sv-SE'
};
