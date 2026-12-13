import type { LinkToken } from '../lib/linkResolver';
/**
 * Homepage cinematic band — 5-language copy (SSOT per field).
 * Used by HomePage.astro + HomeCinematicMain.astro props.
 */
import type { AmaraLanguage } from '../types/seo';
import type { LocalizedText } from '../types/content';
import { airbnbRatingLabel, airbnbReviewEvidence, hostTrustEvidence } from './reviewEvidence';
import { stayCollectionLabels } from './stayCollectionLabels';

export type CopyRow = LocalizedText;

/** Deliberately Spanish in every locale as AMARA's fixed hospitality welcome. */
export const cinematicWelcome = 'Bienvenidos a AMARA';

export const cinematicHeroKicker: CopyRow = {
  en: 'Romantic Hideaways',
  de: 'Romantic Hideaways',
  es: 'Romantic Hideaways',
  nl: 'Romantic Hideaways',
  sv: 'Romantic Hideaways'
};

export const cinematicHeroLead: CopyRow = {
  en: 'Special places for time together.',
  de: 'Besondere Orte für gemeinsame Zeit.',
  es: 'Lugares especiales para disfrutar juntos.',
  nl: 'Bijzondere plekken voor tijd samen.',
  sv: 'Särskilda platser för tid tillsammans.'
};

export const cinematicHeroIntro: CopyRow = {
  en: 'Private terraces with beautiful views, cosy rooms with character and thoughtful details that make you feel at home. Discover our six individual stays in Andalusia.',
  de: 'Private Terrassen mit traumhaften Ausblicken, gemütliche Räume mit Charakter und besondere Details zum Wohlfühlen. Entdeckt unsere sechs individuellen Unterkünfte in Andalusien.',
  es: 'Terrazas privadas con vistas de ensueño, espacios acogedores con carácter y detalles pensados para que os sintáis a gusto. Descubrid nuestros seis alojamientos con personalidad propia en Andalucía.',
  nl: 'Privéterrassen met prachtig uitzicht, gezellige kamers met karakter en bijzondere details waardoor jullie je meteen thuis voelen. Ontdek onze zes unieke verblijven in Andalusië.',
  sv: 'Privata terrasser med härlig utsikt, ombonade rum med egen karaktär och omtänksamma detaljer som får er att trivas. Upptäck våra sex unika boenden i Andalusien.'
};

export const cinematicHeroImageAlt: CopyRow = {
  en: 'Whitewashed terraces and palm trees at AMARA Lounis in Frigiliana',
  de: 'Weiß getünchte Terrassen und Palmen bei AMARA Lounis in Frigiliana',
  es: 'Terrazas encaladas y palmeras en AMARA Lounis, Frigiliana',
  nl: 'Witgekalkte terrassen en palmbomen bij AMARA Lounis in Frigiliana',
  sv: 'Vitkalkade terrasser och palmer vid AMARA Lounis i Frigiliana'
};

export const cinematicScrollHint: CopyRow = {
  en: 'Scroll to discover',
  de: 'Mehr entdecken',
  es: 'Desplázate para descubrir',
  nl: 'Scroll om te ontdekken',
  sv: 'Scrolla för att upptäcka'
};

export const cinematicPhilosophyPart1: CopyRow = {
  en: 'Six Romantic Hideaways.',
  de: 'Sechs Romantic Hideaways.',
  es: 'Seis Romantic Hideaways.',
  nl: 'Zes Romantic Hideaways.',
  sv: 'Sex Romantic Hideaways.'
};

export const cinematicPhilosophyAccent: CopyRow = {
  en: 'Which one feels like your place?',
  de: 'Welcher Ort fühlt sich nach euch an?',
  es: '¿Cuál puede ser vuestro lugar?',
  nl: 'Welke plek voelt als die van jullie?',
  sv: 'Vilken plats känns som er?'
};

export const cinematicPhilosophyLabel: CopyRow = {
  en: 'About AMARA',
  de: 'Über AMARA',
  es: 'Sobre AMARA',
  nl: 'Over AMARA',
  sv: 'Om AMARA'
};

export const cinematicPhilosophyP1: CopyRow = {
  en: 'AMARA brings together six individually furnished Romantic Hideaways in Frigiliana, Nerja and Tarifa. Each offers a different setting for time together: among old-town lanes, close to the Mediterranean or beneath Tarifa’s wide Atlantic sky. **We look after every stay ourselves**, know its story and its character, and help you choose the place that feels right for the two of you. Family & Surf in Tarifa is as much a generous hideaway for two as it is a stay for up to four guests.',
  de: 'AMARA vereint sechs individuell eingerichtete Romantic Hideaways in Frigiliana, Nerja und Tarifa. Jedes schafft auf seine eigene Weise Raum für gemeinsame Zeit: in weißen Altstadtgassen, nah am Mittelmeer oder unter Tarifas weitem Atlantikhimmel. **Wir betreuen jede Unterkunft selbst**, kennen ihre Geschichte und ihre Eigenheiten und helfen euch, den Ort zu finden, der zu euch passt. Family & Surf in Tarifa ist ebenso ein großzügiges Hideaway für zwei wie eine Unterkunft für bis zu vier Gäste.',
  es: 'AMARA reúne seis Romantic Hideaways con personalidad propia en Frigiliana, Nerja y Tarifa. Cada uno ofrece un escenario distinto para compartir tiempo juntos: entre callejuelas del casco antiguo, cerca del Mediterráneo o bajo el inmenso cielo atlántico de Tarifa. **Cuidamos personalmente cada alojamiento**, conocemos su historia y sus particularidades y os ayudamos a encontrar el lugar que encaja con vosotros. Family & Surf en Tarifa es tanto un refugio amplio para dos como un alojamiento para un máximo de cuatro huéspedes.',
  nl: 'AMARA brengt zes individueel ingerichte Romantic Hideaways in Frigiliana, Nerja en Tarifa samen. Elk biedt een andere omgeving voor tijd samen: tussen straatjes in de oude stad, dicht bij de Middellandse Zee of onder de weidse Atlantische hemel van Tarifa. **We beheren elk verblijf zelf**, kennen het verhaal en de eigenheid ervan en helpen jullie de plek te kiezen die bij jullie past. Family & Surf in Tarifa is zowel een royale hideaway voor twee als een verblijf voor maximaal vier gasten.',
  sv: 'AMARA samlar sex individuellt inredda Romantic Hideaways i Frigiliana, Nerja och Tarifa. Varje boende ger sin egen inramning åt tiden tillsammans: bland gränder i gamla stan, nära Medelhavet eller under Tarifas vida atlanthimmel. **Vi tar hand om varje boende själva**, känner dess historia och karaktär och hjälper er att välja platsen som känns rätt för just er. Family & Surf i Tarifa är både ett rymligt hideaway för två och ett boende för upp till fyra gäster.'
};

export const cinematicPhilosophyP2: CopyRow = {
  en: 'Casa AMARA stands in Frigiliana’s protected old town. We restored the house between 2020 and 2022. During the work, old walls came to light in which our architect recognised the Moorish construction that shaped this part of Andalusia for centuries.',
  de: 'Casa AMARA steht mitten in Frigilianas historischer Altstadt. Wir haben das Haus von 2020 bis 2022 restauriert. Dabei kamen alte Mauern zum Vorschein, in denen unser Architekt noch die maurische Bauweise erkannte, die diesen Teil Andalusiens über Jahrhunderte geprägt hat.',
  es: 'Casa AMARA está en pleno casco antiguo de Frigiliana. Restauramos la casa entre 2020 y 2022. Durante las obras aparecieron muros antiguos en los que nuestro arquitecto reconoció la construcción andalusí que marcó esta parte de Andalucía durante siglos.',
  nl: 'Casa AMARA staat midden in de beschermde oude kern van Frigiliana. We restaureerden het huis tussen 2020 en 2022. Daarbij kwamen oude muren tevoorschijn waarin onze architect de Moorse bouwwijze herkende die dit deel van Andalusië eeuwenlang heeft gevormd.',
  sv: 'Casa AMARA ligger mitt i Frigilianas skyddade gamla stad. Vi restaurerade huset mellan 2020 och 2022. Under arbetet kom gamla murar fram där vår arkitekt kände igen den moriska byggnadsteknik som präglade den här delen av Andalusien i århundraden.'
};

