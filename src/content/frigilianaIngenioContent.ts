import type { LocalizedText } from '../types/content';
import type { AmaraAuthoringSeo } from '../types/seo';

const l = (en: string, de: string, es: string, nl: string, sv: string): LocalizedText => ({
  en,
  de,
  es,
  nl,
  sv
});

export const frigilianaIngenioSeo: AmaraAuthoringSeo = {
  version: '2026-09-13-frigiliana-el-ingenio-v2',
  pageType: 'B',
  entityKey: 'amara-brand',
  /* og:image is emitted as an absolute URL, so it must stay inside the published image contract. */
  ogImage:
    '/images/amara-frigiliana-pueblo/JPG_Frigiliana_Pueblo/2000px_72dpi_sRGB/02-frigiliana-pueblo.jpg',
  article: {
    datePublished: '2026-09-11',
    dateModified: '2026-09-13',
    authorName: 'Robert Sebastian Böhmer',
    authorType: 'Person',
    authorRoute: 'about'
  },
  landmark: {
    name: { en: 'El Ingenio', de: 'El Ingenio', es: 'El Ingenio', nl: 'El Ingenio', sv: 'El Ingenio' },
    latitude: 36.790833,
    longitude: -3.895278,
    addressLocality: 'Frigiliana',
    addressRegion: 'Andalusia',
    addressCountry: 'ES',
    // The building is a working factory (seen from outside only); the flag marks
    // the public forecourt/facade on the Plaza del Ingenio as freely accessible.
    isAccessibleForFree: true,
    sameAs: ['https://www.wikidata.org/wiki/Q6058379']
  },
  languages: {
    en: {
      title: 'El Ingenio and Frigiliana’s sugar works',
      description:
        'Cane syrup and centuries of work on Plaza del Ingenio.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    de: {
      title: 'El Ingenio und Frigilianas Zuckerfabrik',
      description:
        'Zuckerrohrsirup und die Geschichte der Fabrik am Plaza del Ingenio.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    es: {
      title: 'El Ingenio y la fábrica de miel de caña de Frigiliana',
      description:
        'La miel de caña y la historia de la fábrica de la plaza del Ingenio.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    nl: {
      title: 'El Ingenio en de suikerfabriek van Frigiliana',
      description:
        'Rietstroop en de geschiedenis van de fabriek aan de Plaza del Ingenio.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    sv: {
      title: 'El Ingenio och Frigilianas sockerbruk',
      description:
        'Sockerrörssirap och fabrikens historia vid Plaza del Ingenio.',
      robots: 'index, follow',
      canonical: 'auto'
    }
  }
};

/**
 * Explore-type spoke (B) under the old-town page, sibling to the ceramic-panels page.
 * Content follows research-001 (2026-09-11): the building is both the 16th-century
 * Manrique de Lara palace and, from 1725, the industrial sugar ingenio — two layers,
 * not a contradiction. Superlatives are only attributed ("said to be the last ingenio
 * of its kind on the peninsula", Diputación de Málaga), never absolute. The ibex are
 * wild cabra montés; sightings are a gift, not a promise. It is a working site.
 */
