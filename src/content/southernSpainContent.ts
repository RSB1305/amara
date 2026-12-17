import type { LocalizedText } from '../types/content';
import type { AmaraAuthoringSeo } from '../types/seo';

const l = (en: string, de: string, es: string, nl: string, sv: string): LocalizedText => ({
  en, de, es, nl, sv
});

export const southernSpainSeo: AmaraAuthoringSeo = {
  version: '2026-12-16-southernSpain-v1',
  pageType: 'B',
  entityKey: 'amara-brand',
  article: {
    datePublished: '2026-12-16',
    dateModified: '2026-12-16',
    authorName: 'Robert Sebastian Böhmer',
    authorType: 'Person',
    authorRoute: 'about'
  },
  languages: {
    en: {
      title: "Southern Spain Itinerary for 7, 10, or 14 Days | AMARA",
      description: "Travel from Málaga to Seville in 7, 10 or 14 days. See where to stay each night, when to visit the Alhambra and how to fit in the coast without changing hotels.",
      robots: 'index, follow',
      canonical: 'auto'
    },
    de: {
      title: "Andalusien-Rundreise ab Málaga in 7, 10 oder 14 Tagen | AMARA",
      description: "Von Málaga über Frigiliana und Granada nach Sevilla. Eure Route für 7, 10 oder 14 Tage mit Übernachtungsorten, Mietwagen, Bahn und Zeit am Meer.",
      robots: 'index, follow',
      canonical: 'auto'
    },
    es: {
      title: "Ruta por Andalucía en 7, 10 o 14 días desde Málaga | AMARA",
      description: "De Málaga a Sevilla por Nerja, Frigiliana y Granada. Dónde pasar la noche, qué tramos hacer en tren y cuándo añadir Córdoba a la ruta.",
      robots: 'index, follow',
      canonical: 'auto'
    },
    nl: {
      title: "Rondreis Andalusië in 7, 10 of 14 dagen vanaf Málaga | AMARA",
      description: "Van Málaga naar Sevilla met een huurauto en de trein. Bekijk de route per dag en ontdek waar jullie tussen de bergen en de zee kunnen overnachten.",
      robots: 'index, follow',
      canonical: 'auto'
    },
    sv: {
      title: "Rundresa i Andalusien på 7, 10 eller 14 dagar | AMARA",
      description: "Flyg till Málaga och res vidare via Frigiliana, Nerja och Granada till Sevilla. Se var ni kan bo och när det lönar sig att hyra bil.",
      robots: 'index, follow',
      canonical: 'auto'
    }
  }
};