export const cinematicCollectionEyebrow: CopyRow = {
  en: 'Our Romantic Hideaways',
  de: 'Unsere Romantic Hideaways',
  es: 'Nuestros Romantic Hideaways',
  nl: 'Onze Romantic Hideaways',
  sv: 'Våra Romantic Hideaways'
};

export const cinematicCollectionTitle: CopyRow = {
  en: 'What kind of getaway suits you both?',
  de: 'Welche Auszeit passt zu euch?',
  es: '¿Qué escapada va con vosotros?',
  nl: 'Welk verblijf past bij jullie?',
  sv: 'Hur vill ni tillbringa era lediga dagar?'
};

/**
 * Verbatim guest review, German original. The trust band shows a guest voice,
 * not AMARA talking about reviews; translations are marked as translations.
 */
export const cinematicTrustQuote: CopyRow = {
  en: 'We especially enjoyed the hours on the balcony, with that dreamlike view of the surrounding mountains and the Andalusian coast.',
  de: 'Besonders die Stunden auf dem Balkon mit dem traumhaften Blick auf die umliegenden Berge und die andalusische Küste haben wir sehr genossen.',
  es: 'Disfrutamos especialmente de las horas en el balcón, con esas vistas de ensueño a las montañas de alrededor y a la costa andaluza.',
  nl: 'We genoten vooral van de uren op het balkon, met dat droomachtige uitzicht op de omliggende bergen en de Andalusische kust.',
  sv: 'Vi njöt särskilt av timmarna på balkongen, med den drömlika utsikten över bergen runt omkring och den andalusiska kusten.'
};

export const cinematicTrustTitle: CopyRow = {
  en: 'What our guests say',
  de: 'Das sagen unsere Gäste',
  es: 'Lo que dicen nuestros huéspedes',
  nl: 'Dit zeggen onze gasten',
  sv: 'Så säger våra gäster'
};

export const cinematicTrustQuoteAttribution: CopyRow = {
  en: 'Filip, Berlin · Airbnb review, May 2026',
  de: 'Filip, Berlin · Airbnb-Bewertung, Mai 2026',
  es: 'Filip, Berlín · reseña en Airbnb, mayo de 2026',
  nl: 'Filip, Berlijn · Airbnb-beoordeling, mei 2026',
  sv: 'Filip, Berlin · Airbnb-omdöme, maj 2026'
};

export const cinematicTrustCta: CopyRow = {
  en: `Read all ${airbnbReviewEvidence.reviewCountLabel} reviews`,
  de: `Alle ${airbnbReviewEvidence.reviewCountLabel} Bewertungen lesen`,
  es: `Leer las ${airbnbReviewEvidence.reviewCountLabel} reseñas`,
  nl: `Lees alle ${airbnbReviewEvidence.reviewCountLabel} beoordelingen`,
  sv: `Läs alla ${airbnbReviewEvidence.reviewCountLabel} recensioner`
};

/** Primary action of the closing trust band — the site's strongest conversion moment. */
export const cinematicTrustCtaPrimary: CopyRow = {
  en: 'Check Availability',
  de: 'Verfügbarkeit prüfen',
  es: 'Consultar disponibilidad',
  nl: 'Beschikbaarheid checken',
  sv: 'Se tillgänglighet'
};

export const cinematicGuideEyebrow: CopyRow = {
  en: 'Choose the right location',
  de: 'Die richtige Lage',
  es: 'Elegid bien la zona',
  nl: 'Kies de juiste ligging',
  sv: 'Välj rätt läge'
};

export const cinematicGuideTitle: CopyRow = {
  en: "Know where you're going? Now choose where to stay.",
  de: 'Ihr wisst, wohin? Jetzt zählt, wo genau ihr wohnt.',
  es: '¿Ya sabéis adónde vais? Ahora toca elegir dónde alojarse.',
  nl: 'Weten jullie al waarheen? Kies dan waar je precies wilt verblijven.',
  sv: 'Vet ni redan vart ni vill? Då återstår att välja var ni ska bo.'
};

export interface CinematicGuideLinkDef {
  token: LinkToken;
  label: CopyRow;
  text: CopyRow;
}

export const cinematicGuideLinks: CinematicGuideLinkDef[] = [
  {
    token: 'frigiliana_stairs',
    label: {
      en: 'Where to stay in Frigiliana',
      de: 'Wo in Frigiliana übernachten?',
      es: 'Dónde alojarse en Frigiliana',
      nl: 'Waar overnachten in Frigiliana?',
      sv: 'Var ska man bo i Frigiliana?'
    },
    text: {
      en: 'Historic centre or newer village? Upper Barribarto or lower in the old town? See how slopes, walking routes and the exact position shape the stay.',
      de: 'Altstadt oder neuerer Ortsteil? Weiter oben im Barribarto oder vergleichsweise niedrig im historischen Zentrum? Seht, wie Steigungen, Wege und die genaue Lage euren Aufenthalt verändern.',
      es: '¿Casco histórico o zona más moderna? ¿Arriba en el Barribarto o más abajo dentro del pueblo antiguo? Ved cómo las cuestas, los recorridos a pie y la ubicación concreta cambian la estancia.',
      nl: 'Historische kern of moderner dorpsdeel? Hoog in Barribarto of lager in het oude dorp? Ontdek hoe hellingen, wandelroutes en de precieze ligging jullie verblijf beïnvloeden.',
      sv: 'Historiska bykärnan eller den modernare delen? Högt i Barribarto eller längre ner i gamla byn? Se hur backar, gångvägar och det exakta läget påverkar vistelsen.'
    }
  },
  {
    token: 'location_nerja',
    label: {
      en: 'Where to stay in Nerja',
      de: 'Wo in Nerja übernachten?',
      es: 'Dónde alojarse en Nerja',
      nl: 'Waar overnachten in Nerja?',
      sv: 'Var ska man bo i Nerja?'
    },
    text: {
      en: 'Old Town, Torrecilla, Carabeo, Burriana or the residential hills? Compare beach access, walking, mobility and everyday life.',
      de: 'Altstadt, Torrecilla, Carabeo, Burriana oder die Wohnlagen am Hang? Vergleicht Strandnähe, Wege, Mobilität und den Alltag vor Ort.',
      es: '¿Casco antiguo, Torrecilla, Carabeo, Burriana o las zonas residenciales de las colinas? Comparad playa, recorridos a pie, movilidad y vida cotidiana.',
      nl: 'Oude centrum, Torrecilla, Carabeo, Burriana of de woonwijken in de heuvels? Vergelijk strand, wandelroutes, mobiliteit en het dagelijks leven.',
      sv: 'Gamla stan, Torrecilla, Carabeo, Burriana eller bostadsområdena på höjderna? Jämför närhet till stranden, gångvägar, mobilitet och vardagsliv.'
    }
  }
];

/** Navigation (shared with homepage Navigation.astro) */
export const navExperiences: CopyRow = {
  en: 'Experiences',
  de: 'Erlebnisse',
  es: 'Experiencias',
  nl: 'Ervaringen',
  sv: 'Upplevelser'
};

// Compatibility export for the untracked Design Lab consumer; the vocabulary is owned centrally.
export const navApartments: CopyRow = stayCollectionLabels.shortLabel;

export const navReviews: CopyRow = {
  en: 'Reviews',
  de: 'Bewertungen',
  es: 'Reseñas',
  nl: 'Reviews',
  sv: 'Recensioner'
};

export const navSoonBadge: CopyRow = {
  en: 'Soon',
  de: 'Bald',
  es: 'Pronto',
  nl: 'Binnenkort',
  sv: 'Snart'
};