export const frigilianaIngenioCopy = {
  hero: {
    kicker: l(
      'Old town · El Ingenio',
      'Altstadt · El Ingenio',
      'Casco antiguo · El Ingenio',
      'Oude kern · El Ingenio',
      'Gamla stan · El Ingenio'
    ),
    title: l('El Ingenio', 'El Ingenio', 'El Ingenio', 'El Ingenio', 'El Ingenio'),
    subtitle: l(
      'Frigiliana’s historic cane syrup factory',
      'Frigilianas historische Zuckerfabrik',
      'La histórica fábrica de miel de caña',
      'De historische suikerfabriek',
      'Frigilianas historiska sockerbruk'
    ),
    paragraphs: [
      l(
        'El Ingenio is Frigiliana’s historic sugar works. Early eighteenth-century records document the factory, and the local visitor guide also describes the building as the counts’ house. Nuestra Señora del Carmen makes cane syrup here today. You can see the sgraffito façade from the street.',
        'El Ingenio ist der historische Standort der Zuckerproduktion in Frigiliana. Das Werk ist in Quellen aus dem frühen 18. Jahrhundert belegt. Der örtliche Reiseführer beschreibt das Bauwerk auch als Grafenpalast. Heute stellt Nuestra Señora del Carmen hier Zuckerrohrsirup her. Die Esgrafiado-Fassade seht ihr von der Straße aus.',
        'El Ingenio es el emplazamiento histórico de la producción azucarera de Frigiliana. Los documentos de principios del siglo XVIII dan testimonio de la fábrica, y la guía turística local también describe el edificio como palacio condal. Hoy Nuestra Señora del Carmen elabora aquí miel de caña. Desde la calle podéis ver los esgrafiados de la fachada.',
        'El Ingenio is de historische suikerfabriek van Frigiliana. In archiefstukken uit het begin van de achttiende eeuw wordt de fabriek vermeld. De plaatselijke reisgids beschrijft het gebouw ook als grafelijk paleis. Tegenwoordig maakt Nuestra Señora del Carmen hier rietstroop. Vanaf de straat zien jullie het sgraffito op de gevel.',
        'El Ingenio är Frigilianas historiska sockerbruk. Arkivkällor från början av 1700-talet belägger bruket, och den lokala turistguiden beskriver också byggnaden som grevarnas palats. I dag tillverkar Nuestra Señora del Carmen sockerrörssirap här. Fasaden med sgraffitodekor ser ni från gatan.'
      )
    ]
  },
  visitFacts: {
    heading: l('Visit & location', 'Besuch & Lage', 'Visita y ubicación', 'Bezoek & ligging', 'Besök & läge'),
    items: [
      {
        label: l('Location', 'Standort', 'Ubicación', 'Ligging', 'Läge'),
        value: l(
          'Right on the Plaza del Ingenio, where Calle Hernando El Darra begins.',
          'Direkt an der Plaza del Ingenio, wo die Calle Hernando El Darra beginnt.',
          'Junto a la Plaza del Ingenio, donde empieza la calle Hernando El Darra.',
          'Direct aan de Plaza del Ingenio, waar de Calle Hernando El Darra begint.',
          'Precis vid Plaza del Ingenio, där Calle Hernando El Darra börjar.'
        )
      },
      {
        label: l('Distance', 'Distanz', 'Distancia', 'Afstand', 'Avstånd'),
        value: l(
          'A flat three-minute walk from Casa AMARA, down in the Barribajo.',
          'Ein flacher, dreiminütiger Fußweg von Casa AMARA, unten im Barribajo.',
          'Un paseo llano de tres minutos desde Casa AMARA, abajo en el Barribajo.',
          'Een vlakke wandeling van drie minuten vanaf Casa AMARA, beneden in de Barribajo.',
          'En flack tre minuters promenad från Casa AMARA, nere i Barribajo.'
        )
      },
      {
        label: l('Access', 'Zugang', 'Acceso', 'Toegang', 'Tillgång'),
        value: l(
          'A working factory — seen from the outside only. The plaza in front is public, free and open around the clock.',
          'Aktive Fabrik — nur von außen zu besichtigen. Die Plaza davor ist öffentlich, kostenlos und rund um die Uhr zugänglich.',
          'Fábrica en activo: solo se contempla desde fuera. La plaza de delante es pública, gratuita y abierta a todas horas.',
          'Een werkende fabriek — alleen van buiten te bekijken. Het plein ervoor is openbaar, gratis en dag en nacht toegankelijk.',
          'En fungerande fabrik — ses endast utifrån. Torget framför är offentligt, gratis och öppet dygnet runt.'
        )
      },
      {
        label: l('Best time', 'Beste Zeit', 'Mejor hora', 'Beste tijd', 'Bästa tid'),
        value: l(
          'Morning for the light on the sgraffito facade, or evening for the best chance of ibex on the roof.',
          'Vormittags für das Licht auf der Esgrafiado-Fassade, abends für die beste Chance auf Steinböcke auf dem Dach.',
          'Por la mañana para la luz sobre la fachada de esgrafiados, o al atardecer para la mejor oportunidad de ver cabras monteses en el tejado.',
          '’s Ochtends voor het licht op de esgrafiado-gevel, ’s avonds voor de grootste kans op steenbokken op het dak.',
          'På förmiddagen för ljuset på esgrafiado-fasaden, på kvällen för störst chans till stenbockar på taket.'
        )
      }
    ]
  },
  nearby: {
    pre: l(
      'Nearby, from the Plaza del Ingenio, begins the ',
      'Ganz in der Nähe, an der Plaza del Ingenio, beginnt der ',
      'Muy cerca, desde la Plaza del Ingenio, empieza la ',
      'Vlakbij, vanaf de Plaza del Ingenio, begint de ',
      'Alldeles intill, från Plaza del Ingenio, börjar '
    ),
    linkLabel: l(
      'ceramic-panel walk',
      'Weg der Keramiktafeln',
      'ruta de los azulejos',
      'wandeling langs de keramische panelen',
      'vandringen längs keramikpanelerna'
    ),
    post: l(
      ' — twelve hand-painted panels retelling the revolt of 1569.',
      ' — zwölf handbemalte Tafeln erzählen den Aufstand von 1569.',
      ' — doce paneles pintados a mano narran la rebelión de 1569.',
      ' — twaalf handbeschilderde panelen over de opstand van 1569.',
      ' — tolv handmålade paneler återberättar upproret 1569.'
    )
  },
  keyFigures: {
    figures: [
      {
        value: '1508',
        label: l(
          'Lordship of the Manrique de Lara family',
          'Herrschaft der Familie Manrique de Lara',
          'Señorío de la familia Manrique de Lara',
          'Heerlijkheid van de familie Manrique de Lara',
          'Familjen Manrique de Laras länsherravälde'
        )
      },
      {
        value: '1725',
        label: l(
          'Expanded into the sugar ingenio',
          'Ausbau zum Zucker-Ingenio',
          'Ampliación al ingenio azucarero',
          'Uitbreiding tot het suiker-ingenio',
          'Utbyggnad till socker-ingeniot'
        )
      },
      {
        value: '~1.500',
        label: l(
          'Iberian ibex on the Málaga side of the park',
          'Steinböcke auf der Málaga-Seite des Parks',
          'Cabras monteses en la vertiente malagueña',
          'Steenbokken aan de Málaga-kant van het park',
          'Stenbockar på parkens Málaga-sida'
        )
      }
    ],
    note: l(
      'Dates and floor area from heritage and noble-archive sources; the ibex figure is a park population estimate for the Málaga side, not a count at the building.',
      'Jahreszahlen und Fläche aus Denkmal- und Adelsarchiv-Quellen; die Steinbockzahl ist ein Bestandswert für die Málaga-Seite des Parks, keine Zählung am Gebäude.',
      'Fechas y superficie de fuentes patrimoniales y del archivo nobiliario; la cifra de cabras es una estimación de la población en la vertiente malagueña, no un recuento en el edificio.',
      'Data en oppervlakte uit erfgoed- en adelsarchiefbronnen; het steenbokgetal is een schatting voor de Málaga-kant van het park, geen telling bij het gebouw.',
      'Årtal och yta från kulturarvs- och adelsarkivkällor; stenbockssiffran är en uppskattning för parkens Málaga-sida, inte en räkning vid byggnaden.'
    )
  },
  pullQuote: l(
    'Look up at the sgraffito on the factory façade',
    'Die historischen Esgrafiados erkennt ihr von der Straße aus',
    'Fijaos en los esgrafiados de la fachada',
    'Vanaf de straat zien jullie het sgraffito op de gevel',
    'Från gatan kan ni se sgraffitodekoren på fabriken'
  ),
  palaceVsFactory: {
    title: l(
      'The history of El Ingenio',
      'Die Baugeschichte von El Ingenio',
      'La historia de El Ingenio',
      'De geschiedenis van El Ingenio',
      'El Ingenios historia'
    ),
    intro: l(
      'The local guide connects the site with the Manrique de Lara family. The archives describe the expansion of sugar production in the early eighteenth century.',
      'Der Ortsführer verbindet das Anwesen mit der Familie Manrique de Lara. Archivquellen dokumentieren den Ausbau der Zuckerproduktion im frühen 18. Jahrhundert.',
      'La guía local vincula el lugar con los Manrique de Lara. Los archivos documentan la ampliación de la producción de azúcar a comienzos del siglo XVIII.',
      'De plaatselijke gids verbindt het landgoed met de familie Manrique de Lara. De archieven documenteren de uitbreiding van de suikerproductie in het begin van de achttiende eeuw.',
      'Den lokala guiden knyter platsen till familjen Manrique de Lara. Arkiven berättar om hur sockerproduktionen byggdes ut i början av 1700-talet.'
    ),
    items: [
      {
        title: l(
          'The Manrique de Lara family',
          'Die Familie Manrique de Lara',
          'La familia Manrique de Lara',
          'De familie Manrique de Lara',
          'Familjen Manrique de Lara'
        ),
        text: l(
          'The Andalusian heritage register connects the Manrique de Lara family with a noble house at El Ingenio. The surviving factory was altered over centuries as sugar production changed.',
          'Das andalusische Denkmalregister verbindet El Ingenio mit einem Adelshaus der Familie Manrique de Lara. Am erhaltenen Fabrikbau wurde über Jahrhunderte umgebaut, wenn sich die Zuckerproduktion veränderte.',
          'El registro patrimonial andaluz vincula El Ingenio con la casa solariega de los Manrique de Lara. El edificio industrial que se conserva fue reformándose a lo largo de los siglos para adaptarse a la producción.',
          'Het Andalusische erfgoedregister verbindt El Ingenio met het herenhuis van de familie Manrique de Lara. Door de eeuwen heen is de fabriek verbouwd om de suikerproductie aan te passen.',
          'Andalusiens kulturarvsregister knyter El Ingenio till familjen Manrique de Laras herrgård. Fabriken som finns kvar byggdes om under flera århundraden när sockerproduktionen förändrades.'
        )
      },
      {
        title: l(
          'The sugar works (from 1725)',
          'Das Zuckerwerk (ab 1725)',
          'El ingenio azucarero (desde 1725)',
          'De suikerfabriek (vanaf 1725)',
          'Sockerbruket (från 1725)'
        ),
        text: l(
          'A small trapiche founded by the first count grew into today’s industrial ingenio: in 1725 the count sought permission to fell timber for the works, and by 1728/29 it was fully running. These records document the expansion of sugar production at El Ingenio.',
          'Ein kleiner trapiche des ersten Grafen wuchs zum heutigen industriellen ingenio: 1725 bat der Graf um Genehmigung zum Fällen von Bauholz, um 1728/29 lief das Werk voll. Die Akten belegen den Ausbau der Zuckerproduktion in El Ingenio.',
          'Un pequeño trapiche del primer conde creció hasta el ingenio industrial de hoy: en 1725 el conde pidió permiso para talar madera para las obras, y hacia 1728/29 estaba en plena marcha. Estos documentos dan cuenta de la ampliación de la producción azucarera en El Ingenio.',
          'Een kleine trapiche van de eerste graaf groeide uit tot het huidige industriële ingenio: in 1725 vroeg de graaf toestemming om hout te kappen voor de werken, en rond 1728/29 draaide het volop. De stukken documenteren de uitbreiding van de suikerproductie in El Ingenio.',
          'En liten trapiche som förste greven grundade växte till dagens industriella ingenio: 1725 bad greven om lov att fälla virke till bygget, och omkring 1728/29 var det i full drift. Handlingarna dokumenterar hur sockerproduktionen vid El Ingenio byggdes ut.'
        )
      },
      {
        title: l(
          'Why both are known',
          'Warum man beides weiß',
          'Por qué se sabe todo esto',
          'Waarom beide bekend zijn',
          'Varför man vet båda'
        ),
        text: l(
          'The palace stayed in noble hands for roughly two centuries, so a great deal survives in the Noble Archive in Toledo — inventories and rents from 1672 to 1729, and a 1730 consultation on “the construction of the sugar ingenio” of Count Íñigo Manrique de Lara.',
          'Der Palast blieb rund zwei Jahrhunderte in Adelshand, deshalb ist im Adelsarchiv in Toledo viel überliefert — Inventare und Pachten von 1672 bis 1729 und eine Consulta von 1730 über „den Bau des Zucker-ingenio" des Grafen Íñigo Manrique de Lara.',
          'El palacio permaneció en manos nobles unos dos siglos, así que en el Archivo de la Nobleza de Toledo se conserva mucho: inventarios y rentas de 1672 a 1729 y una consulta de 1730 sobre «la construcción del ingenio de azúcar» del conde Íñigo Manrique de Lara.',
          'Het paleis bleef zo’n twee eeuwen in adellijke handen, dus in het Adelsarchief in Toledo is veel bewaard — inventarissen en pachten van 1672 tot 1729 en een consulta uit 1730 over „de bouw van het suiker-ingenio" van graaf Íñigo Manrique de Lara.',
          'Palatset stannade i adliga händer i ungefär två sekler, så i Adelsarkivet i Toledo finns mycket bevarat — inventarier och arrenden från 1672 till 1729 och en consulta från 1730 om ”bygget av socker-ingeniot” av greve Íñigo Manrique de Lara.'
        )
      }
    ]
  },
  facade: {
    title: l(
      'Reading the facade',
      'Die Fassade lesen',
      'Leer la fachada',
      'De gevel lezen',
      'Att läsa fasaden'
    ),
    intro: l(
      'From the lane the front tells you more than you would expect — this is the part of El Ingenio anyone can enjoy.',
      'Von der Gasse aus verrät die Front mehr, als man erwartet — das ist der Teil von El Ingenio, den alle genießen können.',
      'Desde la calle, la fachada dice más de lo que parece: es la parte de El Ingenio que todos pueden disfrutar.',
      'Vanaf het straatje vertelt de voorgevel meer dan je verwacht — dit is het deel van El Ingenio dat iedereen kan genieten.',
      'Från gränden berättar framsidan mer än man tror — det är den del av El Ingenio som alla kan njuta av.'
    ),
    items: [
      {
        title: l('Esgrafiado', 'Esgrafiado', 'Esgrafiados', 'Esgrafiado', 'Esgrafiado'),
        text: l(
          'The wall carries painted and sgraffito decoration in geometric bands — diamonds and rectangles in earth tones and blue — on a rectangular body with a gabled roof that echoes the nearby church of San Antonio.',
          'Die Wand trägt gemalte und esgrafiado-Dekoration in geometrischen Bändern — Rauten und Rechtecke in Erdtönen und Blau — auf einem rechteckigen Baukörper mit Giebeldach, das an die nahe Kirche San Antonio erinnert.',
          'El muro luce decoración pintada y esgrafiada en bandas geométricas — rombos y rectángulos en tonos tierra y azul — sobre un cuerpo rectangular con techumbre a dos aguas que recuerda a la cercana iglesia de San Antonio.',
          'De muur draagt geschilderde en esgrafiado-decoratie in geometrische banden — ruiten en rechthoeken in aardtinten en blauw — op een rechthoekig lichaam met een zadeldak dat doet denken aan de nabije kerk van San Antonio.',
          'Väggen bär målad och esgrafiado-dekor i geometriska band — romber och rektanglar i jordfärger och blått — på en rektangulär kropp med sadeltak som påminner om den närliggande kyrkan San Antonio.'
        )
      },
      {
        title: l(
          'Two niches and a sundial',
          'Zwei Nischen und eine Sonnenuhr',
          'Dos hornacinas y un reloj de sol',
          'Twee nissen en een zonnewijzer',
          'Två nischer och ett solur'
        ),
        text: l(
          'Two niches once held sculptures of the Virgen del Carmen and San Raimundo, and the front carried at least two sundials. Some niches stand empty today, so read them as the building’s memory rather than a guarantee of what you will see.',
          'Zwei Nischen trugen einst Skulpturen der Virgen del Carmen und des San Raimundo, und die Front hatte mindestens zwei Sonnenuhren. Manche Nischen stehen heute leer — lest sie als Gedächtnis des Baus, nicht als Garantie dessen, was ihr seht.',
          'Dos hornacinas albergaron esculturas de la Virgen del Carmen y de San Raimundo, y la fachada tuvo al menos dos relojes de sol. Hoy algunas hornacinas están vacías: leedlas como memoria del edificio, no como garantía de lo que veréis.',
          'Twee nissen bevatten ooit beelden van de Virgen del Carmen en San Raimundo, en de voorgevel had minstens twee zonnewijzers. Sommige nissen zijn nu leeg — lees ze als het geheugen van het gebouw, niet als garantie van wat je ziet.',
          'Två nischer rymde en gång skulpturer av Virgen del Carmen och San Raimundo, och framsidan hade minst två solur. Vissa nischer står tomma i dag — läs dem som byggnadens minne, inte som en garanti för vad ni får se.'
        )
      },
      {
        title: l(
          'Coat of arms and chapel',
          'Wappen und Kapelle',
          'Escudo y capilla',
          'Wapen en kapel',
          'Vapensköld och kapell'
        ),
        text: l(
          'The counts’ stone coat of arms is still visible on the façade. The building also had its own chapel.',
          'An der Fassade ist das steinerne Wappen der Grafen zu sehen. Zum Gebäude gehörte auch eine Kapelle.',
          'El escudo de piedra de los condes sigue en la fachada. El edificio contaba también con una capilla propia.',
          'Op de gevel is nog het stenen wapen van de graven te zien. Het gebouw had ook een eigen kapel.',
          'Grevarnas vapensköld i sten syns fortfarande på fasaden. Huset hade också ett eget kapell.'
        )
      }
    ]
  },
  mielDeCana: {
    title: l('Miel de caña', 'Miel de Caña', 'Miel de caña', 'Miel de caña', 'Miel de caña'),
    intro: l(
      'The dark syrup that Frigiliana is known for is still made inside El Ingenio, in the Nuestra Señora del Carmen factory.',
      'Der dunkle Sirup, für den Frigiliana bekannt ist, wird bis heute in El Ingenio hergestellt, in der Fabrik Nuestra Señora del Carmen.',
      'El jarabe oscuro por el que se conoce a Frigiliana se sigue elaborando dentro de El Ingenio, en la fábrica Nuestra Señora del Carmen.',
      'De donkere stroop waar Frigiliana om bekendstaat, wordt nog steeds in El Ingenio gemaakt, in de fabriek Nuestra Señora del Carmen.',
      'Den mörka sirap som Frigiliana är känt för tillverkas fortfarande inne i El Ingenio, i fabriken Nuestra Señora del Carmen.'
    ),
    items: [
      {
        title: l(
          'Not molasses',
          'Keine Melasse',
          'No es melaza',
          'Geen melasse',
          'Inte melass'
        ),
        text: l(
          'Miel de caña is concentrated cane juice — the whole unrefined juice, boiled down. Molasses is only what is left after sugar has crystallised out; this keeps everything. Try it on toast or fresh cheese, or over the classic fried aubergines.',
          'Miel de Caña ist eingedickter Zuckerrohrsaft — der ganze unraffinierte Saft, eingekocht. Melasse ist nur der Rest, wenn der Zucker auskristallisiert ist; hier bleibt alles erhalten. Probiert ihn auf Toast oder frischem Käse oder über den klassischen frittierten Auberginen.',
          'La miel de caña es zumo de caña concentrado — todo el jugo sin refinar, reducido al fuego. La melaza es solo lo que queda tras cristalizar el azúcar; aquí se conserva todo. Probadla con pan tostado o queso fresco, o sobre las clásicas berenjenas fritas.',
          'Miel de caña is ingedikt rietsap — het hele ongeraffineerde sap, ingekookt. Melasse is alleen wat overblijft nadat de suiker is uitgekristalliseerd; hier blijft alles behouden. Probeer het op toast of verse kaas, of over de klassieke gebakken aubergines.',
          'Miel de caña är indunstad rörsaft — hela den oraffinerade saften, nedkokt. Melass är bara det som blir kvar när sockret kristalliserat ut; här behålls allt. Prova den på rostat bröd eller färsk ost, eller över de klassiska friterade auberginerna.'
        )
      },
      {
        title: l(
          'The mill still turns',
          'Das Mahlwerk läuft noch',
          'El molino aún gira',
          'Het maalwerk draait nog',
          'Kvarnen går ännu'
        ),
        text: l(
          'The mill train, built and installed by the Díaz workshops of Vélez-Málaga in the 1950s, still works — now driven by electricity — and grinds cane on a few days each year. That is why the building is a production site, not a museum with fixed opening hours.',
          'Das Mahlwerk, in den 1950ern von den Werkstätten Díaz in Vélez-Málaga gebaut und eingebaut, läuft bis heute — jetzt elektrisch — und mahlt an einigen Tagen im Jahr Zuckerrohr. Deshalb ist der Bau eine Produktionsstätte, kein Museum mit festen Öffnungszeiten.',
          'El tren de molienda, fabricado e instalado por los talleres Díaz de Vélez-Málaga en los años 50, todavía funciona — ahora movido por electricidad — y muele caña algunos días al año. Por eso el edificio es un espacio de producción, no un museo con horario fijo.',
          'De maaltrein, in de jaren 50 gebouwd en geplaatst door de werkplaatsen Díaz uit Vélez-Málaga, werkt nog steeds — nu elektrisch aangedreven — en maalt op enkele dagen per jaar riet. Daarom is het gebouw een productielocatie, geen museum met vaste openingstijden.',
          'Kvarnverket, byggt och installerat av verkstäderna Díaz i Vélez-Málaga på 1950-talet, fungerar fortfarande — nu eldrivet — och mal rör några dagar om året. Därför är byggnaden en produktionsplats, inte ett museum med fasta öppettider.'
        )
      },
      {
        title: l(
          'A last of its kind',
          'Ein Letzter seiner Art',
          'El último de su clase',
          'Een laatste van zijn soort',
          'En sista i sitt slag'
        ),
        text: l(
          'The provincial council of Málaga calls the Frigiliana ingenio the last cane-sugar works of its kind still standing on the Iberian peninsula. Take that as the attributed distinction it is, and taste the result: at the Cruces de Mayo, neighbours still cook arropía with this syrup.',
          'Die Provinzverwaltung Málaga nennt das Ingenio von Frigiliana das letzte Zuckerrohrwerk seiner Art, das auf der iberischen Halbinsel noch steht. Nehmt es als die zugeschriebene Auszeichnung, die es ist, und kostet das Ergebnis: Zu den Cruces de Mayo kochen die Nachbarschaften bis heute Arropía aus diesem Sirup.',
          'La Diputación de Málaga llama al ingenio de Frigiliana el último de su clase que sigue en pie en la península ibérica. Tomadlo como la distinción atribuida que es, y probad el resultado: en las Cruces de Mayo, los vecinos aún cuecen arropía con este jarabe.',
          'De provincie Málaga noemt het ingenio van Frigiliana de laatste rietsuikerfabriek van zijn soort die nog op het Iberisch schiereiland staat. Neem het als de toegeschreven onderscheiding die het is, en proef het resultaat: bij de Cruces de Mayo koken buurtbewoners nog steeds arropía met deze stroop.',
          'Provinsstyrelsen i Málaga kallar Frigilianas ingenio det sista sockerrörsbruket i sitt slag som ännu står på Iberiska halvön. Ta det som den tillskrivna utmärkelse det är, och smaka på resultatet: vid Cruces de Mayo kokar grannskapen fortfarande arropía på denna sirap.'
        )
      }
    ]
  },
  ibex: {
    title: l(
      'The ibex on the roof',
      'Die Steinböcke auf dem Dach',
      'Las cabras monteses en el tejado',
      'De steenbokken op het dak',
      'Stenbockarna på taket'
    ),
    paragraphs: [
      l(
        'With luck you might spot Iberian ibex on the roof of El Ingenio. These wild goats, known as cabra montés in Spanish, live in the nearby Sierras de Tejeda, Almijara y Alhama natural park.',
        'Mit etwas Glück seht ihr auf dem Dach von El Ingenio Iberiensteinböcke. Diese Wildziegenart heißt auf Spanisch cabra montés und lebt im benachbarten Naturpark Sierras de Tejeda, Almijara y Alhama.',
        'Si veis dos siluetas esbeltas en la cumbrera de El Ingenio, mirad dos veces: son cabras monteses salvajes, no cabras domésticas. Bajan de las Sierras de Tejeda, Almijara y Alhama, el parque natural al borde del pueblo, donde la población, antes amenazada, se ha recuperado hasta unas 1.500 cabezas en la vertiente malagueña.',
        'Met wat geluk zien jullie Iberische steenbokken op het dak van El Ingenio. Deze wilde geitensoort heet in het Spaans cabra montés en leeft in het nabijgelegen natuurpark Sierras de Tejeda, Almijara y Alhama.',
        'Med lite tur får ni syn på iberiska stenbockar på taket till El Ingenio. Den vilda getarten kallas cabra montés på spanska och lever i den närliggande naturparken Sierras de Tejeda, Almijara y Alhama.'
      ),
      l(
        'They wander the lanes and rooftops as they please, so a sighting is a gift rather than something we can promise. If it happens, you will have caught the sierra and the village in the same frame.',
        'Sie streifen durch Gassen und über Dächer, wie es ihnen gefällt — eine Sichtung ist ein Geschenk, nichts, was wir versprechen können. Wenn es passiert, habt ihr die Sierra und das Dorf im selben Bild.',
        'Deambulan por las calles y los tejados a su antojo, así que verlas es un regalo, no algo que podamos prometer. Si ocurre, habréis captado la sierra y el pueblo en la misma imagen.',
        'Ze zwerven door de straatjes en over de daken zoals het ze uitkomt, dus een waarneming is een geschenk, niet iets wat we kunnen beloven. Gebeurt het, dan heb je de sierra en het dorp in één beeld.',
        'De strövar genom gränder och över tak som de vill, så en skymt är en gåva, inte något vi kan lova. Händer det har ni fångat sierran och byn i samma bild.'
      )
    ]
  },
  closing: {
    title: l(
      'From El Ingenio into the old town',
      'Vom Ingenio weiter in die Altstadt',
      'De El Ingenio al casco antiguo',
      'Van El Ingenio de oude kern in',
      'Från El Ingenio in i gamla stan'
    ),
    lead: l(
      'El Ingenio marks the lower edge of the old town, a few minutes below Casa AMARA. Behind it the white lanes of the Barribarto climb into the village.',
      'El Ingenio markiert den unteren Rand der Altstadt, wenige Minuten unterhalb von Casa AMARA. Dahinter steigen die weißen Gassen des Barribarto ins Dorf hinauf.',
      'El Ingenio marca el borde bajo del casco antiguo, a pocos minutos por debajo de Casa AMARA. Detrás suben las calles blancas del Barribarto hacia el pueblo.',
      'El Ingenio markeert de onderrand van de oude kern, een paar minuten onder Casa AMARA. Daarachter klimmen de witte straatjes van het Barribarto het dorp in.',
      'El Ingenio markerar gamla stans nedre kant, några minuter nedanför Casa AMARA. Bakom den stiger Barribartos vita gränder upp i byn.'
    ),
    oldTownCta: l(
      'Back to the old town',
      'Zurück zur Altstadt',
      'Volver al casco antiguo',
      'Terug naar de oude kern',
      'Tillbaka till gamla stan'
    ),
    availabilityCta: l(
      'Check availability',
      'Verfügbarkeit prüfen',
      'Consultar disponibilidad',
      'Beschikbaarheid bekijken',
      'Se tillgänglighet'
    )
  }
} as const;