export const southernSpainContent = {
  subtitle: l(
    "7, 10 or 14 days for two, from Málaga to Seville",
    "7, 10 oder 14 Tage zu zweit von Málaga bis Sevilla",
    "De Málaga a Sevilla en pareja en 7, 10 o 14 días",
    "Samen van Málaga naar Sevilla in 7, 10 of 14 dagen",
    "Från Málaga till Sevilla på 7, 10 eller 14 dagar för två"
  ),
  intro: l(
    "For a first trip to Andalusia, we’d take ten days. Spend one night in Málaga, three in Frigiliana or Nerja, two in Granada and three in Seville. Those three nights on the coast give you two full days without moving your bags. Walk the whitewashed lanes of Frigiliana one day and spend the next at the beach in Nerja. With two weeks, add a night each in Málaga and Granada and two in Córdoba.",
    "Für eure erste Andalusien-Rundreise empfehlen wir zehn Tage. Nach einer Nacht in Málaga bleibt ihr drei Nächte in Frigiliana oder Nerja, zwei in Granada und drei in Sevilla. So habt ihr einen ganzen Tag für die Gassen im weißen Dorf und einen zweiten fürs Meer. Bei zwei Wochen kommen zwei Nächte in Córdoba und je eine weitere Nacht in Málaga und Granada dazu.",
    "Para una primera ruta por Andalucía, os proponemos diez días. Pasad la primera noche en Málaga, tres en Frigiliana o Nerja, dos en Granada y tres en Sevilla. En la costa podéis dejar las maletas en un solo sitio. Así tenéis un día entero para recorrer el casco antiguo de Frigiliana y otro para bajar a la playa en Nerja. Con dos semanas, también podéis quedaros dos noches en Córdoba.",
    "Voor een eerste rondreis door Andalusië zouden we tien dagen uittrekken. Jullie slapen één nacht in Málaga, drie in Frigiliana of Nerja, twee in Granada en drie in Sevilla. Aan de kust kunnen de koffers drie nachten op dezelfde plek blijven. Zo hebben jullie een hele dag voor de straatjes van Frigiliana en een tweede voor het strand van Nerja. Met twee weken past ook Córdoba in de reis.",
    "För er första rundresa i Andalusien skulle vi välja tio dagar. Börja med en natt i Málaga, stanna tre nätter i Frigiliana eller Nerja och fortsätt med två i Granada och tre i Sevilla. Med tre nätter på samma ställe hinner ni ägna en hel dag åt gränderna i Frigiliana och en åt stranden i Nerja. Har ni två veckor ryms också två nätter i Córdoba."
  ),
  date: l(
    "As of December 2026",
    "Stand Dezember 2026",
    "Diciembre de 2026",
    "Bijgewerkt in december 2026",
    "Uppdaterad i december 2026"
  ),
  see: l(
    "See the route day by day",
    "Zur Route Tag für Tag",
    "Ver la ruta día a día",
    "Bekijk de route per dag",
    "Se resan dag för dag"
  ),
  route: l(
    "How many days do you have?",
    "Wie viele Tage habt ihr Zeit?",
    "¿Cuántos días tenéis?",
    "Hoeveel dagen hebben jullie?",
    "Hur många dagar har ni?"
  ),
  first: l(
    "Day one is the day you arrive in Andalusia. With just a week, go straight to the coast and split a day between the village and the beach. Flying home early from Málaga? Each plan shows how to move your last night there.",
    "Tag eins ist euer Ankunftstag in Andalusien. Habt ihr eine Woche, fahrt ihr direkt an die Küste und verbindet Dorf und Strand an einem Tag. Für einen frühen Rückflug ab Málaga seht ihr unter jedem Plan, wie ihr die letzte Nacht dorthin verlegt.",
    "El primer día es el de vuestra llegada a Andalucía. Si tenéis una semana, seguid hasta la costa y dedicad un mismo día al pueblo y a la playa. ¿Volvéis en un vuelo temprano desde Málaga? Al final de cada ruta os contamos cómo pasar allí la última noche.",
    "De dag waarop jullie in Andalusië aankomen, telt als dag één. Met een week tijd reizen jullie meteen door naar de kust en combineren jullie dorp en strand op één dag. Vroeg terugvliegen vanaf Málaga? Onder elke route staat hoe jullie daar de laatste nacht kunnen doorbrengen.",
    "Dag ett är dagen då ni kommer till Andalusien. Har ni en vecka åker ni direkt till kusten och hinner med både byn och stranden på samma dag. Går flyget hem tidigt från Málaga? Under varje resplan ser ni hur ni kan lägga sista natten där."
  ),
  days: l(
    "days",
    "Tage",
    "días",
    "dagen",
    "dagar"
  ),
  day: l(
    "Day",
    "Tag",
    "Día",
    "Dag",
    "Dag"
  ),
  nights: l(
    "Nights",
    "Nächte",
    "Noches",
    "Nachten",
    "Nätter"
  ),
  sleep: l(
    "Overnight stop",
    "Übernachtungsort",
    "Dónde dormir",
    "Overnachten in",
    "Övernattning"
  ),
  coast: l(
    "Frigiliana or Nerja",
    "Frigiliana oder Nerja",
    "Frigiliana o Nerja",
    "Frigiliana of Nerja",
    "Frigiliana eller Nerja"
  ),
  sev: l(
    "Seville",
    "Sevilla",
    "Sevilla",
    "Sevilla",
    "Sevilla"
  ),
  lateTitle: l(
    "Late arrival in Málaga",
    "Späte Ankunft in Málaga",
    "Llegada tarde a Málaga",
    "Laat in Málaga",
    "Sen ankomst till Málaga"
  ),
  earlyTitle: l(
    "Early flight from Málaga",
    "Früher Rückflug ab Málaga",
    "Vuelo temprano desde Málaga",
    "Vroege terugvlucht uit Málaga",
    "Tidigt flyg från Málaga"
  ),
  earlyShort: l(
    "Keep one night in Seville. After the Alcázar, skip Santa Cruz and take the train to Málaga for your last night. Leave from Málaga in the morning. This also works if you landed late.",
    "Eine Nacht bleibt in Sevilla. Lasst Santa Cruz aus und fahrt nach dem Alcázar mit dem Zug zur letzten Nacht nach Málaga. Morgens fliegt ihr von dort zurück. Das passt auch bei später Ankunft am ersten Tag.",
    "Os queda una noche en Sevilla. En vez de pasear por Santa Cruz, tomad el tren después del Alcázar y pasad la última noche en Málaga. Al día siguiente salís de allí. Podéis combinar este cambio con la llegada tardía.",
    "Er blijft één nacht in Sevilla over. Sla Santa Cruz over en neem na het Alcázar de trein naar Málaga voor de laatste nacht. Vlieg de volgende ochtend vanuit Málaga terug. Dit kan ook als jullie laat aankomen.",
    "Ni får en natt i Sevilla. Hoppa över Santa Cruz och ta tåget efter Alcázar för en sista natt i Málaga. Flyg hem därifrån nästa morgon. Det fungerar även om ni kom fram sent första dagen."
  ),
  earlyLong: l(
    "Keep two nights in Seville. Trade the afternoon walk for the train to Málaga. Stay there overnight and fly out the next morning.",
    "Zwei Nächte bleiben in Sevilla. Statt des Spaziergangs am Nachmittag nehmt ihr den Zug nach Málaga. Dort schlaft ihr und fliegt am nächsten Morgen zurück.",
    "Os quedan dos noches en Sevilla. Cambiad el paseo de la tarde por el tren a Málaga. Dormid allí y volad a la mañana siguiente.",
    "Jullie houden twee nachten in Sevilla. Neem in plaats van de middagwandeling de trein naar Málaga. Slaap daar en vlieg de volgende ochtend terug.",
    "Ni får två nätter i Sevilla. Byt eftermiddagspromenaden mot tåget till Málaga. Sov där och flyg hem nästa morgon."
  ),
  trade: l(
    "Is the coastal detour worth it?",
    "Lohnt sich der Weg über die Küste?",
    "¿Merece la pena pasar por la costa?",
    "Is de omweg langs de kust de moeite waard?",
    "Är omvägen längs kusten värd tiden?"
  ),
  direct: l(
    "Straight to Granada · The train leaves more time for the cities. We’d do this if Córdoba matters more than a day by the sea.",
    "Direkt nach Granada · Mit der Bahn bleibt mehr Zeit für die Städte. So würden wir fahren, wenn euch Córdoba wichtiger ist als ein Tag am Meer.",
    "Directos a Granada · El tren deja más tiempo para las ciudades. Es lo que haríamos si os apetece más conocer Córdoba que pasar un día en la playa.",
    "Rechtstreeks naar Granada · Met de trein houden jullie meer tijd over voor de steden. Zo zouden we reizen als Córdoba zwaarder weegt dan een dag aan zee.",
    "Direkt till Granada · Tåget ger mer tid i städerna. Så skulle vi resa om Córdoba lockar mer än en dag vid havet."
  ),
  visit: l(
    "Day stop · With bags in tow and a departure to catch, we’d pick one place for lunch and a walk.",
    "Zwischenstopp · Mit Gepäck und festem Anschluss würden wir uns für einen Ort zum Mittagessen und Bummeln entscheiden.",
    "De paso · Con las maletas y una hora de salida fija, elegiríamos un solo sitio para comer y pasear.",
    "Tussenstop · Met bagage en een vaste vertrektijd zouden we op één plek lunchen en rondwandelen.",
    "Ett kort stopp · Med väskor och en avgång att passa skulle vi välja en plats för lunch och en promenad."
  ),
  two: l(
    "Two nights · One full day. Have lunch in Frigiliana, then head down to Nerja for the afternoon.",
    "Zwei Nächte · Ein voller Tag. Mittagessen in Frigiliana, danach hinunter ans Meer nach Nerja.",
    "Dos noches · Un día entero para comer en Frigiliana y bajar por la tarde a Nerja.",
    "Twee nachten · Eén volle dag. Lunch in Frigiliana en ga ’s middags naar zee in Nerja.",
    "Två nätter · En hel dag med lunch i Frigiliana och en eftermiddag i Nerja."
  ),
  three: l(
    "Three nights · Unpack once. An extra morning by the sea means one less night for another stop.",
    "Drei Nächte · Ihr packt einmal aus. Für den zusätzlichen Morgen am Meer entfällt eine Nacht an einem anderen Ort.",
    "Tres noches · Deshacéis las maletas una vez. Ganáis una mañana junto al mar a cambio de una noche en otra ciudad.",
    "Drie nachten · Eén keer uitpakken. Een extra ochtend aan zee kost jullie een nacht op een andere plek.",
    "Tre nätter · Packa upp en gång. En extra morgon vid havet betyder en natt mindre någon annanstans."
  ),
  oldWalk: l(
    "Where the old town climbs above Calle Real",
    "Wo es von der Calle Real hinauf in die Altstadt geht",
    "Por dónde subir desde la calle Real al Barribarto",
    "Vanaf de Calle Real omhoog door de oude kern",
    "Vägen från Calle Real upp i gamla stan"
  ),
  sand: l(
    "Steps or promenade? Beach access in Nerja",
    "Treppe oder Promenade? Die Strandzugänge in Nerja",
    "¿Escaleras o paseo? Accesos a las playas de Nerja",
    "Trap of boulevard? Zo komen jullie op het strand in Nerja",
    "Trappa eller strandpromenad? Vägen ner till stränderna i Nerja"
  ),
  light: l(
    "On the way up · Frigiliana",
    "Auf dem Weg nach oben · Frigiliana",
    "De subida · Frigiliana",
    "Op weg naar boven · Frigiliana",
    "På väg upp · Frigiliana"
  ),
  night: l(
    "The same steps after dinner",
    "Dieselbe Treppe nach dem Abendessen",
    "La misma escalera después de cenar",
    "Dezelfde trappen na het eten",
    "Samma trappa efter middagen"
  ),
  coastalWeather: l(
    "When is it warm enough for a beach day in Nerja?",
    "Wann ist es in Nerja warm genug für einen Strandtag?",
    "¿Cuándo apetece pasar el día en la playa en Nerja?",
    "Wanneer is het in Nerja warm genoeg voor een stranddag?",
    "När är det tillräckligt varmt för en stranddag i Nerja?"
  ),
  late: l(
    "Spend the first night in Málaga and the second in Frigiliana or Nerja. The transfer cuts into your day. We’d choose a village lunch or a long swim. Continue to Granada as planned.",
    "Verbringt die erste Nacht in Málaga, die zweite in Frigiliana oder Nerja. Die Fahrt von Málaga verkürzt euren Tag an der Küste. Entscheidet vorab, ob ihr lieber lange im Dorf essen oder ausgiebig baden möchtet. Danach geht es wie geplant nach Granada.",
    "Dormid la primera noche en Málaga y la segunda en Frigiliana o Nerja. El traslado os deja menos tiempo. Nosotros elegiríamos entre comer con calma en el pueblo o pasar la tarde en la playa. Seguid a Granada como estaba previsto.",
    "Slaap eerst in Málaga en de tweede nacht in Frigiliana of Nerja. Door de rit blijft er minder tijd over. Wij zouden kiezen voor een lange lunch in het dorp of een middag aan zee. Daarna blijft de reis naar Granada hetzelfde.",
    "Sov först i Málaga och andra natten i Frigiliana eller Nerja. Resan tar en del av dagen. Vi skulle välja mellan en lång lunch i byn och en eftermiddag vid havet. Fortsätt till Granada som planerat."
  ),
  cta: l(
    "For the nights between Málaga and Granada, would you rather wake up in the village or by the sea?",
    "Wollt ihr nach dem Abendessen durch die Gassen nach Hause laufen oder noch einmal ans Meer? So unterscheiden sich die Wege in Frigiliana und Nerja.",
    "¿Os apetece volver a casa por la calle Real después de cenar o dar un último paseo junto al mar? Así se vive una noche en Frigiliana y en Nerja.",
    "Lopen jullie na het eten liever door de straatjes van Frigiliana of langs zee in Nerja? De wandeling naar huis kan de doorslag geven.",
    "Vill ni följa gränderna hem efter middagen i Frigiliana eller ta en sista promenad längs havet i Nerja?"
  ),
  rail: l(
    "Traveling entirely by train? With a week, we’d spend two nights each in Málaga, Granada and Seville and save the coast for another trip. The Alhambra still falls on day 4.",
    "Eine Woche nur mit der Bahn? Mit je zwei Nächten in Málaga, Granada und Sevilla habt ihr in jeder Stadt einen vollen Tag. Die Küste hebt ihr euch fürs nächste Mal auf. Die Alhambra bleibt an Tag 4.",
    "¿Una semana solo en tren? Con dos noches en Málaga, dos en Granada y dos en Sevilla tenéis un día entero en cada ciudad. La costa queda para otro viaje y la Alhambra sigue el día 4.",
    "Een week met de trein? Met twee nachten in Málaga, Granada en Sevilla hebben jullie in elke stad een volle dag. Bewaar de kust voor een volgende reis. Het Alhambra staat nog steeds op dag 4.",
    "En vecka med enbart tåg? Två nätter i vardera staden Málaga, Granada och Sevilla ger en hel dag i varje stad. Spara kusten till nästa resa. Alhambra ligger kvar på dag 4."
  ),
  map: l(
    "From Málaga to Seville",
    "Von Málaga nach Sevilla",
    "De Málaga a Sevilla",
    "Van Málaga naar Sevilla",
    "Från Málaga till Sevilla"
  ),
  legend: l(
    "Follow the coast to Nerja and Frigiliana, then head inland to Granada and west to Seville. The dotted line adds Córdoba on the 14-day trip. Map not to scale.",
    "An der Küste bis Nerja und Frigiliana, dann ins Landesinnere nach Granada und westwärts nach Sevilla. Die gestrichelte Strecke führt bei 14 Tagen über Córdoba. Schematische Karte.",
    "Seguid la costa hasta Nerja y Frigiliana. Desde allí, hacia Granada y luego al oeste hasta Sevilla. El tramo de puntos pasa por Córdoba en la ruta de 14 días. Mapa esquemático.",
    "Langs de kust naar Nerja en Frigiliana, landinwaarts naar Granada en dan westwaarts naar Sevilla. De stippellijn loopt bij 14 dagen via Córdoba. Schematische kaart.",
    "Följ kusten till Nerja och Frigiliana, sedan vägen inåt landet till Granada och västerut till Sevilla. Den prickade linjen visar vägen via Córdoba på 14 dagar. Schematisk karta."
  ),
  region: l(
    "Andalusia",
    "Andalusien",
    "Andalucía",
    "Andalusië",
    "Andalusien"
  ),
  sea: l(
    "Mediterranean Sea",
    "Mittelmeer",
    "Mediterráneo",
    "Middellandse Zee",
    "Medelhavet"
  ),
  flight: l(
    "Getting to Málaga",
    "Anreise aus Deutschland",
    "Cómo llegar desde España",
    "Vanuit Nederland",
    "Från Sverige"
  ),
  flyhead: l(
    "Flying from the UK or further afield?",
    "Von wo fliegt ihr direkt nach Málaga?",
    "¿Os conviene llegar a Málaga en tren o en avión?",
    "Vanaf welke luchthavens vliegen jullie rechtstreeks naar Málaga?",
    "Varifrån i Sverige går det direktflyg till Málaga?"
  ),
  flytext: l(
    "From the UK, compare a return flight to Málaga with flying into Málaga and home from Seville. London Gatwick is one option for both legs. If the dates work, you keep your last evening in Triana.",
    "Nach Málaga (AGP) kommt ihr zum Beispiel ab Frankfurt (FRA), München (MUC), Berlin (BER), Düsseldorf (DUS), Hamburg (HAM) oder Memmingen (FMM) ohne Umstieg. Wenn ihr die erste Nacht in Málaga bleibt, würden wir den Mietwagen erst am nächsten Morgen für die Fahrt an die Küste abholen.",
    "Si salís de Madrid, el tren de alta velocidad os lleva de Atocha a Málaga María Zambrano. Desde Barcelona (BCN), Bilbao (BIO), Palma de Mallorca (PMI) o Santiago de Compostela (SCQ) tenéis vuelos directos a Málaga (AGP). Si llegáis en vuestro coche, podéis seguir la misma ruta desde allí.",
    "Vanaf Amsterdam Schiphol (AMS), Eindhoven (EIN) en Rotterdam The Hague Airport (RTM) vliegen jullie rechtstreeks naar Málaga (AGP). Na de eerste nacht in de stad zouden we de huurauto ophalen voor de rit naar Frigiliana of Nerja.",
    "Ni kan flyga direkt till Málaga (AGP) från Stockholm Arlanda (ARN), Stockholm Skavsta (NYO) och Göteborg Landvetter (GOT). Om ni söker flyg från Stockholm är det värt att titta på flygplatskoden. Det är två olika flygplatser."
  ),
  home: l(
    "Flying into Madrid? Allow time to get from the airport to Atocha for the high-speed train to Málaga. If you land late, we’d spend the night in Madrid before day one.",
    "Für den Rückflug ab Sevilla (SVQ) kommen je nach Flugtag etwa München, Berlin und Hamburg infrage. So spart ihr euch den Rückweg nach Málaga.",
    "Si venís en tren desde Madrid, podéis alquilar un coche junto a María Zambrano para recorrer la costa, devolverlo en Granada y volver desde Sevilla Santa Justa a Madrid.",
    "Ook Sevilla (SVQ) heeft verbindingen met deze drie luchthavens. Als de vluchtdagen aansluiten, houden jullie de laatste middag in Sevilla vrij. Vliegen jullie vroeg terug vanaf Málaga, dan is het prettig om daar de laatste nacht te slapen.",
    "På en tiodagarsresa med tidigt flyg hem från Málaga skulle vi ta tåget dit kvällen före. Då kan ni ändå behålla alla tre nätterna i Frigiliana eller Nerja."
  ),
  via: l(
    "From the United States",
    "Wie lange braucht ihr den Mietwagen?",
    "Si venís en vuestro coche",
    "Heen en terug via verschillende luchthavens",
    "Vilken flygplats passar er bäst?"
  ),
  inbound: l(
    "Count the overnight flight separately. United plans seasonal nonstop flights from Newark (EWR) to Málaga (AGP) for summer 2027. For other dates, consider flying via Madrid. Allow for a connection on the way home from Seville.",
    "Bei der Mietwagensuche lohnt sich der Vergleich zwischen der Rückgabe in Granada und einem Wagen für die ganze Reise. Nach Granada geht es auf unserer Route mit der Bahn weiter.",
    "Podéis continuar en coche después de Granada y volver a casa desde Sevilla. Si preferís hacer las últimas etapas en tren, contad con el viaje de vuelta al aparcamiento donde hayáis dejado el coche.",
    "Vliegen jullie bijvoorbeeld heen vanaf Eindhoven en terug naar Schiphol? Als jullie de trein naar de luchthaven nemen, hoeft er aan het eind van de reis geen auto opgehaald te worden in Eindhoven.",
    "Om ni bor i Stockholm kan restiden till Arlanda och Skavsta skilja sig rejält. Räkna från ytterdörren när ni jämför avgångarna. Ett tidigare flyg kan ge er en hel kväll i Málaga."
  ),
  season: l(
    "When is the best time to visit southern Spain?",
    "Wann ist die beste Reisezeit für Andalusien?",
    "¿En qué época os conviene viajar?",
    "Wat is de beste reistijd voor Andalusië?",
    "När är det bäst att resa till Andalusien?"
  ),
  weather: l(
    "We’d choose April or October for long walks in Seville. Average daytime highs there are about 23°C (74°F) in April, 36°C (97°F) in July and 26°C (79°F) in October. In July, save the village walk for the morning and the beach for later.",
    "Für lange Spaziergänge in Sevilla würden wir April oder Oktober wählen. Die mittleren Tageshöchstwerte liegen dort im April bei etwa 23 °C, im Juli bei 36 °C und im Oktober bei 26 °C. Im Juli würden wir vormittags ins Dorf gehen, im Schatten essen und erst später an den Strand fahren.",
    "Para pasear por Sevilla elegiríamos abril u octubre. Las máximas medias rondan los 23 °C en abril, los 36 °C en julio y los 26 °C en octubre. En julio, mejor recorrer el pueblo por la mañana, comer a la sombra y dejar la playa para la tarde.",
    "Voor lange wandelingen in Sevilla zouden we in april of oktober gaan. De gemiddelde maximumtemperatuur ligt daar rond 23 °C in april, 36 °C in juli en 26 °C in oktober. In juli zouden we ’s ochtends door het dorp lopen, in de schaduw lunchen en later naar het strand gaan.",
    "För långa promenader i Sevilla skulle vi välja april eller oktober. Dygnets högsta temperatur är i snitt omkring 23 °C i april, 36 °C i juli och 26 °C i oktober. På vintern skulle vi välja Nerja för promenader längs havet och låta vädret avgöra om det blir ett dopp."
  ),
  reserve: l(
    "While your dates are flexible, look for Alhambra tickets for your first full day in Granada. Moving the trip by a day can open up a better time slot.",
    "Solange eure Daten flexibel sind, lohnt der Blick auf die Alhambra-Tickets für den ersten vollen Tag in Granada. Vielleicht passt die Einlasszeit besser, wenn ihr die Reise um einen Tag verschiebt.",
    "Mientras tengáis margen de fechas, mirad las entradas de la Alhambra para el primer día completo en Granada. Mover el viaje un día puede daros más horarios.",
    "Kijk naar kaartjes voor het Alhambra voor de eerste volle dag in Granada zolang jullie reisdata nog flexibel zijn. Een dag opschuiven kan meer keuze geven.",
    "Titta på biljetter till Alhambra för första hela dagen i Granada medan resdatumen är flexibla. En dags förskjutning kan ge er fler tider att välja på."
  ),
  malaga: l(
    "An evening in Málaga on the longer trips",
    "Ein Abend in Málaga bei zehn oder vierzehn Tagen",
    "Una tarde en Málaga en las rutas de diez y catorce días",
    "Een avond in Málaga bij tien of veertien dagen",
    "En kväll i Málaga på de längre resorna"
  ),
  port: l(
    "If you’re spending your first night in Málaga, start on Calle Alcazabilla. From the pavement you can see the stone seats of the Roman theater rise toward the Alcazaba walls.",
    "Wie viel ihr am ersten Abend noch sehen wollt, merkt ihr am besten nach dem Kofferauspacken. In der Calle Alcazabilla könnt ihr schon vom Gehweg aus die steinernen Sitzreihen des römischen Theaters unterhalb der Alcazaba sehen.",
    "Con las maletas ya en el alojamiento, acercaos a la calle Alcazabilla. Desde la acera se ve cómo las gradas del teatro romano suben hacia las murallas de la Alcazaba.",
    "Laat de koffers achter en wandel naar de Calle Alcazabilla. Vanaf de stoep zien jullie de stenen rijen van het Romeinse theater oplopen naar de muren van de Alcazaba.",
    "Lämna väskorna och gå till Calle Alcazabilla. Från trottoaren ser ni hur den romerska teaterns bänkrader i sten stiger mot Alcazabas murar."
  ),
  alcazaba: l(
    "Still wide awake? Walk through the gardens of the Paseo del Parque to the harbor for dinner at Muelle Uno. With a second night here, go inside the Alcazaba in the morning. From the hill you can pick out the stretch of waterfront where you ate.",
    "Noch wach? Durch die Gärten am Paseo del Parque kommt ihr zum Abendessen am Muelle Uno. Bei zwei Nächten bleibt morgens Zeit für die Alcazaba. Von oben erkennt ihr das Stück Hafen wieder, an dem ihr gestern gegessen habt.",
    "Si os apetece seguir, cruzad los jardines del paseo del Parque hasta el Muelle Uno para cenar. Con dos noches aquí podéis entrar por la mañana en la Alcazaba. Desde arriba reconoceréis el tramo del puerto donde cenasteis.",
    "Nog energie? Loop door de tuinen van de Paseo del Parque naar de haven voor het avondeten aan Muelle Uno. Met twee nachten is er de volgende ochtend tijd voor de Alcazaba. Van boven zien jullie waar jullie gisteren hebben gegeten.",
    "Är ni fortfarande pigga? Gå genom trädgårdarna längs Paseo del Parque till Muelle Uno för middag i hamnen. Med två nätter här kan ni besöka Alcazaba på morgonen. Uppifrån ser ni var ni åt kvällen innan."
  ),
  drive: l(
    "A southern Spain road trip along the coast",
    "Auf der Küstenstraße nach Frigiliana",
    "Por la costa hasta Frigiliana",
    "Langs de kust naar Frigiliana",
    "Kustvägen till Frigiliana"
  ),
  car: l(
    "We’d rent a car just from Málaga to Granada. From Málaga Airport, allow about an hour to reach Frigiliana via the A-7. The village is about 6 km (4 miles) inland from Nerja. A one-way rental can cost extra, and you’ll walk uphill with your bags.",
    "Wir würden nur für Málaga bis Granada ein Auto mieten. Vom Flughafen fahrt ihr auf der A-7 rund eine Stunde. Bei Nerja geht es etwa sechs Kilometer bergauf ins Dorf. Bei Rückgabe in Granada kann eine Einweggebühr anfallen. Mit Gepäck geht es zu Fuß bergauf.",
    "Si alquiláis coche, lo aprovecharéis sobre todo entre Málaga y Granada. Desde el aeropuerto se tarda alrededor de una hora por la A-7. En Nerja os quedan unos seis kilómetros de subida. Devolverlo en Granada puede tener un suplemento. Con las maletas toca subir a pie.",
    "Een huurauto is vooral handig tussen Málaga en Granada. Reken vanaf het vliegveld op ongeveer een uur via de A-7. Bij Nerja is het nog zo’n zes kilometer omhoog. Inleveren in Granada kan extra kosten. Met de koffers lopen jullie bergop.",
    "Hyrbil är särskilt praktiskt mellan Málaga och Granada. Räkna med ungefär en timme från flygplatsen via A-7. Vid Nerja återstår cirka sex kilometer uppför. Att lämna bilen i Granada kan kosta extra. Med väskorna får ni gå sista biten uppför."
  ),
  parking: l(
    "Parking below the old town",
    "Parken unterhalb der Altstadt",
    "Dónde aparcar al pie del casco antiguo",
    "Parkeren onder aan het oude dorp",
    "Parkering nedanför gamla stan"
  ),
  bus: l(
    "Without a car",
    "Ohne Mietwagen",
    "Sin coche",
    "Zonder huurauto",
    "Utan hyrbil"
  ),
  transfer: l(
    "Look for an ALSA bus from Málaga Airport to Nerja. Another option is the C1 train to María Zambrano and a bus from the station next door. Continue by taxi or village bus. Sundays and holidays have fewer departures.",
    "ALSA fährt vom Flughafen Málaga nach Nerja. Alternativ nehmt ihr die C1 bis María Zambrano und den Bus am benachbarten Busbahnhof. Weiter geht es mit Taxi oder Dorfbus. Sonn- und feiertags fährt der Dorfbus seltener.",
    "ALSA enlaza el aeropuerto de Málaga con Nerja. También podéis ir en la C1 hasta María Zambrano y tomar el autobús en la estación contigua. Para subir al pueblo hay taxi y autobús, con menos salidas los domingos y festivos.",
    "ALSA rijdt van de luchthaven van Málaga naar Nerja. Een andere optie is de C1 naar María Zambrano en de bus vanaf het station ernaast. Verder gaat het per taxi of dorpsbus. Op zon- en feestdagen rijdt die minder vaak.",
    "ALSA kör från Málagas flygplats till Nerja. Ni kan också ta C1 till María Zambrano och bussen från busstationen intill. Fortsätt med taxi eller bybuss. På söndagar och helgdagar går färre bussar."
  ),
  connection: l(
    "From Nerja up to the village",
    "Von Nerja hinauf ins Dorf",
    "Cómo subir desde Nerja",
    "Van Nerja naar het dorp",
    "Från Nerja upp till byn"
  ),
  village: l(
    "A second morning in Frigiliana",
    "Ein zweiter Morgen in Frigiliana",
    "Otra mañana en Frigiliana",
    "Een tweede ochtend in Frigiliana",
    "En andra morgon i Frigiliana"
  ),
  door: l(
    "The first morning, you stop to photograph the blue door. By the second, it’s how you find your way back from breakfast.",
    "Am ersten Morgen fotografiert ihr die blaue Tür. Am zweiten erkennt ihr an ihr den Heimweg vom Frühstück.",
    "La primera mañana os paráis a fotografiar la puerta azul. A la segunda ya os sirve de referencia para volver del desayuno.",
    "De eerste ochtend maken jullie een foto van de blauwe deur. De tweede ochtend wijst diezelfde deur na het ontbijt de weg naar huis.",
    "Första morgonen stannar ni för att fotografera den blå dörren. Nästa morgon visar den vägen hem från frukosten."
  ),
  coffee: l(
    "Order two cafés con leche and a tostada con tomate. Add olive oil and a pinch of salt to the grated tomato. From your table, try to work out which lane you came down last night.",
    "Zwei cafés con leche und eine tostada con tomate. Zum geriebenen Tomatenfleisch auf dem gerösteten Brot passen Olivenöl und eine Prise Salz. Durch welche der beiden Gassen seid ihr gestern Abend hierhergekommen?",
    "Dos cafés con leche y una tostada con tomate rallado, aceite de oliva y una pizca de sal. Desde la mesa, ¿sabríais decir por cuál de las dos calles bajasteis anoche?",
    "Bestel twee cafés con leche en een tostada con tomate. Doe wat olijfolie en een snufje zout op de geraspte tomaat. Door welk van die twee straatjes zijn jullie gisteravond eigenlijk naar beneden gelopen?",
    "Beställ två café con leche och en tostada con tomate. Ringla olivolja över den rivna tomaten och strö på lite salt. Vilken av de två gränderna gick ni nerför i går kväll?"
  ),
  stairs: l(
    "Follow Calle Real to the steps of El Zacatín. Look up from the bottom. Now climb into the Barribarto, the upper old town, and turn around. The white walls frame a staircase of flowerpots and tiled roofs.",
    "Folgt der Calle Real bis zur Treppe El Zacatín. Schaut erst von unten hinauf und dreht euch oben im Barribarto einmal um. Zwischen den weißen Mauern staffeln sich Blumentöpfe und Ziegeldächer den Hang hinab.",
    "Seguid la calle Real hasta la escalinata de El Zacatín. Mirad hacia arriba antes de subir al Barribarto, la parte alta del casco antiguo. Al daros la vuelta veréis cómo bajan las macetas y los tejados entre las paredes blancas.",
    "Volg de Calle Real tot aan de trappen van El Zacatín. Kijk eerst vanaf beneden omhoog. Loop dan naar het hoger gelegen Barribarto en draai je om. Tussen de witte muren dalen bloempotten en pannendaken in treden af.",
    "Följ Calle Real till trappan El Zacatín. Titta upp innan ni går vidare till Barribarto, den övre delen av gamla stan. Vänd er om där uppe. Mellan vita murar avlöser blomkrukor och tegeltak varandra hela vägen ner."
  ),
  food: l(
    "El Ingenio, the village sugar mill, stands near the entrance to the old town. At lunch, split a plate of berenjenas con miel de caña. The dark cane syrup catches on the edges of the fried eggplant. Eat it while it’s crisp. With three nights here, the beach can wait until tomorrow.",
    "Am Eingang der Altstadt steht die Zuckerrohrmühle El Ingenio. Teilt euch zum Mittagessen eine Portion berenjenas con miel de caña. Der dunkle Zuckerrohrsirup bleibt an den knusprigen Rändern der frittierten Auberginen hängen. Bei drei Nächten hier hat der Strand bis morgen Zeit.",
    "A la entrada del casco antiguo está El Ingenio, la fábrica de miel de caña. A mediodía, pedid unas berenjenas con miel de caña para compartir. La miel se queda en los bordes de la fritura. Comedlas mientras crujen. Con tres noches aquí, la playa puede esperar a mañana.",
    "Bij de ingang van het oude dorp staat de suikerrietmolen El Ingenio. Deel bij de lunch een bord berenjenas con miel de caña. De donkere rietsuikerstroop blijft aan de krokante randjes van de gefrituurde aubergine hangen. Met drie nachten hier kan het strand tot morgen wachten.",
    "Vid ingången till gamla stan ligger sockerrörskvarnen El Ingenio. Dela en tallrik berenjenas con miel de caña till lunch. Den mörka sirapen fastnar längs de frasiga kanterna på den friterade auberginen. Med tre nätter här kan stranden vänta till i morgon."
  ),
  beach: l(
    "Which of Nerja’s beaches fits your day?",
    "Welcher Strand in Nerja passt zu eurem Tag?",
    "¿Qué playa de Nerja os apetece hoy?",
    "Welk strand van Nerja past bij jullie dag?",
    "Vilken strand i Nerja passar i dag?"
  ),
  cove: l(
    "Just an hour? From the Balcón de Europa, look down at Calahonda, a small scoop of beach between cliffs. If there’s room for two towels, take the steps down.",
    "Ihr habt eine Stunde? Vom Balcón de Europa schaut ihr hinunter auf die kleine Bucht von Calahonda. Wenn zwischen den Felsen noch Platz für zwei Handtücher ist, geht die Treppe hinunter.",
    "¿Solo tenéis una hora? Desde el Balcón de Europa se ve la pequeña cala de Calahonda entre las rocas. Si queda hueco para dos toallas, bajad por las escaleras.",
    "Een uurtje over? Kijk vanaf het Balcón de Europa naar Calahonda, het kleine strand tussen de rotsen. Is er nog plek voor twee handdoeken, neem dan de trap naar beneden.",
    "Har ni en timme över? Från Balcón de Europa ser ni den lilla viken Calahonda mellan klipporna. Finns det plats för två handdukar kan ni ta trappan ner."
  ),
  promenade: l(
    "For a long morning we’d walk west through town to Torrecilla Beach. The promenade runs right behind the sand, so one of you can slip off for coffee. If the water feels cold, keep walking toward El Chucho.",
    "Für einen langen Vormittag würden wir nach Westen zur Playa Torrecilla gehen. Direkt hinter dem Strand verläuft die Promenade. Von dort könnt ihr zwischendurch einen Kaffee holen. Ist das Wasser zu kalt, geht es zu Fuß weiter Richtung El Chucho.",
    "Para pasar la mañana entera iríamos hacia el oeste, a la playa de la Torrecilla. El paseo queda justo detrás, así que uno de los dos puede escaparse a por café. Si el agua está fría, seguid andando hacia El Chucho.",
    "Voor een lange ochtend lopen we westwaarts naar Torrecilla. De boulevard ligt direct achter het strand, dus een van jullie kan even koffie halen. Voelt het water koud, wandel dan verder naar El Chucho.",
    "För en hel förmiddag skulle vi gå västerut till Torrecilla. Strandpromenaden ligger precis bakom stranden så en av er kan smita i väg efter kaffe. Är vattnet kallt kan ni fortsätta till fots mot El Chucho."
  ),
  both: l(
    "Seeing both towns in one day? Have lunch in the village before coming down to the sea. If you’re sleeping in Frigiliana, check the last bus up before you sit down for dinner.",
    "Beide Orte an einem Tag? Bleibt zum Mittagessen im Dorf und fahrt dann ans Meer. Wenn ihr in Frigiliana schlaft, lohnt vor dem Abendessen in Nerja ein Blick auf den letzten Bus hinauf.",
    "¿Los dos sitios el mismo día? Quedaos a comer en el pueblo y bajad después al mar. Si dormís en Frigiliana, mirad a qué hora sube el último autobús antes de sentaros a cenar en Nerja.",
    "Beide plaatsen op één dag? Lunch eerst in het dorp en ga daarna naar zee. Slapen jullie in Frigiliana, kijk dan vóór het avondeten in Nerja hoe laat de laatste bus omhooggaat.",
    "Båda orterna samma dag? Ät lunch i byn innan ni åker ner till havet. Sover ni i Frigiliana är det bra att se när sista bussen upp går innan ni sätter er till bords i Nerja."
  ),
  driveOn: l(
    "From Nerja to Granada",
    "Von Nerja nach Granada",
    "De Nerja a Granada",
    "Van Nerja naar Granada",
    "Från Nerja till Granada"
  ),
  uphill: l(
    "The ALSA bus leaves from Avenida de Pescia in Nerja. Select Granada’s main bus station as your destination. By car, allow around an hour and a half from Frigiliana, plus time to return the car. We’d leave the Alhambra for tomorrow.",
    "Der ALSA-Bus fährt an der Avenida de Pescia in Nerja ab. Als Ziel wählt ihr den zentralen Busbahnhof in Granada. Mit dem Auto ab Frigiliana plant rund anderthalb Stunden plus Rückgabe ein. Die Alhambra würden wir für morgen aufheben.",
    "El ALSA sale de la avenida de Pescia en Nerja. Elegid como destino la estación de autobuses de Granada. En coche desde Frigiliana calculad alrededor de hora y media más la devolución. Dejaríamos la Alhambra para mañana.",
    "De ALSA-bus vertrekt vanaf de Avenida de Pescia in Nerja. Kies het centrale busstation van Granada als bestemming. Reken met de auto vanaf Frigiliana op ongeveer anderhalf uur plus de tijd om de auto in te leveren. Bewaar het Alhambra voor morgen.",
    "ALSA-bussen går från Avenida de Pescia i Nerja. Välj Granadas centrala busstation som resmål. Med bil från Frigiliana tar det ungefär en och en halv timme plus tid att lämna tillbaka bilen. Vi skulle spara Alhambra till nästa dag."
  ),
  granada: l(
    "Granada on both sides of the Darro",
    "Granada auf beiden Seiten des Darro",
    "Granada a ambos lados del Darro",
    "Granada aan beide kanten van de Darro",
    "Granada på båda sidor om Darro"
  ),
  darro: l(
    "From Plaza Nueva follow the Carrera del Darro with the river on your right. The Alhambra comes in and out of sight above the trees. Stop for a drink where the lane opens onto the Paseo de los Tristes. Tomorrow you’ll be up on that hill.",
    "Folgt ab der Plaza Nueva der Carrera del Darro am Fluss entlang. Über den Bäumen taucht immer wieder die Alhambra auf. Wo sich die Gasse zum Paseo de los Tristes öffnet, ist Platz für eine Pause. Morgen steht ihr oben auf diesem Hügel.",
    "Desde Plaza Nueva, seguid la Carrera del Darro con el río a la derecha. Entre los árboles aparece y desaparece la Alhambra. Donde la calle se abre al paseo de los Tristes, paraos a tomar algo. Mañana estaréis en esa colina.",
    "Volg vanaf Plaza Nueva de Carrera del Darro, met de rivier rechts. Tussen de bomen duikt het Alhambra telkens op. Waar de straat uitkomt op de Paseo de los Tristes is het tijd voor een drankje. Morgen staan jullie op die heuvel.",
    "Följ Carrera del Darro från Plaza Nueva med floden på höger sida. Ovanför träden skymtar Alhambra då och då. Ta något att dricka där gatan öppnar sig mot Paseo de los Tristes. I morgon står ni på höjden där uppe."
  ),
  mirador: l(
    "With a third night, save the extra day for the Albaicín. Climb to the Mirador de San Nicolás and trace the palace walls across the valley.",
    "Bei drei Nächten bleibt ein Tag fürs Albaicín. Vom Mirador de San Nicolás könnt ihr die Palastmauern auf der anderen Talseite mit den Augen nachzeichnen.",
    "Con una tercera noche podéis dedicar un día al Albaicín. Subid al mirador de San Nicolás y seguid con la vista las murallas al otro lado del valle.",
    "Met een derde nacht blijft er een dag over voor het Albaicín. Vanaf de Mirador de San Nicolás volgen jullie de paleismuren aan de overkant van het dal.",
    "Med en tredje natt får ni en dag i Albaicín. Gå upp till Mirador de San Nicolás och följ palatsmurarna med blicken på andra sidan dalen."
  ),
  ticket: l(
    "Your time at the Nasrid Palaces",
    "Eure Einlasszeit für die Nasridenpaläste",
    "La hora de los Palacios Nazaríes",
    "Jullie tijdslot voor de Nasridenpaleizen",
    "Er tid vid Nasridpalatsen"
  ),
  slot: l(
    "The time on an Alhambra General ticket is for entry to the Nasrid Palaces. Allow time to walk there from the main entrance. Bring the original ID each of you used for your ticket. With a morning slot, visit the Generalife gardens afterward. With an afternoon slot, start there.",
    "Die Uhrzeit auf dem Ticket Alhambra General gilt für den Einlass in die Nasridenpaläste. Plant den Fußweg vom Haupteingang dorthin ein. Nehmt beide das beim Kauf angegebene Ausweisdokument im Original mit. Liegt euer Termin vormittags, besucht die Generalife-Gärten danach. Bei einem Nachmittagstermin fangt dort an.",
    "La hora de la entrada Alhambra General corresponde al acceso a los Palacios Nazaríes. Contad con el paseo desde la entrada principal. Llevad cada uno el documento original con el que reservasteis. Si entráis por la mañana, dejad los jardines del Generalife para después. Si entráis por la tarde, empezad por ellos.",
    "Het tijdstip op het ticket Alhambra General geldt voor de ingang van de Nasridenpaleizen. Reken op de wandeling vanaf de hoofdingang. Neem allebei het originele identiteitsbewijs mee waarmee jullie geboekt hebben. Bij een ochtendtijd zijn de tuinen van het Generalife daarna aan de beurt. Bij een middagtijd beginnen jullie daar.",
    "Tiden på biljetten Alhambra General gäller inträdet till Nasridpalatsen. Räkna med promenaden från huvudentrén. Ta båda med den id-handling i original som ni använde vid köpet. Har ni en morgontid kan ni besöka Generalifes trädgårdar efteråt. Med en eftermiddagstid börjar ni där."
  ),
  cordoba: l(
    "Two weeks? Two evenings in Córdoba",
    "Bei zwei Wochen bleibt Zeit für Córdoba",
    "Dos tardes en Córdoba en la ruta de dos semanas",
    "Twee avonden in Córdoba tijdens de reis van twee weken",
    "Två kvällar i Córdoba på tvåveckorsresan"
  ),
  bridge: l(
    "On your first evening in Córdoba, cross the Roman Bridge toward the Calahorra Tower and turn around. The stone arches lead your eye back across the Guadalquivir to the bell tower of the Mosque-Cathedral.",
    "Geht am ersten Abend in Córdoba über die Römerbrücke zum Torre de la Calahorra und dreht euch um. Über die Steinbögen wandert der Blick zurück zum Glockenturm der Mezquita-Catedral am anderen Ufer des Guadalquivir.",
    "La primera tarde en Córdoba, cruzad el puente romano hacia la torre de la Calahorra. Al volveros, los arcos de piedra os llevan la mirada al campanario de la Mezquita-Catedral al otro lado del Guadalquivir.",
    "Steek op jullie eerste avond in Córdoba de Romeinse brug over naar de Calahorra-toren en kijk om. De stenen bogen leiden jullie blik over de Guadalquivir naar de klokkentoren van de Mezquita.",
    "Gå över den romerska bron mot Calahorratornet första kvällen i Córdoba och vänd er om. Stenvalven leder blicken över Guadalquivir till moskékatedralens klocktorn."
  ),
  arches: l(
    "In the morning, stand among the red and white arches and take a few steps sideways. The columns line up, then slip apart. Let visiting hours decide when you have lunch. After a walk through the old Jewish quarter, there’s another evening by the river before the train to Seville.",
    "Stellt euch am Morgen unter die rot-weißen Bögen und geht ein paar Schritte zur Seite. Die Säulen rücken in eine Reihe und wieder auseinander. Richtet das Mittagessen nach den Besuchszeiten. Nach einem Gang durch das alte jüdische Viertel bleibt vor der Zugfahrt nach Sevilla noch ein Abend am Fluss.",
    "Por la mañana, entre los arcos rojos y blancos, dad unos pasos de lado. Las columnas se alinean y vuelven a separarse. Dejad la comida abierta según el horario de visita. Después de recorrer la Judería os queda otra tarde junto al río antes del tren a Sevilla.",
    "Zet ’s morgens onder de rood-witte bogen een paar stappen opzij. De zuilen schuiven achter elkaar en weer uiteen. Stem de lunch af op de openingstijden. Na een wandeling door de Joodse wijk is er nog een avond aan de rivier voordat de trein naar Sevilla vertrekt.",
    "Ta några steg åt sidan bland de rödvita valven nästa morgon. Pelarna hamnar på rad och glider isär igen. Låt öppettiderna styra lunchen. Efter en promenad i de gamla judiska kvarteren har ni en kväll till vid floden innan tåget går till Sevilla."
  ),
  seville: l(
    "Seville beneath the Giralda",
    "Sevilla zu Füßen der Giralda",
    "Sevilla a los pies de la Giralda",
    "Sevilla aan de voet van de Giralda",
    "Sevilla nedanför Giralda"
  ),
  triana: l(
    "On the shorter trips, take the train straight from Granada to Seville. Once you’ve dropped your bags, cross the Triana Bridge and turn onto Calle Betis. Look across the water for the square tower rising above the rooftops.",
    "Bei sieben oder zehn Tagen fahrt ihr direkt mit dem Zug von Granada nach Sevilla. Stellt die Koffer ab, überquert die Puente de Triana und biegt in die Calle Betis ein. Am anderen Ufer ragt der viereckige Turm über die Dächer.",
    "En las rutas de siete y diez días vais en tren de Granada a Sevilla sin parar en Córdoba a dormir. Dejad las maletas, cruzad el puente de Triana y girad hacia la calle Betis. En la otra orilla asoma la torre cuadrada sobre los tejados.",
    "Bij zeven of tien dagen reizen jullie met de trein van Granada meteen door naar Sevilla. Laat de koffers achter, steek de brug naar Triana over en sla de Calle Betis in. Aan de overkant steekt de vierkante toren boven de daken uit.",
    "På de kortare resorna tar ni tåget från Granada direkt till Sevilla. Lämna väskorna, gå över Trianabron och sväng in på Calle Betis. På andra sidan vattnet reser sig det fyrkantiga tornet över taken."
  ),
  giralda: l(
    "Spend the next morning at the Royal Alcázar. Walk to the cathedral and look up. The former minaret carries a Renaissance bell tower and a bronze figure that turns in the wind. After lunch in Santa Cruz, a third night leaves time to return to Triana for the old kilns at the ceramics center.",
    "Am nächsten Morgen geht es in den Real Alcázar. Schaut danach an der Kathedrale nach oben. Auf dem einstigen Minarett sitzt ein Glockenturm aus der Renaissance. Die Bronzefigur an seiner Spitze dreht sich im Wind. Nach dem Mittagessen in Santa Cruz bleibt bei drei Nächten Zeit für die alten Brennöfen im Keramikzentrum in Triana.",
    "Pasad la mañana siguiente en el Real Alcázar. Junto a la catedral, levantad la vista. Sobre el antiguo alminar se alza el campanario renacentista y, arriba del todo, el Giraldillo gira con el viento. Con tres noches, después de comer en Santa Cruz podéis volver a Triana para ver los hornos del Centro Cerámica.",
    "Breng de volgende ochtend door in het Real Alcázar. Kijk bij de kathedraal omhoog. Op de voormalige minaret staat een klokkentoren uit de renaissance. Bovenop draait een bronzen beeld mee met de wind. Met drie nachten hebben jullie na de lunch in Santa Cruz tijd voor de oude ovens van het keramiekcentrum in Triana.",
    "Ägna nästa förmiddag åt Real Alcázar. Titta upp vid katedralen. Den gamla minareten bär upp ett klocktorn från renässansen med en bronsfigur som vrider sig i vinden. Med tre nätter hinner ni efter lunch i Santa Cruz se de gamla ugnarna på keramikcentret i Triana."
  ),
  returnTitle: l(
    "The last night before you go home",
    "Die letzte Nacht vor dem Rückflug",
    "La última noche antes de volver",
    "De laatste nacht voor de terugvlucht",
    "Sista natten före hemresan"
  ),
  back: l(
    "For a flight from Seville, take the EA bus. For an early flight from Málaga or Madrid, we’d take the train from Sevilla Santa Justa the day before and sleep in the city we’re flying from.",
    "Ab Sevilla bringt euch der EA-Bus zum Flughafen. Fliegt ihr früh ab Málaga, nehmt am Vortag den Zug von Sevilla Santa Justa nach Málaga María Zambrano.",
    "El EA os lleva al aeropuerto de Sevilla. Si volvéis a Madrid, el tren sale de Santa Justa. Para un vuelo temprano desde Málaga, viajad la víspera a Málaga María Zambrano.",
    "Vanuit Sevilla brengt de EA-bus jullie naar de luchthaven. Vliegen jullie vroeg uit Málaga, neem dan de dag ervoor de trein van Sevilla Santa Justa naar Málaga María Zambrano.",
    "EA-bussen går till flygplatsen i Sevilla. Flyger ni tidigt från Málaga tar ni tåget från Sevilla Santa Justa till Málaga María Zambrano dagen före."
  ),
  last: l(
    "In Málaga, the C1 train runs from María Zambrano to the airport. Allow time between the first train of the day and check-in for your flight.",
    "In Málaga fährt die C1 ab María Zambrano zum Flughafen. Bei einem sehr frühen Flug ist die erste Abfahrt der C1 entscheidend.",
    "En Málaga, la C1 sale de María Zambrano hacia el aeropuerto. Para los vuelos de primera hora conviene mirar a qué hora pasa el primer tren.",
    "In Málaga rijdt de C1 van María Zambrano naar de luchthaven. Bij een vroege vlucht is de eerste vertrektijd van de C1 belangrijk.",
    "I Málaga går pendeltåget C1 från María Zambrano till flygplatsen. Vid en tidig avgång spelar det första tågets avgångstid stor roll."
  ),
  source: l(
    "Where the details come from",
    "Unsere Quellen",
    "Fuentes y horarios",
    "Bronnen en dienstregelingen",
    "Källor och tidtabeller"
  ),
  stay: l(
    "Frigiliana or Nerja? Where to stay",
    "Übernachten in Frigiliana oder Nerja?",
    "¿Dónde dormir, en Frigiliana o en Nerja?",
    "Overnachten in Frigiliana of Nerja?",
    "Ska ni bo i Frigiliana eller Nerja?"
  ),
  choice: l(
    "Picture the hour after dinner. Would you walk home along Calle Real as the village cools down, or follow the lights along Nerja’s waterfront? We host in both places. For two or three nights we’d unpack once and visit the other town for the day.",
    "Stellt euch den Heimweg nach dem Abendessen vor. Durch die Calle Real, wenn es im Dorf kühler wird, oder an den Lichtern der Uferpromenade von Nerja entlang? Wir sind in beiden Orten Gastgeber. Für zwei oder drei Nächte würden wir einmal auspacken und den anderen Ort tagsüber besuchen.",
    "Pensad en la vuelta después de cenar. ¿Por la calle Real cuando refresca en el pueblo o junto a las luces del paseo marítimo de Nerja? Somos anfitriones en ambos sitios. Para dos o tres noches dejaríamos las maletas en uno y visitaríamos el otro de día.",
    "Hoe lopen jullie na het eten graag naar huis? Door de Calle Real als het afkoelt in het dorp, of langs de lichtjes op de boulevard van Nerja? We ontvangen gasten op beide plekken. Voor twee of drie nachten zouden we één keer uitpakken en de andere plaats overdag bezoeken.",
    "Tänk på vägen hem efter middagen. Längs Calle Real när byn svalnar eller förbi ljusen på strandpromenaden i Nerja? Vi tar emot gäster på båda orterna. För två eller tre nätter skulle vi packa upp en gång och besöka den andra orten över dagen."
  ),
  compare: l(
    "Compare walks, steps and parking in both towns",
    "Wege, Stufen und Parken im Vergleich",
    "Comparar trayectos a pie, escaleras y aparcamiento",
    "Looproutes, trappen en parkeren vergelijken",
    "Jämför gångvägar, trappor och parkering"
  ),
  maha: l(
    "Casa AMARA is in Frigiliana’s old town, near San Antonio church. At Maha you can have breakfast on your own terrace under the shade sails.",
    "Die Casa AMARA liegt in der Altstadt von Frigiliana nahe der Kirche San Antonio. Bei Maha frühstückt ihr unter den Sonnensegeln eurer eigenen Terrasse.",
    "Casa AMARA está en el casco antiguo de Frigiliana, cerca de la iglesia de San Antonio. En Maha podéis desayunar en vuestra propia terraza, bajo los toldos.",
    "Casa AMARA ligt bij de kerk van San Antonio in de oude dorpskern van Frigiliana. Bij Maha ontbijten jullie onder de schaduwdoeken op jullie eigen terras.",
    "Casa AMARA ligger nära kyrkan San Antonio i Frigilianas gamla stad. På Maha kan ni äta frukost under solseglen på er egen terrass."
  ),
  playa: l(
    "From AMARA Playa in Nerja it’s about 200 metres (650 feet) to Torrecilla Beach. Go for a swim before breakfast and have coffee on the balcony with a side view of the sea.",
    "Von AMARA Playa in Nerja geht ihr rund 200 Meter zum Strand Torrecilla. Nach dem ersten Bad trinkt ihr euren Kaffee auf dem Balkon mit seitlichem Meerblick.",
    "Desde AMARA Playa, en Nerja, hay unos 200 metros hasta la playa de la Torrecilla. Después del primer baño podéis tomar un café en el balcón con vistas laterales al mar.",
    "Van AMARA Playa in Nerja is het ongeveer 200 meter naar het strand van Torrecilla. Na een ochtendduik drinken jullie koffie op het balkon met zijdelings uitzicht op zee.",
    "Från AMARA Playa i Nerja är det ungefär 200 meter till stranden Torrecilla. Efter ett morgondopp kan ni ta kaffet på balkongen med havet snett framför er."
  ),
  openMaha: l(
    "Step onto Maha’s terrace",
    "Auf die Terrasse von Maha",
    "La terraza de Maha",
    "Het terras van Maha",
    "Ut på Mahas terrass"
  ),
  openPlaya: l(
    "Stay at AMARA Playa",
    "Wohnen in AMARA Playa",
    "Conocer AMARA Playa",
    "Binnenkijken bij AMARA Playa",
    "Bo på AMARA Playa"
  ),
  availability: l(
    "Check availability",
    "Verfügbarkeit prüfen",
    "Ver disponibilidad",
    "Beschikbaarheid bekijken",
    "Se lediga datum"
  )
};