/** Authored trust-band chips; the evidence chips are prepended at render. */
export const cinematicTrustChips: Record<AmaraLanguage, string[]> = {
  en: ['Real property details', 'Personal host contact'],
  de: ['Konkrete Unterkunftsdetails', 'Persönlicher Kontakt'],
  es: ['Detalles reales de cada alojamiento', 'Contacto personal'],
  nl: ['Concrete details per verblijf', 'Persoonlijk contact'],
  sv: ['Konkreta detaljer om varje boende', 'Personlig kontakt']
};

export type CinematicAptToken = 'farah' | 'lounis' | 'zaid' | 'maha' | 'playa' | 'tarifa';

export interface CinematicAptDef {
  id: string;
  token: CinematicAptToken;
  name: string;
  subtitle: CopyRow;
  desc: CopyRow;
  imageAlt: CopyRow;
  exploreLabel: CopyRow;
}

export const cinematicPromiseTitle: CopyRow = {
  en: 'A lovely time away together.',
  de: 'Einfach eine schöne Zeit zu zweit.',
  es: 'Unos días para disfrutar juntos.',
  nl: 'Gewoon een fijne tijd samen.',
  sv: 'En fin tid på tu man hand.'
};

export const cinematicPromise = [
  {
    id: 'retreat',
    stay: 'zaid',
    title: {
      en: 'A hideaway of your own',
      de: 'Euer eigener Rückzugsort',
      es: 'Vuestro propio refugio',
      nl: 'Een plekje voor jullie alleen',
      sv: 'En plats bara för er'
    },
    body: {
      en: 'Lie in the hammock, look across the mango and avocado groves to the Mediterranean or watch the sun set over the Atlantic. Explore our stays with private terraces and views worth lingering over.',
      de: 'In der Hängematte liegen, über die Mango- und Avocadoplantagen bis zum Mittelmeer schauen oder den Sonnenuntergang über dem Atlantik genießen. Entdeckt unsere Unterkünfte mit privaten Terrassen und besonderen Ausblicken.',
      es: 'Tumbaos en la hamaca, contemplad los cultivos de mango y aguacate con el Mediterráneo al fondo o disfrutad de la puesta de sol sobre el Atlántico. Descubrid nuestros alojamientos con terrazas privadas y vistas para quedarse un rato más.',
      nl: 'Lig samen lui in de hangmat, kijk over de mango- en avocadoplantages uit tot aan de Middellandse Zee of geniet van de zonsondergang boven de Atlantische Oceaan. Ontdek onze verblijven met privéterrassen en bijzonder uitzicht.',
      sv: 'Ligg i hängmattan, blicka ut över mango- och avokadoodlingarna ända till Medelhavet eller njut av solnedgången över Atlanten. Upptäck våra boenden med privata terrasser och utsikter att dröja sig kvar vid.'
    },
    imageAlt: {
      en: 'Seating beside a white curtain on Zaid’s terrace, with the Mediterranean in the distance',
      de: 'Sitzplatz mit weißem Vorhang auf Zaids Terrasse mit Blick zum Mittelmeer',
      es: 'Rincón para sentarse junto a una cortina blanca en la terraza de Zaid, con el Mediterráneo al fondo',
      nl: 'Zitplek naast een wit gordijn op het terras van Zaid, met de Middellandse Zee in de verte',
      sv: 'Sittplats vid en vit gardin på Zaids terrass med Medelhavet i fjärran'
    }
  },
  {
    id: 'comfort',
    stay: 'tarifa',
    title: {
      en: 'Time to get comfortable',
      de: 'Zeit zum Wohlfühlen',
      es: 'Tiempo para estar a gusto',
      nl: 'Tijd om het jullie gemakkelijk te maken',
      sv: 'Tid att ha det riktigt skönt'
    },
    body: {
      en: 'A big bed for a lie-in, a double shower with room for two or a cosy evening by the fire. Each of our stays has its own little touches.',
      de: 'Ein großes Bett zum Ausschlafen, eine Doppeldusche mit Platz für zwei oder ein gemütlicher Abend am Kamin. Jede unserer Unterkünfte hat ihre eigenen kleinen Besonderheiten.',
      es: 'Una cama grande para dormir hasta tarde, una ducha doble con espacio para dos o una velada junto a la chimenea. Cada alojamiento tiene esos pequeños detalles que lo hacen especial.',
      nl: 'Een groot bed om uit te slapen, een dubbele douche met ruimte voor twee of een gezellige avond bij de haard. Elk van onze verblijven heeft zo zijn eigen fijne details.',
      sv: 'En stor säng för sovmorgon, en dubbeldusch med plats för två eller en mysig kväll framför brasan. Varje boende har sina egna små detaljer.'
    },
    imageAlt: {
      en: 'Sofa and fireplace in the living room at AMARA Family & Surf',
      de: 'Sofa und Kamin im Wohnzimmer von AMARA Family & Surf',
      es: 'Sofá y chimenea en el salón de AMARA Family & Surf',
      nl: 'Bank en haard in de woonkamer van AMARA Family & Surf',
      sv: 'Soffa och kamin i vardagsrummet på AMARA Family & Surf'
    }
  },
  {
    id: 'character',
    stay: 'lounis',
    title: {
      en: 'Stays with character',
      de: 'Wohnen mit Charakter',
      es: 'Alojamientos con carácter',
      nl: 'Logeren met karakter',
      sv: 'Bo med karaktär'
    },
    body: {
      en: 'Old Andalusian walls, original tiles, Moroccan touches and rooms furnished individually. Every AMARA stay has a charm of its own.',
      de: 'Alte andalusische Mauern, erhaltene Originalfliesen, marokkanische Elemente und individuell gestaltete Räume. Jede AMARA-Unterkunft hat ihren ganz eigenen Charme.',
      es: 'Muros andaluces antiguos, azulejos originales que hemos conservado, detalles marroquíes y habitaciones decoradas una a una. Cada alojamiento AMARA tiene su propio encanto.',
      nl: 'Oude Andalusische muren, bewaard gebleven originele tegels, Marokkaanse details en ruimtes met een eigen inrichting. Elk AMARA-verblijf heeft zijn eigen charme.',
      sv: 'Gamla andalusiska murar, bevarat originalkakel, marockanska inslag och rum med personlig inredning. Varje AMARA-boende har sin egen charm.'
    },
    imageAlt: {
      en: 'Exposed stone walls and patterned floor tiles in the kitchen at AMARA Lounis',
      de: 'Freigelegte Steinmauern und gemusterte Bodenfliesen in der Küche von AMARA Lounis',
      es: 'Muros de piedra vista y suelo de baldosas estampadas en la cocina de AMARA Lounis',
      nl: 'Vrijgelegde stenen muren en tegels met een patroon in de keuken van AMARA Lounis',
      sv: 'Frilagda stenmurar och mönstrade golvplattor i köket på AMARA Lounis'
    }
  }
] as const satisfies readonly {
  id: string;
  stay: CinematicAptToken;
  title: LocalizedText;
  body: LocalizedText;
  imageAlt: LocalizedText;
}[];

export const cinematicApartments: CinematicAptDef[] = [
  {
    id: 'farah',
    token: 'farah',
    name: 'Farah',
    subtitle: {
      en: 'Small, cosy and full of charm.',
      de: 'Klein, gemütlich und voller Charme.',
      es: 'Pequeña, acogedora y llena de encanto.',
      nl: 'Klein, knus en vol charme.',
      sv: 'Litet, mysigt och fullt av charm.'
    },
    desc: {
      en: 'A cosy suite in the historic old town, with a separate bedroom, rain shower and underfloor heating in the bathroom. It’s a lovely base for a few days together in Frigiliana. The suite is entirely indoors, with a small tea and coffee area and a fridge. There’s one step at the entrance.',
      de: 'Eine gemütliche Suite mitten in der historischen Altstadt, mit separatem Schlafzimmer, Regendusche und Fußbodenheizung im Bad. Ideal für ein paar schöne Tage zu zweit in Frigiliana. Zur Suite gehören ausschließlich Innenräume und eine kleine Teeküche mit Kühlschrank für Kaffee und Tee. Eine Stufe führt hinein.',
      es: 'Una suite acogedora en pleno casco histórico, con dormitorio independiente, ducha de lluvia y suelo radiante en el baño. Ideal para pasar unos días agradables en pareja en Frigiliana. La suite ocupa solo espacios interiores y tiene un rincón para preparar café y té con nevera. Hay un escalón en la entrada.',
      nl: 'Een knusse suite midden in de historische oude stad, met een aparte slaapkamer, regendouche en vloerverwarming in de badkamer. Ideaal voor een paar fijne dagen samen in Frigiliana. De suite bestaat uit binnenruimtes, met een koffie- en theehoek met koelkast. Bij de ingang is één trede.',
      sv: 'En mysig svit mitt i den historiska gamla stan, med separat sovrum, regndusch och golvvärme i badrummet. Här har ni en fin plats för några dagar på tu man hand i Frigiliana. Sviten består av rum inomhus och har en liten hörna för kaffe och te med kylskåp. Vid entrén finns ett trappsteg.'
    },
    imageAlt: {
      en: 'Bright bedroom with a green wooden window and brick arches in AMARA Farah, Frigiliana',
      de: 'Helles Schlafzimmer mit grünem Holzfenster und Backsteinbögen in AMARA Farah in Frigiliana',
      es: 'Dormitorio luminoso con ventana de madera verde y arcos de ladrillo en AMARA Farah, Frigiliana',
      nl: 'Lichte slaapkamer met groen houten raam en bakstenen bogen in AMARA Farah in Frigiliana',
      sv: 'Ljust sovrum med grönt träfönster och tegelvalv i AMARA Farah i Frigiliana'
    },
    exploreLabel: {
      en: 'Explore Farah',
      de: 'Farah entdecken',
      es: 'Explorar Farah',
      nl: 'Ontdek Farah',
      sv: 'Utforska Farah'
    }
  },
  {
    id: 'lounis',
    token: 'lounis',
    name: 'Lounis',
    subtitle: {
      en: 'A place steeped in history and tradition.',
      de: 'Wohnen mit Geschichte und Tradition.',
      es: 'Un alojamiento con historia y tradición.',
      nl: 'Logeren tussen geschiedenis en traditie.',
      sv: 'Bo med historia och tradition.'
    },
    desc: {
      en: 'Centuries-old walls, original tiles and plenty of room for the two of you. There’s a double shower and a terrace of your own with a hammock and views towards the sea.',
      de: 'Jahrhundertealte Mauern, erhaltene Originalfliesen und viel Platz für euch zwei. Dazu eine Doppeldusche und eure eigene Terrasse mit Hängematte und Blick Richtung Meer.',
      es: 'Muros centenarios, azulejos originales que hemos conservado y espacio de sobra para los dos. Tenéis además una ducha doble y vuestra propia terraza con hamaca y vistas hacia el mar.',
      nl: 'Eeuwenoude muren, behouden originele tegels en alle ruimte voor jullie twee. Jullie hebben een dubbele douche en een eigen terras met hangmat en uitzicht richting zee.',
      sv: 'Murar som är flera hundra år gamla, bevarat originalkakel och gott om plats för er två. Här finns också en dubbeldusch och en egen terrass med hängmatta och utsikt mot havet.'
    },
    imageAlt: {
      en: 'Old brick arch and exposed masonry inside AMARA Lounis in Frigiliana',
      de: 'Alter Backsteinbogen und freigelegtes Mauerwerk in AMARA Lounis in Frigiliana',
      es: 'Arco antiguo de ladrillo y mampostería vista en AMARA Lounis, Frigiliana',
      nl: 'Oude bakstenen boog en vrijgelegd metselwerk in AMARA Lounis in Frigiliana',
      sv: 'Gammalt tegelvalv och frilagt murverk i AMARA Lounis i Frigiliana'
    },
    exploreLabel: {
      en: 'Explore Lounis',
      de: 'Lounis entdecken',
      es: 'Explorar Lounis',
      nl: 'Ontdek Lounis',
      sv: 'Utforska Lounis'
    }
  },
  {
    id: 'zaid',
    token: 'zaid',
    name: 'Zaid',
    subtitle: {
      en: 'Your own hideaway with a wonderful view.',
      de: 'Euer Rückzugsort mit traumhafter Aussicht.',
      es: 'Vuestro refugio con vistas de ensueño.',
      nl: 'Jullie eigen plekje met prachtig uitzicht.',
      sv: 'Ert eget krypin med härlig utsikt.'
    },
    desc: {
      en: 'Make yourselves comfortable in the hammock on your private terrace and look out across the mango and avocado groves to the Mediterranean. Inside you’ll find a king-size bed and a double shower.',
      de: 'Entspannt in der Hängematte auf eurer privaten Terrasse und genießt den Blick über die Mango- und Avocadoplantagen bis zum Mittelmeer. Mit Kingsize-Bett und Doppeldusche.',
      es: 'Relajaos en la hamaca de vuestra terraza privada y disfrutad de las vistas sobre los cultivos de mango y aguacate hasta el Mediterráneo. Dentro os esperan una cama king size y una ducha doble.',
      nl: 'Kom tot rust in de hangmat op jullie privéterras en kijk uit over de mango- en avocadoplantages tot aan de Middellandse Zee. Binnen hebben jullie een kingsize bed en een dubbele douche.',
      sv: 'Koppla av i hängmattan på er privata terrass och låt blicken vandra över mango- och avokadoodlingarna ända till Medelhavet. Inne väntar en king size-säng och en dubbeldusch.'
    },
    imageAlt: {
      en: 'Hammock overlooking the groves from AMARA Zaid’s private terrace',
      de: 'Hängematte mit Blick über die Plantagen auf der privaten Terrasse von AMARA Zaid',
      es: 'Hamaca con vistas a los cultivos desde la terraza privada de AMARA Zaid',
      nl: 'Hangmat met uitzicht over de plantages op het privéterras van AMARA Zaid',
      sv: 'Hängmatta med utsikt över odlingarna på AMARA Zaids privata terrass'
    },
    exploreLabel: {
      en: 'Explore Zaid',
      de: 'Zaid entdecken',
      es: 'Explorar Zaid',
      nl: 'Ontdek Zaid',
      sv: 'Utforska Zaid'
    }
  },
  {
    id: 'maha',
    token: 'maha',
    name: 'Maha',
    subtitle: {
      en: 'Your open-air living room.',
      de: 'Euer Wohnzimmer unter freiem Himmel.',
      es: 'Vuestro salón al aire libre.',
      nl: 'Jullie woonkamer in de openlucht.',
      sv: 'Ert vardagsrum under bar himmel.'
    },
    desc: {
      en: 'Cook together outdoors, linger over breakfast and spend long evenings on your 64 m² private roof terrace. There’s an outdoor kitchen, a hammock and a sweeping view.',
      de: 'Gemeinsam draußen kochen, ausgiebig frühstücken und lange Abende auf eurer 64 m² großen privaten Dachterrasse verbringen. Mit Außenküche, Hängematte und weitem Panoramablick.',
      es: 'Cocinad juntos al aire libre, desayunad sin prisas y alargad la velada en vuestra azotea privada de 64 m². Tenéis cocina exterior, hamaca y amplias vistas panorámicas.',
      nl: 'Samen buiten koken, uitgebreid ontbijten en lange avonden doorbrengen op jullie privé-dakterras van 64 m². Met buitenkeuken, hangmat en weids uitzicht.',
      sv: 'Laga mat tillsammans ute, ät en lång frukost och njut av långa kvällar på er privata takterrass på 64 m². Här finns utekök, hängmatta och vidsträckt utsikt.'
    },
    imageAlt: {
      en: 'Sofa and outdoor kitchen on the private roof terrace at AMARA Maha',
      de: 'Sofa und Außenküche auf der privaten Dachterrasse von AMARA Maha',
      es: 'Sofá y cocina exterior en la azotea privada de AMARA Maha',
      nl: 'Bank en buitenkeuken op het privé-dakterras van AMARA Maha',
      sv: 'Soffa och utekök på den privata takterrassen hos AMARA Maha'
    },
    exploreLabel: {
      en: 'Explore Maha',
      de: 'Maha entdecken',
      es: 'Explorar Maha',
      nl: 'Ontdek Maha',
      sv: 'Utforska Maha'
    }
  },
  {
    id: 'playa',
    token: 'playa',
    name: 'Playa',
    subtitle: {
      en: 'Sleep in, then head for the sea.',
      de: 'Ausschlafen, dann ans Meer.',
      es: 'Dormid hasta tarde y luego, al mar.',
      nl: 'Uitslapen en dan naar zee.',
      sv: 'Sov ut och gå ner till havet.'
    },
    desc: {
      en: 'A two-metre-wide bed, a balcony with a side sea view and around 200 metres to the beach. A quiet retreat in the heart of Nerja.',
      de: 'Ein zwei Meter breites Bett, ein Balkon mit seitlichem Meerblick und nur rund 200 Meter bis zum Strand. Ein ruhiger Rückzugsort mitten in Nerja.',
      es: 'Una cama de dos metros de ancho, un balcón con vistas laterales al mar y la playa a unos 200 metros. Un refugio tranquilo en pleno centro de Nerja.',
      nl: 'Een bed van twee meter breed, een balkon met zijdelings zeezicht en het strand op zo’n 200 meter. Een rustig plekje midden in Nerja.',
      sv: 'En två meter bred säng, en balkong med havsutsikt åt sidan och bara runt 200 meter till stranden. En lugn plats mitt i Nerja.'
    },
    imageAlt: {
      en: 'Wide bed by the bedroom window at AMARA Playa in Nerja',
      de: 'Breites Bett am Schlafzimmerfenster in AMARA Playa in Nerja',
      es: 'Cama amplia junto a la ventana del dormitorio en AMARA Playa, Nerja',
      nl: 'Breed bed bij het slaapkamerraam in AMARA Playa in Nerja',
      sv: 'Bred säng vid sovrumsfönstret i AMARA Playa i Nerja'
    },
    exploreLabel: {
      en: 'Explore Playa',
      de: 'Playa entdecken',
      es: 'Explorar Playa',
      nl: 'Ontdek Playa',
      sv: 'Utforska Playa'
    }
  },
  {
    id: 'tarifa',
    token: 'tarifa',
    name: 'Family & Surf',
    subtitle: {
      en: 'Unforgettable sunsets over the Atlantic.',
      de: 'Unvergessliche Sonnenuntergänge über dem Atlantik.',
      es: 'Atardeceres inolvidables sobre el Atlántico.',
      nl: 'Onvergetelijke zonsondergangen boven de Atlantische Oceaan.',
      sv: 'Oförglömliga solnedgångar över Atlanten.'
    },
    desc: {
      en: 'Beach days together, sunsets from your private balcony and cosy winter evenings by the fire. There’s room for the two of you or your small family, with two bedrooms, two bathrooms, a shared pool and your own underground parking space.',
      de: 'Gemeinsame Strandtage, wunderschöne Sonnenuntergänge auf eurem privaten Balkon und im Winter gemütliche Abende am Kamin. Für euch zwei oder eure kleine Familie. Dazu gehören zwei Schlafzimmer, zwei Bäder, ein Gemeinschaftspool und ein eigener Tiefgaragenplatz.',
      es: 'Días de playa juntos, preciosas puestas de sol desde vuestro balcón privado y tardes de invierno junto a la chimenea. Para vosotros dos o vuestra pequeña familia, con dos dormitorios, dos baños, piscina comunitaria y plaza propia de garaje subterráneo.',
      nl: 'Samen naar het strand, prachtige zonsondergangen vanaf jullie privébalkon en ’s winters gezellige avonden bij de haard. Voor jullie twee of jullie kleine gezin, met twee slaapkamers, twee badkamers, een gedeeld zwembad en een eigen plek in de parkeergarage.',
      sv: 'Stranddagar tillsammans, vackra solnedgångar från er privata balkong och mysiga vinterkvällar framför brasan. För er två eller er lilla familj, med två sovrum, två badrum, gemensam pool och egen plats i garaget.'
    },
    imageAlt: {
      en: 'View towards the Atlantic from the private balcony at AMARA Family & Surf in Tarifa',
      de: 'Blick zum Atlantik vom privaten Balkon von AMARA Family & Surf in Tarifa',
      es: 'Vistas hacia el Atlántico desde el balcón privado de AMARA Family & Surf en Tarifa',
      nl: 'Uitzicht richting de Atlantische Oceaan vanaf het privébalkon van AMARA Family & Surf in Tarifa',
      sv: 'Utsikt mot Atlanten från den privata balkongen på AMARA Family & Surf i Tarifa'
    },
    exploreLabel: {
      en: 'Explore Family & Surf',
      de: 'Family & Surf entdecken',
      es: 'Explorar Family & Surf',
      nl: 'Ontdek Family & Surf',
      sv: 'Utforska Family & Surf'
    }
  }
];
/* =========================================================
   HERO PROOF STRIP
   Opening trust and booking signals. Detailed evidence and conditions stay in
   their later sections instead of repeating these summaries verbatim.
========================================================= */

export const cinematicHeroProofBooking: CopyRow = {
  en: `${hostTrustEvidence.travellerReviewAwards.count}× Booking.com Award`,
  de: `${hostTrustEvidence.travellerReviewAwards.count}× Booking.com Award`,
  es: `${hostTrustEvidence.travellerReviewAwards.count}× Booking.com Award`,
  nl: `${hostTrustEvidence.travellerReviewAwards.count}× Booking.com Award`,
  sv: `${hostTrustEvidence.travellerReviewAwards.count}× Booking.com Award`
};

export const cinematicHeroProofRating: CopyRow = {
  en: `${airbnbRatingLabel.en} · ${airbnbReviewEvidence.reviewCountLabel} Airbnb reviews`,
  de: `${airbnbRatingLabel.de} · ${airbnbReviewEvidence.reviewCountLabel} Airbnb-Bewertungen`,
  es: `${airbnbRatingLabel.es} · ${airbnbReviewEvidence.reviewCountLabel} reseñas en Airbnb`,
  nl: `${airbnbRatingLabel.nl} · ${airbnbReviewEvidence.reviewCountLabel} Airbnb-beoordelingen`,
  sv: `${airbnbRatingLabel.sv} · ${airbnbReviewEvidence.reviewCountLabel} Airbnb-omdömen`
};

/* =========================================================
   THREE DESTINATIONS
   The home weights the locations deliberately: four of the six stays
   are in Frigiliana, so Frigiliana leads this section.
========================================================= */

export const cinematicPlacesTitle: CopyRow = {
  en: 'Frigiliana, Nerja or Tarifa?',
  de: 'Frigiliana, Nerja oder Tarifa?',
  es: '¿Frigiliana, Nerja o Tarifa?',
  nl: 'Frigiliana, Nerja of Tarifa?',
  sv: 'Frigiliana, Nerja eller Tarifa?'
};

/** `{n}` is replaced with the number of stays actually registered for the place. */
export const cinematicPlacesCountLabel: CopyRow = {
  en: '{n} of six hideaways',
  de: '{n} von sechs Hideaways',
  es: '{n} de seis hideaways',
  nl: '{n} van zes hideaways',
  sv: '{n} av sex hideaways'
};

export interface CinematicPlaceDef {
  id: 'frigiliana' | 'nerja' | 'tarifa';
  /** Matches the `city` value carried by the vacation rental entities. */
  city: 'Frigiliana' | 'Nerja' | 'Tarifa';
  token: LinkToken;
  subtitle: CopyRow;
  character: CopyRow;
  /** Practical details from the existing location and stay content. */
  travel: CopyRow;
  ctaLabel: CopyRow;
}

export const cinematicPlaces: CinematicPlaceDef[] = [
  {
    id: 'frigiliana',
    city: 'Frigiliana',
    token: 'location_frigiliana',
    subtitle: {
      en: 'Andalusia with a charm all its own',
      de: 'Andalusien mit ganz besonderem Charme',
      es: 'Andalucía con un encanto especial',
      nl: 'Andalusië met een heel eigen charme',
      sv: 'Andalusien med en alldeles egen charm'
    },
    character: {
      en: 'Stroll together through the white lanes of the historic old town and stop for a meal at a little restaurant. From your private terrace at Lounis, Zaid or Maha you can look across the groves to the sea. Four of our individual hideaways are here at Casa AMARA.',
      de: 'Schlendert gemeinsam durch die weißen Gassen der historischen Altstadt und kehrt in kleinen Restaurants ein. Von eurer privaten Terrasse bei Lounis, Zaid oder Maha schaut ihr über die Plantagen bis zum Meer. Vier unserer individuellen Hideaways liegen hier in Casa AMARA.',
      es: 'Pasead juntos por las calles blancas del casco histórico y parad a comer en alguno de sus pequeños restaurantes. Desde vuestra terraza privada en Lounis, Zaid o Maha podéis mirar por encima de los cultivos hasta el mar. Cuatro de nuestros alojamientos con personalidad propia están aquí, en Casa AMARA.',
      nl: 'Slenter samen door de witte straatjes van de historische oude stad en schuif aan in een klein restaurant. Vanaf jullie privéterras bij Lounis, Zaid of Maha kijken jullie over de plantages tot aan zee. Vier van onze unieke hideaways liggen hier in Casa AMARA.',
      sv: 'Strosa tillsammans genom vita gränder i gamla stan och slå er ner på en liten restaurang. Från er privata terrass i Lounis, Zaid eller Maha ser ni ut över odlingarna ända till havet. Fyra av våra unika hideaways ligger här i Casa AMARA.'
    },
    travel: {
      en: 'Right in the old town · diagonally opposite San Antonio church',
      de: 'Mitten in der Altstadt · schräg gegenüber der Kirche San Antonio',
      es: 'En pleno casco antiguo · en diagonal frente a la iglesia de San Antonio',
      nl: 'Midden in de oude stad · schuin tegenover de San Antonio-kerk',
      sv: 'Mitt i gamla stan · snett emot San Antonio-kyrkan'
    },
    ctaLabel: {
      en: 'Frigiliana as a place to stay',
      de: 'Frigiliana',
      es: 'Frigiliana como lugar donde alojarse',
      nl: 'Frigiliana als plek om te verblijven',
      sv: 'Frigiliana som plats att bo på'
    }
  },
  {
    id: 'nerja',
    city: 'Nerja',
    token: 'location_nerja',
    subtitle: {
      en: 'Easy days by the Mediterranean',
      de: 'Schöne Tage am Mittelmeer',
      es: 'Días tranquilos junto al Mediterráneo',
      nl: 'Fijne dagen aan de Middellandse Zee',
      sv: 'Sköna dagar vid Medelhavet'
    },
    character: {
      en: 'Sleep in, walk down to the beach, find a little cove and spend the evening in one of the town’s many restaurants. Our AMARA Playa apartment is around 200 metres from Torrecilla beach.',
      de: 'Morgens ausschlafen, zu Fuß zum Strand gehen, kleine Buchten entdecken und den Abend in einem der vielen Restaurants verbringen. AMARA Playa liegt nur rund 200 Meter vom Strand Torrecilla entfernt.',
      es: 'Dormid hasta tarde, bajad andando a la playa, descubrid pequeñas calas y cenad en uno de los muchos restaurantes del pueblo. Nuestro apartamento AMARA Playa está a unos 200 metros de la playa de Torrecilla.',
      nl: 'Slaap uit, wandel naar het strand, ontdek kleine baaitjes en schuif ’s avonds aan in een van de vele restaurants. Ons appartement AMARA Playa ligt op zo’n 200 meter van het Torrecilla-strand.',
      sv: 'Sov ut, promenera till stranden, upptäck små badvikar och tillbringa kvällen på någon av stadens många restauranger. Vår lägenhet AMARA Playa ligger bara runt 200 meter från Torrecillastranden.'
    },
    travel: {
      en: 'Around 500 metres to the Balcón de Europa · fifth floor with a lift',
      de: 'Rund 500 Meter zum Balcón de Europa · fünfter Stock mit Aufzug',
      es: 'Unos 500 metros hasta el Balcón de Europa · quinta planta con ascensor',
      nl: 'Zo’n 500 meter naar het Balcón de Europa · vijfde verdieping met lift',
      sv: 'Runt 500 meter till Balcón de Europa · femte våningen med hiss'
    },
    ctaLabel: {
      en: 'Nerja as a place to stay',
      de: 'Nerja',
      es: 'Nerja como lugar donde alojarse',
      nl: 'Nerja als plek om te verblijven',
      sv: 'Nerja som plats att bo på'
    }
  },
  {
    id: 'tarifa',
    city: 'Tarifa',
    token: 'location_tarifa',
    subtitle: {
      en: 'Feel the freedom of the Atlantic together',
      de: 'Gemeinsam die Freiheit des Atlantiks erleben',
      es: 'Vivid juntos la libertad del Atlántico',
      nl: 'Ervaar samen de vrijheid van de Atlantische Oceaan',
      sv: 'Upplev friheten vid Atlanten tillsammans'
    },
    character: {
      en: 'Miles of beach, adventures on the water together and beautiful sunsets where the Atlantic meets the Mediterranean. AMARA Family & Surf, our two-storey penthouse, is your base for active days and cosy evenings by the Atlantic.',
      de: 'Kilometerlange Strände, gemeinsame Abenteuer auf dem Wasser und wunderschöne Sonnenuntergänge, wo Atlantik und Mittelmeer aufeinandertreffen. Unser zweistöckiges Penthouse AMARA Family & Surf ist euer Ausgangspunkt für aktive Tage und gemütliche Abende am Atlantik.',
      es: 'Kilómetros de playa, aventuras juntos en el agua y puestas de sol preciosas donde el Atlántico se encuentra con el Mediterráneo. Nuestro ático de dos plantas, AMARA Family & Surf, es vuestro punto de partida para días activos y veladas tranquilas junto al Atlántico.',
      nl: 'Kilometers strand, samen het water op en prachtige zonsondergangen waar de Atlantische Oceaan en de Middellandse Zee samenkomen. Ons penthouse AMARA Family & Surf heeft twee verdiepingen en is jullie uitvalsbasis voor actieve dagen en gezellige avonden aan de Atlantische kust.',
      sv: 'Kilometerlånga stränder, gemensamma äventyr på vattnet och vackra solnedgångar där Atlanten möter Medelhavet. Vår taklägenhet AMARA Family & Surf har två plan och är er utgångspunkt för aktiva dagar och mysiga kvällar vid Atlanten.'
    },
    travel: {
      en: '10–15 minutes on foot to the old town · around 500 metres to Los Lances beach · great for kitesurfing in the low season',
      de: '10–15 Gehminuten zur Altstadt · rund 500 Meter zum Strand Los Lances · ideal zum Kiten in der Nebensaison',
      es: '10–15 minutos a pie al casco antiguo · unos 500 metros a la playa de Los Lances · ideal para el kitesurf en temporada baja',
      nl: '10–15 minuten lopen naar de oude stad · zo’n 500 meter naar het strand van Los Lances · ideaal om te kitesurfen in het laagseizoen',
      sv: '10–15 minuters promenad till gamla stan · cirka 500 meter till stranden Los Lances · perfekt för kitesurfing under lågsäsong'
    },
    ctaLabel: {
      en: 'Tarifa as a place to stay',
      de: 'Tarifa',
      es: 'Tarifa como lugar donde alojarse',
      nl: 'Tarifa als plek om te verblijven',
      sv: 'Tarifa som plats att bo på'
    }
  }
];

/* =========================================================
   NERJA / FRIGILIANA BRIDGE
   Most arriving search interest names Nerja, while four of the six
   stays are in Frigiliana. This band exists to close that gap
   honestly instead of leaving the two locations as parallel silos.
========================================================= */

export const cinematicBridgeEyebrow: CopyRow = {
  en: 'Nerja or Frigiliana?',
  de: 'Nerja oder Frigiliana?',
  es: '¿Nerja o Frigiliana?',
  nl: 'Nerja of Frigiliana?',
  sv: 'Nerja eller Frigiliana?'
};

/**
 * Ten, not fifteen: the drive between Nerja and Frigiliana is the low end of
 * the drive the places band now states for both directions.
 */
export const cinematicBridgeTitle: CopyRow = {
  en: 'Ten minutes apart, and two quite different holidays.',
  de: 'Zehn Minuten auseinander – und zwei ziemlich verschiedene Urlaube.',
  es: 'A diez minutos el uno del otro, y dos vacaciones bastante distintas.',
  nl: 'Tien minuten uit elkaar, en twee heel verschillende vakanties.',
  sv: 'Tio minuter isär – och två ganska olika semestrar.'
};

export const cinematicBridgeBody: CopyRow = {
  en: 'Nerja puts the sea on your doorstep, with a promenade and everything open the whole year. Frigiliana gives you a village that goes quiet after dinner, a view across the plantations and a short drive to those same beaches. Plenty of guests come for one and spend their evenings in the other.',
  de: 'Nerja legt euch das Meer vor die Tür, mit Promenade und ganzjährig geöffneten Adressen. Frigiliana gibt euch ein Dorf, das nach dem Abendessen still wird, den Blick über die Plantagen und eine kurze Fahrt zu genau diesen Stränden. Viele Gäste kommen wegen des einen und verbringen die Abende im anderen.',
  es: 'Nerja os pone el mar en la puerta, con paseo marítimo y todo abierto durante todo el año. Frigiliana os da un pueblo que se queda en silencio después de cenar, vistas sobre los cultivos y un trayecto corto hasta esas mismas playas. Muchos huéspedes vienen por uno y acaban pasando las tardes en el otro.',
  nl: 'Nerja legt de zee voor jullie deur, met een boulevard en het hele jaar alles open. Frigiliana geeft jullie een dorp dat na het eten stil wordt, uitzicht over de plantages en een korte rit naar diezelfde stranden. Veel gasten komen voor het een en brengen hun avonden door in het ander.',
  sv: 'Nerja lägger havet utanför dörren, med strandpromenad och allt öppet året om. Frigiliana ger er en by som tystnar efter middagen, utsikt över odlingarna och en kort körtur till samma stränder. Många gäster kommer för det ena och tillbringar kvällarna i det andra.'
};

/**
 * Verbatim guest review, German original. Translations are marked as such in
 * the other locales: a citation is never re-authored as if the guest had said
 * it in that language.
 */
export const cinematicBridgeQuote: CopyRow = {
  en: 'We had actually planned to spend most of our time in Nerja (we had a rental car), but in the end we were mostly in Frigiliana in the evenings for dinner, because it is simply so beautiful there.',
  de: 'Wir hatten eigentlich geplant, die meiste Zeit in Nerja zu verbringen (wir hatten ein Mietauto), aber waren dann doch vor allem abends zum Essen in Frigiliana, weil es einfach so schön dort ist.',
  es: 'En realidad habíamos planeado pasar la mayor parte del tiempo en Nerja (teníamos coche de alquiler), pero al final cenábamos sobre todo en Frigiliana, porque sencillamente es preciosa.',
  nl: 'We waren eigenlijk van plan het grootste deel van de tijd in Nerja door te brengen (we hadden een huurauto), maar uiteindelijk waren we ’s avonds vooral in Frigiliana om te eten, omdat het daar gewoon zo mooi is.',
  sv: 'Vi hade egentligen planerat att tillbringa största delen av tiden i Nerja (vi hade hyrbil), men till slut var vi mest i Frigiliana på kvällarna för att äta, för det är helt enkelt så vackert där.'
};

export const cinematicBridgeQuoteAttribution: CopyRow = {
  en: 'Vivian · Airbnb review, August 2026',
  de: 'Vivian · Airbnb-Bewertung, August 2026',
  es: 'Vivian · reseña en Airbnb, agosto de 2026',
  nl: 'Vivian · Airbnb-beoordeling, augustus 2026',
  sv: 'Vivian · Airbnb-omdöme, augusti 2026'
};

export const cinematicBridgeCtaLabel: CopyRow = {
  en: 'Compare Nerja and Frigiliana',
  de: 'Nerja und Frigiliana vergleichen',
  es: 'Comparar Nerja y Frigiliana',
  nl: 'Nerja en Frigiliana vergelijken',
  sv: 'Jämför Nerja och Frigiliana'
};

/** Shown with a translated citation so the provenance stays visible. */
export const cinematicQuoteTranslationNote: CopyRow = {
  en: 'Translated from the German original.',
  de: 'Im deutschen Original.',
  es: 'Traducido del original en alemán.',
  nl: 'Vertaald uit het Duitse origineel.',
  sv: 'Översatt från det tyska originalet.'
};

/* =========================================================
   COLLECTION CARD FACTS
   Interior and terrace areas come from the rental entities, so the
   four Frigiliana stays finally read as four different places.
========================================================= */

export const cinematicFactInteriorLabel: CopyRow = {
  en: 'Interior',
  de: 'Wohnfläche',
  es: 'Superficie',
  nl: 'Woonoppervlak',
  sv: 'Boyta'
};

export const cinematicFactTerraceLabel: CopyRow = {
  en: 'Terrace',
  de: 'Terrasse',
  es: 'Terraza',
  nl: 'Terras',
  sv: 'Terrass'
};

export const cinematicCollectionCtaLabel: CopyRow = {
  en: 'Compare all six side by side',
  de: 'Alle sechs im Vergleich',
  es: 'Comparar los seis',
  nl: 'Alle zes vergelijken',
  sv: 'Jämför alla sex'
};

/* =========================================================
   DIRECT BOOKING
   The reason to book here rather than through a platform. The claims
   themselves are owned by directBookingBenefitsContent.ts.
========================================================= */

export const cinematicDirectEyebrow: CopyRow = {
  en: 'Booking direct with AMARA',
  de: 'Direkt bei AMARA buchen',
  es: 'Reservar directamente con AMARA',
  nl: 'Direct boeken bij AMARA',
  sv: 'Boka direkt hos AMARA'
};

export const cinematicDirectTitle: CopyRow = {
  en: 'Book here and speak directly with us.',
  de: 'Hier buchen und bei Fragen direkt mit uns sprechen.',
  es: 'Reservad aquí y hablad directamente con nosotros.',
  nl: 'Boek hier en spreek rechtstreeks met ons.',
  sv: 'Boka här och prata direkt med oss.'
};

export const cinematicDirectCtaLabel: CopyRow = {
  en: 'More about booking direct',
  de: 'Mehr zur Direktbuchung',
  es: 'Más sobre la reserva directa',
  nl: 'Meer over direct boeken',
  sv: 'Mer om direktbokning'
};

/* =========================================================
   POSITIONING
========================================================= */

export const cinematicHoneymoonTitle: CopyRow = {
  en: 'Sometimes you just need somewhere special for two.',
  de: 'Manchmal braucht es einen besonderen Ort für zwei.',
  es: 'A veces hace falta un lugar especial para dos.',
  nl: 'Soms hebben jullie gewoon een bijzondere plek voor twee nodig.',
  sv: 'Ibland behövs en speciell plats för två.'
};

export const cinematicHoneymoonBody: CopyRow = {
  en: 'For a honeymoon, a wedding anniversary or just a few days to yourselves, discover our Romantic Hideaways in Andalusia.',
  de: 'Ob Flitterwochen, Hochzeitstag oder einfach ein paar Tage nur für euch – entdeckt unsere Romantic Hideaways in Andalusien.',
  es: 'Para vuestra luna de miel, vuestro aniversario de boda o unos días solo para vosotros, descubrid nuestros Romantic Hideaways en Andalucía.',
  nl: 'Voor jullie huwelijksreis, trouwdag of gewoon een paar dagen samen. Ontdek onze Romantic Hideaways in Andalusië.',
  sv: 'För er smekmånad, bröllopsdag eller bara några dagar för er själva. Upptäck våra Romantic Hideaways i Andalusien.'
};

export const cinematicHoneymoonCtaLabel: CopyRow = {
  en: 'Honeymoon in Andalusia',
  de: 'Flitterwochen in Andalusien',
  es: 'Luna de miel en Andalucía',
  nl: 'Huwelijksreis in Andalusië',
  sv: 'Smekmånad i Andalusien'
};

/* =========================================================
   HOST
   The brand leads; the host appears at avatar scale with a route
   to the full story on the about page.
========================================================= */

export const cinematicHostMessage: CopyRow = {
  en: 'For me, the loveliest places to stay are the ones where you’re happy to spend time. Somewhere with character, where you can feel at home, switch off together and enjoy a few days away.',
  de: 'Für mich sind die schönsten Unterkünfte diejenigen, in denen man gerne seine Zeit verbringt. Ein Ort mit Charakter, an dem ihr euch wohlfühlt, gemeinsam abschalten und ein paar schöne Tage genießen könnt.',
  es: 'Para mí, los mejores alojamientos son aquellos en los que apetece quedarse. Un lugar con carácter, donde os sintáis a gusto, desconectéis juntos y disfrutéis de unos días de descanso.',
  nl: 'Voor mij zijn de fijnste verblijven plekken waar jullie graag tijd doorbrengen. Een plek met karakter waar jullie je thuis voelen, samen kunnen ontspannen en een paar mooie dagen kunnen genieten.',
  sv: 'För mig är de finaste boendena de där man gärna vill stanna kvar. En plats med karaktär där ni trivs, kan koppla av tillsammans och njuta av några fina dagar.'
};

export const cinematicHostClosing: CopyRow = {
  en: 'I look forward to welcoming you to AMARA.',
  de: 'Ich freue mich, euch bei AMARA willkommen zu heißen.',
  es: 'Me hace ilusión daros la bienvenida a AMARA.',
  nl: 'Ik kijk ernaar uit jullie bij AMARA te verwelkomen.',
  sv: 'Jag ser fram emot att välkomna er till AMARA.'
};

export const cinematicHostSignature: CopyRow = {
  en: 'Robert, your host',
  de: 'Robert – euer Gastgeber',
  es: 'Robert, vuestro anfitrión',
  nl: 'Robert, jullie gastheer',
  sv: 'Robert, er värd'
};

export const cinematicHostLabel: CopyRow = {
  en: 'About AMARA ❤︎ and your host',
  de: 'Über AMARA ❤︎ und euren Gastgeber',
  es: 'Sobre AMARA ❤︎ y vuestro anfitrión',
  nl: 'Over AMARA ❤︎ en jullie gastheer',
  sv: 'Om AMARA ❤︎ och er värd'
};

export const cinematicHostAvatarAlt: CopyRow = {
  en: 'Robert, host of the AMARA stays in Andalusia',
  de: 'Robert, Gastgeber der AMARA-Unterkünfte in Andalusien',
  es: 'Robert, anfitrión de los alojamientos AMARA en Andalucía',
  nl: 'Robert, gastheer van de AMARA-verblijven in Andalusië',
  sv: 'Robert, värd för AMARA-boendena i Andalusien'
};

/* =========================================================
   CARD FACTS
   The card carries the same three dimensions for every stay, so a reader can
   compare them. An earlier version showed a ranked selection of amenity flags
   instead, which quietly lied: four stays have an underfloor-heated bathroom,
   only one had room to say so, and its neighbours read as if they did not.
   A missing measurement cannot mislead the same way — no terrace figure means
   no terrace, which is true. The romance is argued on the rental pages, which
   already carry the hammock, the outdoor shower and the historic well.
========================================================= */

/**
 * Screen-reader names for the three measurements. The glyph carries them
 * visually; without these the row would read as three bare numbers.
 */
export const cinematicFactOutdoorLabel: CopyRow = {
  en: 'Outdoor area',
  de: 'Außenbereich',
  es: 'Zona exterior',
  nl: 'Buitenruimte',
  sv: 'Uteplats'
};

export const cinematicFactBedLabel: CopyRow = {
  en: 'Bed',
  de: 'Bett',
  es: 'Cama',
  nl: 'Bed',
  sv: 'Säng'
};

export const cinematicFactBalconyLabel: CopyRow = {
  en: 'Balcony',
  de: 'Balkon',
  es: 'Balcón',
  nl: 'Balkon',
  sv: 'Balkong'
};

/** Splits the indicative price so the amount reads and the rest recedes. */
export const cinematicPriceFromLabel: CopyRow = {
  en: 'from',
  de: 'ab',
  es: 'desde',
  nl: 'vanaf',
  sv: 'från'
};

/** Set solid against the amount: "90 €/Nacht". */
export const cinematicPriceUnitLabel: CopyRow = {
  en: '/night',
  de: '/Nacht',
  es: '/noche',
  nl: '/nacht',
  sv: '/natt'
};

/* =========================================================
   POSITIONING PROOF
   "Romantic Hideaways" was asserted on the home and evidenced nowhere. These
   lines carry the claim. They name the stays rather than counting them: the
   page already had three "{n} of six" labels in the places band, and stating
   the proof as three more fractions turned the brand statement into
   arithmetic. The names are derived from the verified amenity flags, so the
   proof still cannot drift away from the product.
========================================================= */

/** Joins the final two names in a list: "Lounis, Zaid and Maha". */
export const cinematicListConjunction: CopyRow = {
  en: 'and',
  de: 'und',
  es: 'y',
  nl: 'en',
  sv: 'och'
};

export const cinematicPositioningLabel: CopyRow = {
  en: 'Why hideaways',
  de: 'Warum Hideaways',
  es: 'Por qué hideaways',
  nl: 'Waarom hideaways',
  sv: 'Därför hideaways'
};

export const cinematicPositioningTerraces: CopyRow = {
  en: '{stays}: a private terrace with a hammock, two loungers and an outdoor shower',
  de: '{stays}: private Terrasse mit Hängematte, zwei Liegen und Außendusche',
  es: '{stays}: terraza privada con hamaca, dos tumbonas y ducha exterior',
  nl: '{stays}: een privéterras met hangmat, twee ligbedden en buitendouche',
  sv: '{stays}: privat terrass med hängmatta, två solsängar och utomhusdusch'
};

export const cinematicPositioningStoves: CopyRow = {
  en: 'A stove for the cooler months in {stays}',
  de: 'Kaminofen für die kühlen Monate in {stays}',
  es: 'Estufa para los meses fríos en {stays}',
  nl: 'Een kachel voor de koelere maanden in {stays}',
  sv: 'Kamin för de svalare månaderna i {stays}'
};

export const cinematicPositioningEntrances: CopyRow = {
  en: 'Every stay has its own entrance and self check-in — no reception, no shared corridor',
  de: 'Überall eigener Eingang und Self-Check-in – keine Rezeption, kein geteilter Flur',
  es: 'En todos, entrada propia y check-in autónomo: sin recepción ni pasillos compartidos',
  nl: 'Overal een eigen ingang en self-check-in – geen receptie, geen gedeelde gang',
  sv: 'Överallt egen ingång och self check-in – ingen reception, ingen delad korridor'
};
