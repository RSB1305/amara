import { resolveLocale, type LocalizedText, type LocalizedTextList } from '../types/content';
import type { LinkToken } from '../lib/linkResolver';
import { getLocationGuideTopicLabels } from '../lib/location/locationGuideTopics';
import type { LocationGuideIconName } from '../components/location/locationGuideIconContract';
import type { AmaraAuthoringSeo, AmaraLanguage } from '../types/seo';

export type DailyLifeDestination = 'frigiliana' | 'nerja' | 'tarifa';
export type DailyLifeTopic = 'shopping-markets' | 'health-emergency';

interface ContextBlock { eyebrow: string; title: string; paragraphs: string[] }
export interface DailyLifeGuideSection {
  id: DailyLifeTopic;
  eyebrow: string;
  title: string;
  intro: string[];
  /** Flattened compatibility view for authority-family characterization tooling. */
  paragraphs: string[];
  localContext: ContextBlock;
  amaraContext: ContextBlock;
  guestGuideNote?: string;
}
export interface DailyLifeGuideLocale {
  navLabel: string;
  hero: { eyebrow: string; title: string; subtitle?: string; standfirst: string; note: string; updated: string };
  /** At-a-glance tile beside the H1: a short takeaway plus the fact rows. */
  summary: { eyebrow: string; body: string };
  facts: Array<{ label: string; value: string }>;
  factIcons: LocationGuideIconName[];
  sections: DailyLifeGuideSection[];
  mobilitySummary: string;
  related?: { eyebrow: string; title: string; links: Array<{ token: LinkToken; label: string; text: string }> };
  sources: { eyebrow: string; title: string; intro: string; checked: string; links: Array<{ label: string; text: string; href: string }> };
  closing: { eyebrow: string; title: string; body: string; availabilityLabel: string; locationLabel: string };
}

const article = {
  datePublished: '2026-08-13', dateModified: '2026-08-22',
  authorName: 'Robert Sebastian Böhmer', authorType: 'Person' as const, authorRoute: 'about'
};
const seoDescriptions: Record<DailyLifeTopic, Record<AmaraLanguage, (place: string) => string>> = {
  'shopping-markets': {
    en: (p) => `Our host guide to supermarkets and everyday shopping in ${p}, with practical routes from an AMARA stay.`,
    de: (p) => `Unser Gastgeberguide zu Supermärkten und Einkaufen in ${p} – mit praktischen Wegen von AMARA aus.`,
    es: (p) => `Nuestra guía como anfitriones sobre supermercados y compras en ${p}, con rutas prácticas desde AMARA.`,
    nl: (p) => `Onze gastheergids voor supermarkten en boodschappen in ${p}, met praktische routes vanaf AMARA.`,
    sv: (p) => `Vår värdguide till matbutiker och inköp i ${p}, med praktiska vägar från AMARA.`
  },
  'health-emergency': {
    en: (p) => `Pharmacies, public healthcare and emergency routes in ${p}, clearly explained for an AMARA stay.`,
    de: (p) => `Apotheken, öffentliche medizinische Versorgung und Notfallwege in ${p} – klar für euren Aufenthalt bei AMARA erklärt.`,
    es: (p) => `Farmacias, atención sanitaria pública y vías de emergencia en ${p}, explicadas para vuestra estancia en AMARA.`,
    nl: (p) => `Apotheken, openbare zorg en noodroutes in ${p}, helder uitgelegd voor jullie verblijf bij AMARA.`,
    sv: (p) => `Apotek, offentlig vård och akutvägar i ${p}, tydligt förklarade för er vistelse på AMARA.`
  }
};
const titlePrepositions: Record<AmaraLanguage, string> = { en: 'in', de: 'in', es: 'en', nl: 'in', sv: 'i' };
const seoTitle = (topic: DailyLifeTopic, lang: AmaraLanguage, place: string) =>
  `${getLocationGuideTopicLabels(lang)[topic]} ${titlePrepositions[lang]} ${place}`;

function makeSeo(destination: DailyLifeDestination, place: string, topic: DailyLifeTopic): AmaraAuthoringSeo {
  return {
    version: `2026-09-02-${destination}-${topic}-v4.0`, pageType: 'A', entityKey: 'amara-brand', article: { ...article, dateModified: '2026-09-02' },
    languages: Object.fromEntries((['en', 'de', 'es', 'nl', 'sv'] as AmaraLanguage[]).map((lang) => [
      lang, { title: seoTitle(topic, lang, place), description: seoDescriptions[topic][lang](place), robots: 'index, follow', canonical: 'auto' }
    ])) as AmaraAuthoringSeo['languages']
  };
}
export const dailyLifeGuideSeo: Record<DailyLifeDestination, Record<DailyLifeTopic, AmaraAuthoringSeo>> = {
  frigiliana: { 'shopping-markets': makeSeo('frigiliana', 'Frigiliana', 'shopping-markets'), 'health-emergency': makeSeo('frigiliana', 'Frigiliana', 'health-emergency') },
  nerja: { 'shopping-markets': makeSeo('nerja', 'Nerja', 'shopping-markets'), 'health-emergency': makeSeo('nerja', 'Nerja', 'health-emergency') },
  tarifa: { 'shopping-markets': makeSeo('tarifa', 'Tarifa', 'shopping-markets'), 'health-emergency': makeSeo('tarifa', 'Tarifa', 'health-emergency') }
};

const urls = {
  emergency: 'https://www.sspa.juntadeandalucia.es/servicioandaluzdesalud/emergencias061/ciudadania/atencion-a-la-ciudadania',
  frigilianaShopping: 'https://www.eroski.es/localizador-de-tiendas/supermercado/malaga/frigiliana/eroskicity-frigiliana/',
  frigilianaHealth: 'https://www.sspa.juntadeandalucia.es/servicioandaluzdesalud/el-sas/servicios-y-centros/informacion-por-centros/23954',
  nerjaShopping: 'https://www.aldi.es/encuentra-tu-supermercado/nerja/avenida-alcalde-antonio-villasclaras-5/4374698.html',
  nerjaHealth: 'https://www.sspa.juntadeandalucia.es/servicioandaluzdesalud/el-sas/servicios-y-centros/informacion-por-centros/24887',
  tarifaShopping: 'https://www.dia.es/tiendas/buscador-tiendas/cadiz/tarifa',
  tarifaHealth: 'https://www.sspa.juntadeandalucia.es/servicioandaluzdesalud/el-sas/servicios-y-centros/informacion-por-centros/24526'
};
const relatedTokens: Record<DailyLifeDestination, [LinkToken, LinkToken, LinkToken]> = {
  frigiliana: ['frigiliana_food_authority', 'frigiliana_market', 'frigiliana_experience_hub'],
  nerja: ['nerja_food_authority', 'nerja_experience_hub', 'nerja_beaches_authority'],
  tarifa: ['tarifa_food_evening_life', 'tarifa_experience_hub', 'tarifa_beaches_authority']
};

const l = (en: string, de: string, es: string, nl: string, sv: string): LocalizedText =>
  ({ en, de, es, nl, sv });

const lp = (en: string[], de: string[], es: string[], nl: string[], sv: string[]): LocalizedTextList =>
  ({ en, de, es, nl, sv });

const labels = {
  healthClosingTitle: l(
    'Need directions to a pharmacy?',
    'Fragen zum Weg zur Apotheke?',
    '¿Buscáis una farmacia o el centro de salud?',
    'Zoeken jullie een apotheek of gezondheidscentrum?',
    'Behöver ni hjälp att hitta till apoteket?'
  ),
  healthClosingBody: l(
    'If you need help finding a pharmacy or health centre, message us on WhatsApp. In an emergency, call 112.',
    'Wenn ihr wissen möchtet, wo die nächste Apotheke oder das Gesundheitszentrum ist, helfen wir euch gern per WhatsApp. In einem Notfall ruft ihr 112 an.',
    'Si necesitáis indicaciones para llegar, escribidnos por WhatsApp. En caso de emergencia, llamad al 112.',
    'Stuur ons gerust een WhatsApp-bericht als jullie de weg zoeken. Bel bij een noodgeval 112.',
    'Skriv gärna till oss på WhatsApp om ni söker en vårdcentral eller ett apotek. Ring 112 vid en nödsituation.'
  ),
  nav: l(
    'Daily life & essentials',
    'Alltag & Versorgung',
    'Vida diaria y servicios',
    'Dagelijks leven & voorzieningen',
    'Vardag & service'
  ),
  host: l(
    'From our door',
    'Von unserer Haustür',
    'Desde nuestra puerta',
    'Vanaf onze voordeur',
    'Från vår port'
  ),
  shop: l(
    'Groceries & self-catering',
    'Einkaufen & Selbstversorgung',
    'Compras y cocina propia',
    'Boodschappen & zelf koken',
    'Matinköp & självhushåll'
  ),
  health: l(
    'Pharmacy & medical help',
    'Apotheke & medizinische Hilfe',
    'Farmacia y asistencia médica',
    'Apotheek & medische hulp',
    'Apotek & medicinsk hjälp'
  ),
  good: l('Good to know', 'Gut zu wissen', 'Conviene saberlo', 'Goed om te weten', 'Bra att veta'),
  guide: l(
    'Detailed and current information on this is available to our booked guests in the guest guide.',
    'Ausführliche und aktuelle Informationen hierzu stellen wir unseren gebuchten Gästen im Gästeguide zur Verfügung.',
    'La información detallada y actual sobre esto la ponemos a disposición de nuestros huéspedes con reserva en la guía del huésped.',
    'Uitgebreide en actuele informatie hierover stellen we onze geboekte gasten in de gastengids ter beschikking.',
    'Utförlig och aktuell information om detta finns för våra bokade gäster i gästguiden.'
  ),
  medicalGuide: l(
    'The guest guide contains the address of your accommodation and phone and map links for your stay.',
    'Im Gästeguide findet ihr die Adresse eurer Unterkunft sowie Telefon- und Kartenlinks für euren Aufenthalt.',
    'En la guía del huésped tenéis la dirección de vuestro alojamiento y los enlaces de teléfono y mapa para vuestra estancia.',
    'In de gastengids staan het adres van jullie verblijf en de telefoon- en kaartlinks voor jullie verblijf.',
    'I gästguiden finns adressen till ert boende och telefon- och kartlänkar för vistelsen.'
  ),
  note: l(
    'For Sundays and holidays, look up the hours for the shop you are going to.',
    'Für Sonntage und Feiertage gelten die Öffnungszeiten der jeweiligen Filiale.',
    'Para domingos y festivos, mirad el horario del comercio concreto.',
    'Bekijk voor zon- en feestdagen de tijden van de winkel waar jullie heen willen.',
    'På söndagar och helgdagar, titta på tiderna för just er butik.'
  ),
  updated: l(
    'As of October 2026',
    'Stand Oktober 2026',
    'Actualizado en octubre de 2026',
    'Stand oktober 2026',
    'Uppdaterad oktober 2026'
  ),
  related: l('Keep reading', 'Weiterlesen', 'Seguir leyendo', 'Verder lezen', 'Läs vidare'),
  relatedTitle: l(
    'Eating out, markets and what else there is',
    'Essen gehen, Märkte und was es sonst gibt',
    'Comer fuera, mercados y qué más hay',
    'Uit eten, markten en wat er verder is',
    'Äta ute, marknader och vad mer som finns'
  ),
  food: l(
    'Food, breakfast & evenings',
    'Essen, Frühstück & Abende',
    'Comer, desayunar y salir',
    'Eten, ontbijten & uitgaan',
    'Mat, frukost & kvällar'
  ),
  foodText: l(
    'Discover where we like to eat, linger and start the day.',
    'Entdeckt die Orte, an denen wir selbst gerne essen und in den Tag starten.',
    'Descubrid dónde nos gusta comer y empezar el día.',
    'Ontdek waar wij graag eten en de dag beginnen.',
    'Upptäck var vi gärna äter och börjar dagen.'
  ),
  discover: l(
    'Markets & experiences',
    'Märkte & Erlebnisse',
    'Mercados y experiencias',
    'Markten & belevenissen',
    'Marknader & upplevelser'
  ),
  discoverText: l(
    'Weekly markets are an experience, not a supermarket substitute.',
    'Wochenmärkte sind ein Erlebnis und kein Ersatz für den Supermarkt.',
    'Los mercadillos son una experiencia, no sustituyen al supermercado.',
    'Weekmarkten zijn een belevenis, geen vervanging voor de supermarkt.',
    'Veckomarknader är en upplevelse, inte en ersättning för mataffären.'
  ),
  more: l(
    'More holiday ideas',
    'Mehr Urlaubsideen',
    'Más ideas de vacaciones',
    'Meer vakantie-ideeën',
    'Fler semesteridéer'
  ),
  moreText: l(
    'Continue with beaches and local experiences.',
    'Weiter zu Stränden und lokalen Erlebnissen.',
    'Continuad con playas y experiencias locales.',
    'Ga verder naar stranden en lokale belevenissen.',
    'Fortsätt till stränder och lokala upplevelser.'
  ),
  source: l('Explore further', 'Mehr erfahren', 'Explorar más', 'Meer ontdekken', 'Utforska mer'),
  sourceTitle: l(
    'Where the details come from',
    'Woher die Angaben kommen',
    'De dónde salen los datos',
    'Waar de gegevens vandaan komen',
    'Var uppgifterna kommer ifrån'
  ),
  sourceIntro: l(
    'Routes and tips come from us, addresses and numbers from operators and authorities.',
    'Wege und Tipps kommen von uns, Adressen und Nummern von Betreibern und Behörden.',
    'Los caminos y consejos son nuestros, las direcciones y números de operadores y administraciones.',
    'Wegen en tips komen van ons, adressen en nummers van exploitanten en overheden.',
    'Vägar och tips kommer från oss, adresser och nummer från operatörer och myndigheter.'
  ),
  checked: l(
    'As of October 2026',
    'Stand Oktober 2026',
    'Actualizado en octubre de 2026',
    'Stand oktober 2026',
    'Uppdaterad oktober 2026'
  ),
  closing: l(
    'Your holiday, your rhythm',
    'Euer Urlaub, euer Rhythmus',
    'Vuestras vacaciones, vuestro ritmo',
    'Jullie vakantie, jullie ritme',
    'Er semester, er rytm'
  ),
  closingTitle: l(
    'Cook one evening, eat out the next',
    'Einen Abend kochen, den nächsten essen gehen',
    'Una noche cocináis, la siguiente salís',
    'De ene avond koken, de volgende uit eten',
    'Laga mat en kväll, ät ute nästa'
  ),
  closingBody: l(
    'Breakfast on the terrace or balcony, lunch at a chiringuito or dinner in town: **you choose what feels right that day**.',
    'Frühstück auf Terrasse oder Balkon, Mittagessen im Chiringuito oder ein Abend im Ort: **Ihr entscheidet, was an diesem Tag zu euch passt**.',
    'Desayunar en la terraza o el balcón, comer en un chiringuito o salir a cenar: **vosotros decidís qué os apetece ese día**.',
    'Ontbijten op het terras of balkon, lunchen bij een chiringuito of uit eten: **jullie kiezen waar die dag behoefte aan is**.',
    'Frukost på terrassen eller balkongen, lunch på en chiringuito eller middag på stan: **ni väljer vad som känns rätt just den dagen**.'
  ),
  availability: l(
    'Check availability',
    'Verfügbarkeit prüfen',
    'Comprobar disponibilidad',
    'Beschikbaarheid bekijken',
    'Kontrollera tillgänglighet'
  ),
  location: l(
    'Explore the location',
    'Den Standort entdecken',
    'Descubrir el destino',
    'Ontdek de locatie',
    'Upptäck platsen'
  ),
  onThisPage: l(
    'On this page',
    'Auf dieser Seite',
    'En esta página',
    'Op deze pagina',
    'På den här sidan'
  )
} as const;

interface RawSection { title: string; intro: string[]; localTitle: string; local: string[]; amaraTitle: string; amara: string[] }
interface RawLocale {
  title: string; standfirst: string; facts: string[]; factLabels: string[];
  shop: RawSection; health: RawSection; good: RawSection; mobility: string;
}

const raw = {
  frigiliana: {
    title: l(
      'The freedom to enjoy Frigiliana your way',
      'Die Freiheit, Frigiliana auf eure Art zu genießen',
      'La libertad de disfrutar Frigiliana a vuestra manera',
      'De vrijheid om Frigiliana op jullie manier te beleven',
      'Friheten att njuta av Frigiliana på ert sätt'
    ),
    standfirst: l(
      'From our green door at Casa AMARA, turn right and it’s only a few steps to Silvia for milk or something for dinner. For bread, follow Calle Real to Panadería Manolo. The walk from our door takes about four minutes on streets without steps. For a larger shop there’s EROSKI/city in the newer part of Frigiliana, or you can stock up in Nerja on your way up from the coast.',
      'Von unserer grünen Haustür in Casa AMARA geht ihr nach rechts und seid wenige Schritte später bei Silvia. Dort bekommt ihr Milch oder etwas fürs Abendessen. Für Brot geht ihr über die Calle Real zur Panadería Manolo, etwa vier Minuten zu Fuß ab unserer Haustür und ohne weitere Stufen. Für einen größeren Einkauf gibt es EROSKI/city im neueren Teil von Frigiliana. Kommt ihr von der Küste, könnt ihr auch in Nerja einkaufen, bevor ihr ins Dorf hochfahrt.',
      'Desde nuestra puerta verde en Casa AMARA, girad a la derecha y a pocos pasos tenéis la tienda de Silvia para comprar leche o algo para cenar. Para el pan, seguid la calle Real hasta la Panadería Manolo. Desde nuestra puerta son unos cuatro minutos a pie, sin más escalones. Para una compra más grande está EROSKI/city en la parte nueva, o podéis comprar en Nerja antes de subir al pueblo.',
      'Ga vanaf onze groene voordeur bij Casa AMARA naar rechts. Een paar stappen verder halen jullie bij Silvia melk of iets voor het avondeten. Voor brood lopen jullie via Calle Real naar Panadería Manolo, ongeveer vier minuten vanaf onze deur en zonder verdere treden. Voor grotere boodschappen is er EROSKI/city in het nieuwere deel van Frigiliana. Komen jullie van de kust, dan kunnen jullie in Nerja inslaan voordat jullie naar het dorp rijden.',
      'Sväng höger utanför vår gröna port på Casa AMARA. Några steg bort kan ni köpa mjölk eller något till middagen hos Silvia. För bröd går ni längs Calle Real till Panadería Manolo, cirka fyra minuter från vår port utan fler trappsteg. För större inköp finns EROSKI/city i den nyare delen av Frigiliana. Kommer ni från kusten kan ni också handla i Nerja innan ni kör upp till byn.'
    ),
    factLabels: [
      l(
        'Closest shop',
        'Nächster Laden',
        'Tienda más cercana',
        'Dichtstbijzijnde winkel',
        'Närmaste butik'
      ),
      l('Our bakery', 'Unsere Bäckerei', 'Nuestra panadería', 'Onze bakker', 'Vårt bageri'),
      l(
        'Large arrival shop',
        'Großeinkauf bei Anreise',
        'Compra grande al llegar',
        'Grote boodschap bij aankomst',
        'Storhandling vid ankomst'
      ),
      l(
        'Public health centre',
        'Öffentliches Gesundheitszentrum',
        'Centro público de salud',
        'Openbaar gezondheidscentrum',
        'Offentlig vårdmottagning'
      )
    ],
    facts: [
      l(
        'Silvia, a few steps away',
        'Silvia, wenige Schritte entfernt',
        'Silvia, a pocos pasos',
        'Silvia, op een paar stappen',
        'Silvia, några steg bort'
      ),
      l(
        'Panadería Manolo',
        'Panadería Manolo',
        'Panadería Manolo',
        'Panadería Manolo',
        'Panadería Manolo'
      ),
      l(
        'Lidl in upper Nerja',
        'Lidl oben in Nerja',
        'Lidl en la parte alta de Nerja',
        'Lidl boven in Nerja',
        'Lidl högt upp i Nerja'
      ),
      l(
        'Village clinic and health centre in Nerja',
        'Arztpraxis im Ort, Gesundheitszentrum in Nerja',
        'Consultorio en Frigiliana, centro de salud en Nerja',
        'Huisartsenpraktijk in het dorp, gezondheidscentrum in Nerja',
        'Mottagning i byn, vårdcentral i Nerja'
      )
    ],
    shop: {
      title: l(
        'Eating out is part of the holiday. So is choosing not to.',
        'Essen gehen gehört zum Urlaub. Die Freiheit, es nicht zu müssen, auch.',
        'Salir a comer forma parte de las vacaciones. Poder elegir no hacerlo, también.',
        'Uit eten hoort bij vakantie. De vrijheid om dat niet te doen ook.',
        'Att äta ute hör till semestern. Friheten att låta bli också.'
      ),
      intro: lp(
        [
          'At Lounis, Zaid and Maha you have a full kitchen. Farah has a kitchenette for coffee and a small breakfast. A few things from the village are enough for a morning at home before you head out.'
        ],
        [
          'In Lounis, Zaid und Maha habt ihr eine voll ausgestattete Küche. In Farah gibt es eine Teeküche für Kaffee und ein kleines Frühstück. Mit ein paar Sachen aus dem Dorf könnt ihr euch daheim stärken, bevor ihr losgeht.'
        ],
        [
          'En Lounis, Zaid y Maha tenéis una cocina completa. Farah cuenta con una pequeña cocina para preparar café y un desayuno sencillo. Con unas compras del pueblo podéis desayunar en casa antes de salir.'
        ],
        [
          'Lounis, Zaid en Maha hebben een volledig uitgeruste keuken. In Farah is er een kitchenette voor koffie en een eenvoudig ontbijt. Met een paar boodschappen uit het dorp kunnen jullie thuis ontbijten voordat jullie op pad gaan.'
        ],
        [
          'I Lounis, Zaid och Maha har ni fullt utrustat kök. Farah har ett pentry för kaffe och en enkel frukost. Med några saker från byn kan ni äta hemma innan ni går ut.'
        ]
      ),
      localTitle: l(
        'Small shops cover normal holiday needs',
        'Kleine Geschäfte decken den normalen Urlaubsbedarf',
        'Las tiendas pequeñas cubren la compra normal',
        'Kleine winkels dekken normale vakantieboodschappen',
        'Små butiker täcker semesterbehovet'
      ),
      local: lp(
        [
          'Frigiliana has several food shops and EROSKI/city in the **newer part of the village**, with **García Berroa** another option. For regional products — miel de caña and Moscatel wine from the terreno — **Tienda Bodega El Lagar** on Calle Real is worth the stop. Nerja adds Lidl, Aldi and Mercadona for a larger shop.',
          'The hours differ from shop to shop on Sundays and holidays. If you arrive then, use the hours shown for the shop you are going to.'
        ],
        [
          'Frigiliana hat mehrere Lebensmittelgeschäfte und EROSKI/city im **neuen Ortsteil**, dazu **García Berroa** als weitere Adresse. Für regionale Produkte – Miel de caña und Moscatel-Wein vom terreno – lohnt die **Tienda Bodega El Lagar** an der Calle Real. Für einen größeren Einkauf ergänzt Nerja die Auswahl mit Lidl, Aldi und Mercadona.',
          'Sonntags und an Feiertagen gelten je nach Laden unterschiedliche Öffnungszeiten. Wenn ihr an einem solchen Tag ankommt, schaut vorher auf die Angaben der Filiale, zu der ihr fahren möchtet.'
        ],
        [
          'Frigiliana tiene varias tiendas y EROSKI/city en la **parte nueva del pueblo**, y **García Berroa** como otra opción. Para productos de la tierra —miel de caña y vino moscatel del terreno— merece la parada la **Tienda Bodega El Lagar**, en la calle Real. Nerja amplía la oferta con Lidl, Aldi y Mercadona.',
          'Los horarios cambian de una tienda a otra los domingos y festivos. Si llegáis uno de esos días, mirad antes el horario del comercio concreto.'
        ],
        [
          'Frigiliana heeft verschillende winkels en EROSKI/city in het **nieuwe deel van het dorp**, met **García Berroa** als extra optie. Voor streekproducten — miel de caña en moscatelwijn van de terreno — is **Tienda Bodega El Lagar** aan de Calle Real de moeite waard. Nerja geeft meer keuze met Lidl, Aldi en Mercadona.',
          'De openingstijden verschillen per winkel op zon- en feestdagen. Komen jullie op zo’n dag aan, kijk dan vooraf naar de tijden van de winkel waar jullie heen willen.'
        ],
        [
          'Frigiliana har flera butiker och EROSKI/city i den **nya delen av byn**, med **García Berroa** som ytterligare ett alternativ. För lokala produkter – miel de caña och moscatelvin från terreno – är **Tienda Bodega El Lagar** på Calle Real värt ett stopp. Nerja kompletterar med Lidl, Aldi och Mercadona.',
          'Öppettiderna skiljer sig mellan butikerna på söndagar och helgdagar. Kommer ni då, titta i förväg på tiderna för just den butik ni vill handla i.'
        ]
      ),
      amaraTitle: l(
        'For small things we walk; for the big shop we stop in Nerja',
        'Für Kleinigkeiten gehen wir zu Fuß, für den Großeinkauf nach Nerja',
        'Para lo pequeño vamos andando; para la compra grande, a Nerja',
        'Voor kleine boodschappen lopen we; voor de grote gaan we naar Nerja',
        'För småinköp går vi; för storhandling åker vi till Nerja'
      ),
      amara: lp(
        [
          'After buying bread or something for the fridge, you can get back along the lower lanes of the village. From Lounis, Zaid or Maha you can take breakfast straight out to your own terrace.',
          'If you want groceries for the first evening, Lidl is one option in Nerja before you drive up to Frigiliana.'
        ],
        [
          'Nach dem Einkauf kommt ihr über die unteren Gassen wieder nach Hause. In Lounis, Zaid und Maha könnt ihr das Frühstück gleich auf eure eigene Terrasse mitnehmen.',
          'Für den ersten Abend könnt ihr zum Beispiel noch bei Lidl in Nerja einkaufen, bevor ihr nach Frigiliana hochfahrt.'
        ],
        [
          'Al volver con el pan o la compra, podéis pasar por las calles bajas del pueblo. En Lounis, Zaid y Maha podéis llevar el desayuno directamente a vuestra terraza.',
          'Para la primera noche, una opción es pasar por Lidl en Nerja antes de subir a Frigiliana.'
        ],
        [
          'Met het brood en de boodschappen lopen jullie via de lagere straatjes terug naar huis. In Lounis, Zaid en Maha kunnen jullie het ontbijt meteen mee naar jullie eigen terras nemen.',
          'Voor de eerste avond kunnen jullie bijvoorbeeld bij Lidl in Nerja boodschappen doen voordat jullie naar Frigiliana rijden.'
        ],
        [
          'Med brödet och det ni har handlat går ni hem genom de nedre gränderna. På Lounis, Zaid och Maha kan ni bära ut frukosten direkt på er egen terrass.',
          'För första kvällen kan ni till exempel handla på Lidl i Nerja innan ni kör upp till Frigiliana.'
        ]
      )
    },
    health: {
      title: l(
        'A simple route when you need help',
        'Ein klarer Weg, wenn ihr Hilfe braucht',
        'Una ruta clara cuando necesitáis ayuda',
        'Een duidelijke route als jullie hulp nodig hebben',
        'En tydlig väg när ni behöver hjälp'
      ),
      intro: lp(
        [
          'Find the village pharmacy, the local clinic and the numbers to call if you need urgent help. For an emergency, call **112**. For urgent medical help without immediate danger to life, call the Málaga provincial service on **+34 951 03 14 37**. The Consultorio Frigiliana is the public primary-care centre in the village. There are also local pharmacies, and Hospital La Axarquía in Torre del Mar serves the area for hospital care.'
        ],
        [
          'Hier findet ihr die Apotheke, die Arztpraxis im Dorf und die Nummern für dringende Hilfe. Bei einem Notfall ruft ihr **112** an. Für dringende medizinische Hilfe ohne unmittelbare Lebensgefahr erreicht ihr den Dienst der Provinz Málaga unter **+34 951 03 14 37**. Das Consultorio Frigiliana ist die öffentliche Praxis im Dorf. Apotheken findet ihr im Ort. Das zuständige Krankenhaus ist das Hospital La Axarquía in Torre del Mar.'
        ],
        [
          'Aquí encontraréis la farmacia, el consultorio del pueblo y los teléfonos para pedir ayuda urgente. En una emergencia, llamad al **112**. Para una urgencia sanitaria sin peligro inmediato para la vida, llamad al servicio provincial de Málaga, **+34 951 03 14 37**. El Consultorio Frigiliana es el centro público de atención primaria del pueblo. También hay farmacias en el pueblo. El hospital de referencia es el Hospital La Axarquía, en Torre del Mar.'
        ],
        [
          'Hier vinden jullie de apotheek, de huisartsenpraktijk in het dorp en de nummers voor dringende hulp. Bel bij een noodsituatie **112**. Voor dringende medische hulp zonder direct levensgevaar bellen jullie de provinciale dienst van Málaga op **+34 951 03 14 37**. Het Consultorio Frigiliana is de openbare gezondheidscentrum in het dorp. Er zijn ook apotheken in het dorp. Het ziekenhuis voor de regio is Hospital La Axarquía in Torre del Mar.'
        ],
        [
          'Här hittar ni byns apotek och vårdmottagning samt telefonnumren vid brådskande behov. Ring **112** vid en nödsituation. För brådskande vård utan omedelbar livsfara ringer ni Málagaprovinsens jour på **+34 951 03 14 37**. Consultorio Frigiliana är byns offentliga vårdmottagning. Det finns också apotek i byn. Sjukhuset som betjänar området är Hospital La Axarquía i Torre del Mar.'
        ]
      ),
      localTitle: l(
        'A pharmacy and public clinic in Frigiliana',
        'Apotheke und Arztpraxis in Frigiliana',
        'Farmacia y consultorio en Frigiliana',
        'Apotheek en huisartsenpraktijk in Frigiliana',
        'Apotek och vårdmottagning i Frigiliana'
      ),
      local: lp(
        [
          'The Consultorio Frigiliana is on Calle Príncipe de Asturias, s/n. Its information number is **+34 951 03 64 15**. For appointments through the public health service, Salud Responde is **+34 955 54 50 60**.',
          'The Andalusian medical emergency service can also be reached directly on **061**. For an out-of-hours pharmacy, look for the current *farmacia de guardia* rota in Málaga province.'
        ],
        [
          'Das Consultorio Frigiliana liegt in der Calle Príncipe de Asturias, s/n. Für Auskünfte erreicht ihr es unter **+34 951 03 64 15**. Die Terminvermittlung des öffentlichen Gesundheitsdienstes erreicht ihr über Salud Responde unter **+34 955 54 50 60**.',
          'Den medizinischen Notdienst Andalusiens erreicht ihr auch direkt unter **061**. Wenn ihr außerhalb der üblichen Öffnungszeiten eine Apotheke braucht, schaut nach der aktuellen *farmacia de guardia* in der Provinz Málaga.'
        ],
        [
          'El Consultorio Frigiliana está en la calle Príncipe de Asturias, s/n. Su teléfono de información es el **+34 951 03 64 15**. Para citas del servicio público podéis llamar a Salud Responde, **+34 955 54 50 60**.',
          'También podéis contactar directamente con Emergencias Sanitarias de Andalucía en el **061**. Fuera del horario habitual, buscad la *farmacia de guardia* que figure en el turno actual de la provincia de Málaga.'
        ],
        [
          'Het Consultorio Frigiliana ligt aan Calle Príncipe de Asturias, s/n. Voor informatie kunnen jullie bellen naar **+34 951 03 64 15**. Afspraken via de openbare zorg lopen ook via Salud Responde op **+34 955 54 50 60**.',
          'De Andalusische medische spoeddienst bereiken jullie ook rechtstreeks via **061**. Hebben jullie buiten de gebruikelijke uren een apotheek nodig, zoek dan de actuele *farmacia de guardia* in de provincie Málaga op.'
        ],
        [
          'Consultorio Frigiliana ligger på Calle Príncipe de Asturias, s/n. För information ringer ni **+34 951 03 64 15**. För tidsbokning via den offentliga vården finns Salud Responde på **+34 955 54 50 60**.',
          'Andalusiens medicinska akuttjänst når ni också direkt på **061**. Behöver ni apotek utanför vanliga öppettider, sök efter aktuell *farmacia de guardia* i Málagaprovinsen.'
        ]
      ),
      amaraTitle: l(
        'The pharmacy is walkable; Nerja is a short drive',
        'Die Apotheke erreicht ihr zu Fuß, Nerja in kurzer Fahrt',
        'La farmacia queda a pie; Nerja, a un trayecto corto',
        'De apotheek is te voet bereikbaar; Nerja is een korte rit',
        'Apoteket nås till fots; Nerja med en kort bilresa'
      ),
      amara: lp(
        [
          'From Casa AMARA you can walk down Calle Real towards Plaza del Ingenio, where there is a pharmacy. If you need to give your address, it’s Casa AMARA, Calle Chorruelo 5, Frigiliana.'
        ],
        [
          'Von Casa AMARA lauft ihr über die Calle Real zur Plaza del Ingenio. Dort gibt es eine Apotheke. Unsere Adresse ist Casa AMARA, Calle Chorruelo 5, Frigiliana.'
        ],
        [
          'Desde Casa AMARA podéis bajar por la calle Real hacia la plaza del Ingenio, donde hay una farmacia. Nuestra dirección es Casa AMARA, calle Chorruelo 5, Frigiliana.'
        ],
        [
          'Vanaf Casa AMARA lopen jullie via Calle Real naar Plaza del Ingenio, waar een apotheek zit. Ons adres is Casa AMARA, Calle Chorruelo 5, Frigiliana.'
        ],
        [
          'Från Casa AMARA går ni längs Calle Real till Plaza del Ingenio, där det finns ett apotek. Vår adress är Casa AMARA, Calle Chorruelo 5, Frigiliana.'
        ]
      )
    },
    good: {
      title: l(
        'Village convenience with Nerja as an easy extension',
        'Dorfkomfort – mit Nerja als unkomplizierter Ergänzung',
        'La comodidad del pueblo, con Nerja como complemento',
        'Dorpsgemak met Nerja als aanvulling',
        'Bykänsla med Nerja som enkel komplettering'
      ),
      intro: lp(
        [
          'Many everyday errands happen on foot while Nerja adds choice when needed.'
        ],
        [
          'Vieles erledigt ihr zu Fuß, während Nerja Auswahl ergänzt, wenn ihr sie braucht.'
        ],
        [
          'Muchas cosas se hacen a pie y Nerja añade variedad cuando la necesitáis.'
        ],
        [
          'Veel gebeurt te voet; Nerja vult aan wanneer meer keuze nodig is.'
        ],
        [
          'Mycket görs till fots och Nerja ger mer urval vid behov.'
        ]
      ),
      localTitle: l(
        'You do not need a large supermarket every day',
        'Ihr braucht nicht jeden Tag einen großen Supermarkt',
        'No necesitáis un gran supermercado cada día',
        'Een grote supermarkt is niet elke dag nodig',
        'En stor mataffär behövs inte varje dag'
      ),
      local: lp(
        [
          'A bread walk, small village shops and one larger purchase on a Nerja or beach day make a relaxed combination.'
        ],
        [
          'Bäcker am Morgen, kleine Einkäufe im Dorf und ein größerer Einkauf an einem Nerja- oder Strandtag sind die entspannteste Kombination.'
        ],
        [
          'Pan por la mañana, compras pequeñas en el pueblo y una compra grande coincidiendo con Nerja o la playa es la combinación más relajada.'
        ],
        [
          'Brood halen, kleine dorpsboodschappen en één grote winkelronde op een Nerja- of stranddag is het meest ontspannen.'
        ],
        [
          'En brödpromenad, småinköp i byn och en storhandling under en Nerja- eller stranddag är lugnast.'
        ]
      ),
      amaraTitle: l(
        'Do the first big shop before driving up',
        'Den ersten Großeinkauf vor der Auffahrt erledigen',
        'Haced la primera compra antes de subir',
        'Doe de eerste grote boodschap vóór de rit omhoog',
        'Storhandla innan ni kör upp'
      ),
      amara: lp(
        [
          'We shop in upper Nerja on arrival, then use Frigiliana’s local businesses during the stay.'
        ],
        [
          'Wir kaufen bei der Anreise oben in Nerja ein und nutzen danach die kleinen Geschäfte in Frigiliana.'
        ],
        [
          'Nosotros compramos arriba en Nerja al llegar y usamos después las tiendas de Frigiliana.'
        ],
        [
          'Wij winkelen boven in Nerja bij aankomst en gebruiken daarna de kleine winkels van Frigiliana.'
        ],
        [
          'Vi handlar högt upp i Nerja vid ankomsten och använder sedan Frigilianas små butiker.'
        ]
      )
    },
    mobility: l(
      'Daily essentials are walkable in Frigiliana; Nerja adds larger shops and medical care.',
      'Den täglichen Bedarf erreicht ihr in Frigiliana zu Fuß; Nerja ergänzt Großeinkauf und medizinische Versorgung.',
      'La compra diaria se hace a pie en Frigiliana; Nerja complementa con supermercados grandes y atención médica.',
      'Dagelijkse boodschappen zijn te voet bereikbaar; Nerja vult aan met grote winkels en medische zorg.',
      'Vardagsinköp nås till fots; Nerja kompletterar med stora butiker och vård.'
    )
  },
  nerja: {
    title: l(
      'Everyday things are on your doorstep in Nerja',
      'Der Alltag liegt in Nerja vor der Tür',
      'Lo cotidiano está a la puerta en Nerja',
      'Het dagelijkse ligt in Nerja voor de deur',
      'Vardagen ligger utanför dörren i Nerja'
    ),
    standfirst: l(
      'At AMARA Playa, Carrefour Express is on the same street as our front door. You can pick up something for breakfast and be back in the apartment in a few minutes. Good Stuff Cafe & Bakery is a short walk away. For a bigger shop you can stop at ALDI on Avenida Alcalde Antonio Villasclaras before going back into town. At the apartment you have a full kitchen and a fridge.',
      'Bei AMARA Playa liegt Carrefour Express in derselben Straße wie unsere Haustür. Ihr könnt etwas fürs Frühstück holen und seid schnell wieder in der Wohnung. Good Stuff Cafe & Bakery ist ebenfalls zu Fuß erreichbar. Für den größeren Einkauf gibt es ALDI an der Avenida Alcalde Antonio Villasclaras, bevor ihr weiter ins Zentrum fahrt. In unserer Wohnung habt ihr eine voll ausgestattete Küche und einen Kühlschrank.',
      'En AMARA Playa, Carrefour Express queda en la misma calle que nuestro portal. Podéis comprar algo para desayunar y volver enseguida al piso. Good Stuff Cafe & Bakery también queda a un paseo. Para una compra más grande, podéis parar en ALDI en la avenida Alcalde Antonio Villasclaras antes de seguir al centro. En el apartamento tenéis cocina completa y frigorífico.',
      'Bij AMARA Playa ligt Carrefour Express in dezelfde straat als onze voordeur. Jullie kunnen er iets voor het ontbijt halen en zijn snel terug in het appartement. Good Stuff Cafe & Bakery ligt ook op loopafstand. Voor grotere boodschappen kunnen jullie bij ALDI aan Avenida Alcalde Antonio Villasclaras langs voordat jullie het centrum inrijden. In het appartement hebben jullie een volledige keuken en een koelkast.',
      'Vid AMARA Playa ligger Carrefour Express på samma gata som vår port. Ni kan hämta något till frukost och är snabbt tillbaka i lägenheten. Det är också gångavstånd till Good Stuff Cafe & Bakery. För större inköp kan ni stanna vid ALDI på Avenida Alcalde Antonio Villasclaras innan ni kör in till centrum. I lägenheten finns fullt utrustat kök och kylskåp.'
    ),
    factLabels: [
      l(
        'Closest supermarket',
        'Nächster Supermarkt',
        'Supermercado más cercano',
        'Dichtstbijzijnde supermarkt',
        'Närmaste mataffär'
      ),
      l(
        'Our breakfast choice',
        'Unser Frühstückstipp',
        'Nuestro desayuno',
        'Onze ontbijtkeuze',
        'Vårt frukostval'
      ),
      l('Larger shop', 'Größerer Einkauf', 'Compra grande', 'Grote boodschap', 'Storhandling'),
      l(
        'Medical care',
        'Medizinische Hilfe',
        'Atención médica',
        'Medische zorg',
        'Medicinsk hjälp'
      )
    ],
    facts: [
      l(
        'Carrefour Express, same street',
        'Carrefour Express, gleiche Straße',
        'Carrefour Express, misma calle',
        'Carrefour Express, dezelfde straat',
        'Carrefour Express, samma gata'
      ),
      l(
        'Good Stuff Café & Bakery',
        'Good Stuff Café & Bakery',
        'Good Stuff Café & Bakery',
        'Good Stuff Café & Bakery',
        'Good Stuff Café & Bakery'
      ),
      l(
        'ALDI, Avenida Alcalde Antonio Villasclaras',
        'ALDI, Avenida Alcalde Antonio Villasclaras',
        'ALDI, avenida Alcalde Antonio Villasclaras',
        'ALDI, Avenida Alcalde Antonio Villasclaras',
        'ALDI, Avenida Alcalde Antonio Villasclaras'
      ),
      l(
        'Centro de Salud Nerja, Calle Carlos Millón',
        'Centro de Salud Nerja, Calle Carlos Millón',
        'Centro de Salud Nerja, calle Carlos Millón',
        'Centro de Salud Nerja, Calle Carlos Millón',
        'Centro de Salud Nerja, Calle Carlos Millón'
      )
    ],
    shop: {
      title: l(
        'The supermarket is on the same street',
        'Der Supermarkt liegt in derselben Straße',
        'El supermercado está en la misma calle',
        'De supermarkt ligt in dezelfde straat',
        'Mataffären ligger på samma gata'
      ),
      intro: lp(
        [
          'If you are heading down to Torrecilla, you can buy a few things in town and take lunch with you. If you prefer to eat at home, you are just a short walk from the apartment.'
        ],
        [
          'Wenn ihr zur Torrecilla wollt, könnt ihr euch im Ort etwas zu essen holen und mit zum Strand nehmen. Zum Mittagessen in eurer Wohnung ist der Weg ebenfalls kurz.'
        ],
        [
          'Si vais a Torrecilla, podéis comprar algo para comer en el pueblo y llevarlo a la playa. Si preferís comer en casa, el apartamento queda a un paseo corto.'
        ],
        [
          'Gaan jullie naar Torrecilla, dan kunnen jullie in het centrum iets voor de lunch halen en meenemen naar het strand. Eten jullie liever thuis, dan is het maar een klein stukje terug naar het appartement.'
        ],
        [
          'Ska ni till Torrecilla kan ni köpa något till lunch i stan och ta med till stranden. Vill ni hellre äta hemma är det bara en kort promenad tillbaka till lägenheten.'
        ]
      ),
      localTitle: l(
        'Large chains and small shops across Nerja',
        'Große Ketten und kleine Läden in ganz Nerja',
        'Grandes cadenas y pequeñas tiendas',
        'Grote ketens en kleine winkels',
        'Stora kedjor och små butiker'
      ),
      local: lp(
        [
          'In the centre you have Mercadona and smaller supermarkets for everyday shopping. ALDI is at Avenida Alcalde Antonio Villasclaras 5 and has parking for a larger shop by car.',
          'For Sunday or holiday shopping, use the opening times of the specific branch. Some stores list special hours separately.'
        ],
        [
          'Im Zentrum findet ihr Mercadona und kleinere Lebensmittelgeschäfte für den Alltag. Der ALDI an der Avenida Alcalde Antonio Villasclaras 5 hat einen Parkplatz, wenn ihr für einen größeren Einkauf mit dem Auto unterwegs seid.',
          'Für Sonntag und Feiertage zählt der Aushang der jeweiligen Filiale. Manche Läden führen Sonderöffnungszeiten separat auf.'
        ],
        [
          'En el centro tenéis Mercadona y tiendas pequeñas para la compra del día a día. El ALDI de la avenida Alcalde Antonio Villasclaras 5 tiene aparcamiento si vais en coche a hacer una compra grande.',
          'Para domingos y festivos, mirad el horario de esa tienda. Algunos supermercados publican los horarios especiales por separado.'
        ],
        [
          'In het centrum zijn Mercadona en kleinere winkels voor de dagelijkse boodschappen. ALDI aan Avenida Alcalde Antonio Villasclaras 5 heeft een parkeerplaats voor als jullie met de auto groter willen inslaan.',
          'Op zon- en feestdagen gelden de tijden van de betreffende winkel. Sommige supermarkten tonen de afwijkende uren apart.'
        ],
        [
          'I centrum finns Mercadona och mindre butiker för vardagsinköp. ALDI på Avenida Alcalde Antonio Villasclaras 5 har parkering när ni vill storhandla med bil.',
          'På söndagar och helgdagar gäller tiderna för just den butik ni tänker gå till. Vissa butiker visar de avvikande tiderna separat.'
        ]
      ),
      amaraTitle: l(
        'Everyday shopping starts on our street',
        'Der tägliche Einkauf beginnt in unserer Straße',
        'La compra diaria empieza en nuestra calle',
        'De dagelijkse boodschap begint in onze straat',
        'Vardagsinköpen börjar på vår gata'
      ),
      amara: lp(
        [
          'From our door, you can do the small shop on foot. If you have driven in with several bags, there are ten steps to the lift when you carry them back upstairs.',
          'For breakfast or fresh bread, try **Good Stuff Cafe & Bakery**. The map shows the way from AMARA Playa.'
        ],
        [
          'Den kleinen Einkauf erledigt ihr von unserer Haustür aus zu Fuß. Wenn ihr mit mehreren Taschen aus dem Auto kommt, rechnet auf dem Weg zur Wohnung mit zehn Stufen vor dem Aufzug.',
          'Für Frühstück oder frisches Brot empfehlen wir **Good Stuff Cafe & Bakery**. Den Weg ab AMARA Playa seht ihr auf der Karte.'
        ],
        [
          'Desde nuestro portal podéis hacer la compra pequeña a pie. Si volvéis en coche con varias bolsas, tenéis diez escalones antes del ascensor para subirlas al piso.',
          'Para desayunar o comprar pan os recomendamos **Good Stuff Cafe & Bakery**. En el mapa podéis ver cómo llegar desde AMARA Playa.'
        ],
        [
          'De kleine boodschappen doen jullie vanaf onze voordeur te voet. Komen jullie met meerdere tassen uit de auto, reken dan op tien treden tot de lift.',
          'Voor ontbijt of vers brood raden we **Good Stuff Cafe & Bakery** aan. Op de kaart staat de route vanaf AMARA Playa.'
        ],
        [
          'Från vår port kan ni göra småinköp till fots. Kommer ni tillbaka med flera kassar från bilen har ni tio trappsteg fram till hissen.',
          'För frukost eller färskt bröd tipsar vi om **Good Stuff Cafe & Bakery**. Kartan visar vägen från AMARA Playa.'
        ]
      )
    },
    health: {
      title: l(
        'Useful care is close to the apartment',
        'Die praktische Versorgung liegt nah am Apartment',
        'La atención práctica queda cerca',
        'Praktische zorg ligt dichtbij',
        'Praktisk vård finns nära'
      ),
      intro: lp(
        [
          'For an emergency, call **112**. For urgent medical help without immediate danger to life, call the Málaga provincial service on **+34 951 03 14 37**. The public health centre in town is Centro de Salud Nerja on Calle Carlos Millón. Hospital La Axarquía in Torre del Mar serves the area for hospital care.'
        ],
        [
          'Bei einem Notfall ruft ihr **112** an. Für dringende medizinische Hilfe ohne unmittelbare Lebensgefahr wählt ihr die Nummer der Provinz Málaga **+34 951 03 14 37**. Die öffentliche Anlaufstelle im Ort ist das Centro de Salud Nerja in der Calle Carlos Millón. Die Krankenhausversorgung liegt beim Hospital La Axarquía in Torre del Mar.'
        ],
        [
          'En una emergencia, llamad al **112**. Para una urgencia sanitaria sin peligro inmediato para la vida, llamad al servicio provincial de Málaga, **+34 951 03 14 37**. El Centro de Salud Nerja, en la calle Carlos Millón, es el centro público del pueblo. Su hospital de referencia es el Hospital La Axarquía, en Torre del Mar.'
        ],
        [
          'Bel bij een noodsituatie **112**. Voor dringende medische hulp zonder direct levensgevaar bellen jullie de provinciale dienst van Málaga op **+34 951 03 14 37**. In de stad is het openbare gezondheidscentrum Centro de Salud Nerja aan Calle Carlos Millón. Voor ziekenhuiszorg hoort Nerja bij Hospital La Axarquía in Torre del Mar.'
        ],
        [
          'Ring **112** vid en nödsituation. För brådskande vård utan omedelbar livsfara ringer ni Málagaprovinsens jour på **+34 951 03 14 37**. Den offentliga vårdcentralen heter Centro de Salud Nerja och ligger på Calle Carlos Millón. För sjukhusvård hör Nerja till Hospital La Axarquía i Torre del Mar.'
        ]
      ),
      localTitle: l(
        'Several pharmacies and a public health centre',
        'Mehrere Apotheken und ein öffentliches Gesundheitszentrum',
        'Varias farmacias y un centro de salud',
        'Meerdere apotheken en een gezondheidscentrum',
        'Flera apotek och en vårdcentral'
      ),
      local: lp(
        [
          'The health centre is at Calle Carlos Millón, s/n. For information, call the centre on **+34 951 28 96 62** or Salud Responde on **+34 955 54 50 60**.',
          '**061** also reaches the Andalusian medical emergency service directly. For pharmacy supplies outside normal hours, find the current *farmacia de guardia* for the area.'
        ],
        [
          'Das Gesundheitszentrum liegt in der Calle Carlos Millón, s/n. Für Auskünfte ruft ihr das Zentrum unter **+34 951 28 96 62** oder Salud Responde unter **+34 955 54 50 60** an.',
          'Unter **061** erreicht ihr den medizinischen Notdienst Andalusiens direkt. Wenn ihr außerhalb der üblichen Öffnungszeiten eine Apotheke braucht, schaut in den aktuellen Dienstplan für die *farmacia de guardia*.'
        ],
        [
          'El centro está en la calle Carlos Millón, s/n. Para información podéis llamar al **+34 951 28 96 62** del centro o al **+34 955 54 50 60** de Salud Responde.',
          'El **061** comunica directamente con Emergencias Sanitarias de Andalucía. Si necesitáis una farmacia fuera del horario habitual, consultad el turno actual de la *farmacia de guardia*.'
        ],
        [
          'Het gezondheidscentrum ligt aan Calle Carlos Millón, s/n. Voor informatie bellen jullie het centrum op **+34 951 28 96 62** of Salud Responde op **+34 955 54 50 60**.',
          'Via **061** bereiken jullie rechtstreeks de Andalusische medische spoeddienst. Hebben jullie buiten de gebruikelijke uren een apotheek nodig, zoek dan de actuele *farmacia de guardia* op.'
        ],
        [
          'Vårdcentralen ligger på Calle Carlos Millón, s/n. För information ringer ni vårdcentralen på **+34 951 28 96 62** eller Salud Responde på **+34 955 54 50 60**.',
          'På **061** når ni Andalusiens medicinska akuttjänst direkt. Behöver ni ett apotek utanför vanliga öppettider, se vilken *farmacia de guardia* som har jour.'
        ]
      ),
      amaraTitle: l(
        'Start on Calle Castilla Pérez',
        'Unsere erste Empfehlung liegt in der Calle Castilla Pérez',
        'Empezad en Calle Castilla Pérez',
        'Begin op Calle Castilla Pérez',
        'Börja på Calle Castilla Pérez'
      ),
      amara: lp(
        [
          'There is a pharmacy on Calle Castilla Pérez, the same street as our apartment. To give your address, use AMARA Playa, Calle Castilla Pérez 60, Nerja.'
        ],
        [
          'In der Calle Castilla Pérez liegt eine Apotheke, in derselben Straße wie unsere Wohnung. Unsere Adresse ist AMARA Playa, Calle Castilla Pérez 60, Nerja.'
        ],
        [
          'En la calle Castilla Pérez hay una farmacia, en la misma calle que nuestro apartamento. Nuestra dirección es AMARA Playa, calle Castilla Pérez 60, Nerja.'
        ],
        [
          'Aan Calle Castilla Pérez zit een apotheek, in dezelfde straat als ons appartement. Ons adres is AMARA Playa, Calle Castilla Pérez 60, Nerja.'
        ],
        [
          'På Calle Castilla Pérez finns ett apotek, på samma gata som vår lägenhet. Vår adress är AMARA Playa, Calle Castilla Pérez 60, Nerja.'
        ]
      )
    },
    good: {
      title: l(
        'Most daily errands fit into a walk',
        'Die meisten Erledigungen passen in einen Spaziergang',
        'La mayoría de los recados encajan en un paseo',
        'De meeste dingen passen in een wandeling',
        'De flesta ärenden passar i en promenad'
      ),
      intro: lp(
        [
          'Supermarket, bakery, pharmacy and centre are all within an easy radius.'
        ],
        [
          'Supermarkt, Bäckerei, Apotheke und Zentrum liegen in angenehmer Entfernung.'
        ],
        [
          'Supermercado, panadería, farmacia y centro están a una distancia cómoda.'
        ],
        [
          'Supermarkt, bakker, apotheek en centrum liggen prettig dichtbij.'
        ],
        [
          'Mataffär, bageri, apotek och centrum ligger bekvämt nära.'
        ]
      ),
      localTitle: l(
        'The town for daily life, outer roads for stocking up',
        'Im Ort täglich einkaufen, an der N-340 Vorräte auffüllen',
        'El centro para el día a día; la N-340 para la despensa',
        'Het centrum dagelijks; de N-340 voor voorraad',
        'Centrum till vardags; N-340 för förråden'
      ),
      local: lp(
        [
          'Separate the large arrival shop from normal top-ups and the car disappears from small decisions.'
        ],
        [
          'Trennt den Großeinkauf bei Anreise von kleinen Besorgungen, dann braucht ihr das Auto nicht für jede Entscheidung.'
        ],
        [
          'Separad la compra grande de las pequeñas y el coche deja de formar parte de cada decisión.'
        ],
        [
          'Scheid de grote aankomstboodschap van kleine inkopen en de auto is niet steeds nodig.'
        ],
        [
          'Skilj storhandlingen vid ankomst från småinköp så behövs bilen inte varje gång.'
        ]
      ),
      amaraTitle: l(
        'Shop big on arrival, then live locally',
        'Bei Anreise groß einkaufen, danach lokal leben',
        'Compra grande al llegar y vida local después',
        'Groot inkopen bij aankomst, daarna lokaal leven',
        'Storhandla vid ankomst och lev lokalt sedan'
      ),
      amara: lp(
        [
          'We use Lidl or Aldi on arrival, then walk to Carrefour Express, Good Stuff and the centre.'
        ],
        [
          'Wir nutzen bei Anreise Lidl oder Aldi und laufen danach zu Carrefour Express, Good Stuff und ins Zentrum.'
        ],
        [
          'Usamos Lidl o Aldi al llegar y luego caminamos a Carrefour Express, Good Stuff y el centro.'
        ],
        [
          'Wij gebruiken Lidl of Aldi bij aankomst en lopen daarna naar Carrefour Express, Good Stuff en het centrum.'
        ],
        [
          'Vi använder Lidl eller Aldi vid ankomsten och går sedan till Carrefour Express, Good Stuff och centrum.'
        ]
      )
    },
    mobility: l(
      'Supermarket, bakery, pharmacy and public healthcare are part of a walkable daily routine.',
      'Supermarkt, Bäckerei, Apotheke und öffentliche Gesundheitsversorgung gehören zum fußläufigen Alltag.',
      'Supermercado, panadería, farmacia y atención pública forman parte de un día a día a pie.',
      'Supermarkt, bakker, apotheek en openbare zorg horen bij een wandelbare dagelijkse routine.',
      'Mataffär, bageri, apotek och offentlig vård ingår i en promenadvänlig vardag.'
    )
  },
  tarifa: {
    title: l(
      'Tarifa outside the door, freedom at home',
      'Tarifa vor der Tür, Freiheit im eigenen Apartment',
      'Tarifa al salir, libertad dentro del apartamento',
      'Tarifa voor de deur, vrijheid in het appartement',
      'Tarifa utanför dörren, frihet i lägenheten'
    ),
    standfirst: l(
      'From Family & Surf, cross the street for Mercadona and bring breakfast straight back to the balcony. For bread, we like Pastelito or Bernal. If you are buying for several days by car, there are larger stores in La Vega, including DIA. From our apartment you can also walk into the old town and call in at the Mercado Público.',
      'Von Family & Surf geht ihr über die Straße zu Mercadona und nehmt das Frühstück direkt mit zurück auf den Balkon. Brot holen wir gern bei Pastelito oder Bernal. Wenn ihr mit dem Auto für mehrere Tage einkauft, findet ihr in La Vega größere Märkte, darunter DIA. In die Altstadt könnt ihr von unserer Wohnung laufen und unterwegs den Mercado Público besuchen.',
      'Desde Family & Surf cruzáis la calle para ir a Mercadona y podéis llevaros el desayuno directamente al balcón. A nosotros nos gusta comprar el pan en Pastelito o Bernal. Si vais en coche a comprar para varios días, en La Vega hay supermercados más grandes, entre ellos DIA. El casco antiguo y el Mercado Público también quedan a pie desde nuestro apartamento.',
      'Vanaf Family & Surf steken jullie over naar Mercadona en nemen jullie het ontbijt meteen mee terug naar het balkon. Wij halen graag brood bij Pastelito of Bernal. Doen jullie met de auto boodschappen voor meerdere dagen, dan zijn er in La Vega grotere winkels, waaronder DIA. Vanaf ons appartement kunnen jullie ook naar de oude stad en de Mercado Público lopen.',
      'Från Family & Surf går ni över gatan till Mercadona och kan bära med frukosten direkt tillbaka till balkongen. Vi köper gärna bröd hos Pastelito eller Bernal. Handlar ni med bil för flera dagar finns större butiker i La Vega, bland annat DIA. Från vår lägenhet kan ni också gå till gamla stan och Mercado Público.'
    ),
    factLabels: [
      l(
        'Closest supermarket',
        'Nächster Supermarkt',
        'Supermercado más cercano',
        'Dichtstbijzijnde supermarkt',
        'Närmaste mataffär'
      ),
      l(
        'Our bread choices',
        'Unsere Bäckereien',
        'Nuestras panaderías',
        'Onze bakkers',
        'Våra bagerier'
      ),
      l(
        'Closest pharmacy',
        'Nächste Apotheke',
        'Farmacia más cercana',
        'Dichtstbijzijnde apotheek',
        'Närmaste apotek'
      ),
      l(
        'Hospital care',
        'Krankenhausversorgung',
        'Atención hospitalaria',
        'Ziekenhuiszorg',
        'Sjukhusvård'
      )
    ],
    facts: [
      l(
        'Mercadona, opposite AMARA',
        'Mercadona, gegenüber von AMARA',
        'Mercadona, frente a AMARA',
        'Mercadona, tegenover AMARA',
        'Mercadona, mittemot AMARA'
      ),
      l(
        'Pastelito or Bernal',
        'Pastelito oder Bernal',
        'Pastelito o Bernal',
        'Pastelito of Bernal',
        'Pastelito eller Bernal'
      ),
      l(
        'Same street, about 2 minutes',
        'Gleiche Straße, etwa 2 Minuten',
        'Misma calle, unos 2 minutos',
        'Dezelfde straat, circa 2 minuten',
        'Samma gata, cirka 2 minuter'
      ),
      l(
        'Hospital Punta de Europa, Algeciras',
        'Hospital Punta de Europa, Algeciras',
        'Hospital Punta de Europa, Algeciras',
        'Hospital Punta de Europa, Algeciras',
        'Hospital Punta de Europa, Algeciras'
      )
    ],
    shop: {
      title: l(
        'The supermarket is directly opposite',
        'Der Supermarkt liegt direkt gegenüber',
        'El supermercado está justo enfrente',
        'De supermarkt ligt recht tegenover',
        'Mataffären ligger mitt emot'
      ),
      intro: lp(
        [
          'On the way back from Los Lances, you can take something to cook for dinner. Afterwards, there is room to eat on your covered balcony.'
        ],
        [
          'Auf dem Rückweg von Los Lances könnt ihr Zutaten fürs Abendessen mitnehmen. Danach ist auf eurem überdachten Balkon Platz zum Essen.'
        ],
        [
          'Al volver de Los Lances podéis llevaros algo para preparar la cena. Después tenéis sitio para comer en vuestro balcón cubierto.'
        ],
        [
          'Op de terugweg van Los Lances kunnen jullie iets meenemen om te koken. Daarna is er plek om te eten op jullie overdekte balkon.'
        ],
        [
          'På vägen hem från Los Lances kan ni köpa något till middagen. Sedan finns plats att äta på er balkong under tak.'
        ]
      ),
      localTitle: l(
        'Supermarkets, small shops and bakeries',
        'Supermärkte, kleine Läden und Bäckereien',
        'Supermercados, tiendas y panaderías',
        'Supermarkten, kleine winkels en bakkers',
        'Mataffärer, småbutiker och bagerier'
      ),
      local: lp(
        [
          'DIA has a shop on Calle San Sebastián and another at La Vega on Avenida Los Lances. For a walk through the centre, the covered Mercado Público is a separate stop. Look up the hours of your shop for Sundays and holidays.'
        ],
        [
          'DIA hat eine Filiale in der Calle San Sebastián und eine weitere in La Vega an der Avenida Los Lances. Bei einer Runde durch die Altstadt könnt ihr an der Markthalle, dem Mercado Público, vorbeigehen. Für Sonntage und Feiertage schaut auf die Öffnungszeiten eurer Filiale.'
        ],
        [
          'DIA tiene una tienda en la calle San Sebastián y otra en La Vega, en la avenida Los Lances. En un paseo por el centro podéis pasar por el Mercado Público. Para domingos y festivos, mirad el horario de la tienda a la que vais.'
        ],
        [
          'DIA heeft een winkel aan Calle San Sebastián en een andere in La Vega aan Avenida Los Lances. Tijdens een rondje door het oude centrum kunnen jullie langs de overdekte Mercado Público lopen. Voor zon- en feestdagen kijken jullie naar de tijden van jullie winkel.'
        ],
        [
          'DIA har en butik på Calle San Sebastián och en till i La Vega på Avenida Los Lances. På en runda genom gamla stan kan ni gå förbi saluhallen Mercado Público. På söndagar och helgdagar, titta på öppettiderna för er butik.'
        ]
      ),
      amaraTitle: l(
        'The daily shop is literally across the road',
        'Der tägliche Einkauf liegt buchstäblich gegenüber',
        'La compra diaria está literalmente enfrente',
        'De dagelijkse boodschappen liggen letterlijk tegenover',
        'Vardagsinköpen ligger bokstavligen mittemot'
      ),
      amara: lp(
        [
          'At Bernal you can ask for pan macho, a local loaf we like to bring back for breakfast. At Family & Surf there’s a full kitchen, so you can also eat in after a long afternoon by the sea.'
        ],
        [
          'Bei Bernal könnt ihr nach Pan Macho fragen. Das Brot nehmen wir gern fürs Frühstück mit. In Family & Surf könnt ihr nach einem langen Nachmittag am Meer auch selbst kochen und zu Hause essen.'
        ],
        [
          'En Bernal podéis preguntar por el pan macho, un pan de la zona que nos gusta llevarnos para el desayuno. En Family & Surf tenéis cocina completa para cenar en casa tras una tarde larga junto al mar.'
        ],
        [
          'Bij Bernal kunnen jullie vragen naar pan macho. Dat brood nemen we graag mee voor het ontbijt. Bij Family & Surf hebben jullie een eigen keuken om na een lange middag aan zee thuis te eten.'
        ],
        [
          'Hos Bernal kan ni fråga efter pan macho, ett lokalt bröd vi gärna tar med hem till frukosten. På Family & Surf finns fullt utrustat kök så att ni kan äta hemma efter en lång eftermiddag vid havet.'
        ]
      )
    },
    health: {
      title: l(
        'Pharmacy nearby, clear routes for anything more',
        'Apotheke in der Nähe, klare Wege für alles Weitere',
        'Farmacia cerca y rutas claras para lo demás',
        'Apotheek dichtbij, duidelijke routes voor de rest',
        'Apotek nära, tydliga vägar för resten'
      ),
      intro: lp(
        [
          'For an emergency, call **112**. For urgent medical help without immediate danger to life, call the Cádiz provincial service on **+34 956 01 20 07**. The public health centre in town is Centro de Salud Tarifa on Calle Amador de los Ríos. The reference hospital is Hospital Punta de Europa in Algeciras.'
        ],
        [
          'Bei einem Notfall ruft ihr **112** an. Für dringende medizinische Hilfe ohne unmittelbare Lebensgefahr erreicht ihr den Dienst der Provinz Cádiz unter **+34 956 01 20 07**. Das öffentliche Gesundheitszentrum im Ort ist das Centro de Salud Tarifa in der Calle Amador de los Ríos. Das zuständige Krankenhaus ist das Hospital Punta de Europa in Algeciras.'
        ],
        [
          'En una emergencia, llamad al **112**. Para una urgencia sanitaria sin peligro inmediato para la vida, llamad al servicio provincial de Cádiz, **+34 956 01 20 07**. El Centro de Salud Tarifa, en la calle Amador de los Ríos, es el centro público de la localidad. Su hospital de referencia es el Hospital Punta de Europa, en Algeciras.'
        ],
        [
          'Bel bij een noodsituatie **112**. Voor dringende medische hulp zonder direct levensgevaar bellen jullie de provinciale dienst van Cádiz op **+34 956 01 20 07**. Het openbare gezondheidscentrum in de stad heet Centro de Salud Tarifa en ligt aan Calle Amador de los Ríos. Het ziekenhuis voor Tarifa is Hospital Punta de Europa in Algeciras.'
        ],
        [
          'Ring **112** vid en nödsituation. För brådskande vård utan omedelbar livsfara ringer ni Cádizprovinsens jour på **+34 956 01 20 07**. Den offentliga vårdcentralen i stan är Centro de Salud Tarifa på Calle Amador de los Ríos. Sjukhuset för Tarifa är Hospital Punta de Europa i Algeciras.'
        ]
      ),
      localTitle: l(
        'Local care, regional hospital',
        'Versorgung vor Ort, Krankenhaus in der Region',
        'Atención local y hospital comarcal',
        'Lokale zorg, regionaal ziekenhuis',
        'Lokal vård, regionalt sjukhus'
      ),
      local: lp(
        [
          'The health centre is at Calle Amador de los Ríos, s/n, on **+34 956 02 77 00**. For public appointments and service information, Salud Responde is on **+34 955 54 50 60**. You can also reach the Andalusian medical emergency service directly on **061**.'
        ],
        [
          'Das Gesundheitszentrum liegt in der Calle Amador de los Ríos, s/n. Für Auskünfte erreicht ihr es unter **+34 956 02 77 00**. Salud Responde vermittelt Termine und gibt unter **+34 955 54 50 60** Auskunft zum öffentlichen Gesundheitsdienst. Den medizinischen Notdienst Andalusiens erreicht ihr auch direkt unter **061**.'
        ],
        [
          'El centro de salud está en la calle Amador de los Ríos, s/n. Su teléfono de información es el **+34 956 02 77 00**. Para citas e información del servicio público está Salud Responde, **+34 955 54 50 60**. También podéis contactar directamente con Emergencias Sanitarias de Andalucía en el **061**.'
        ],
        [
          'Het gezondheidscentrum ligt aan Calle Amador de los Ríos, s/n, en is te bereiken via **+34 956 02 77 00**. Voor afspraken en informatie over openbare zorg bellen jullie Salud Responde op **+34 955 54 50 60**. Via **061** bereiken jullie ook rechtstreeks de Andalusische medische spoeddienst.'
        ],
        [
          'Vårdcentralen ligger på Calle Amador de los Ríos, s/n, och nås på **+34 956 02 77 00**. För tidsbokning och information om offentlig vård finns Salud Responde på **+34 955 54 50 60**. Andalusiens medicinska akuttjänst når ni även direkt på **061**.'
        ]
      ),
      amaraTitle: l(
        'The pharmacy is on our street',
        'Die Apotheke liegt in unserer Straße',
        'La farmacia está en nuestra calle',
        'De apotheek ligt in onze straat',
        'Apoteket ligger på vår gata'
      ),
      amara: lp(
        [
          'Farmacia del Viento is on our street, Mar Adriático. For a duty pharmacy outside the usual opening times, look up the current *farmacia de guardia* rota for Cádiz province. Our address is Family & Surf, Mar Adriático 29, Tarifa.'
        ],
        [
          'Die Farmacia del Viento liegt bei uns in der Mar Adriático. Außerhalb der üblichen Öffnungszeiten findet ihr die diensthabende Apotheke im aktuellen Plan der *farmacias de guardia* der Provinz Cádiz. Unsere Adresse ist Family & Surf, Mar Adriático 29, Tarifa.'
        ],
        [
          'La Farmacia del Viento está en nuestra misma calle, Mar Adriático. Fuera del horario habitual, consultad el turno vigente de *farmacias de guardia* de la provincia de Cádiz. Nuestra dirección es Family & Surf, Mar Adriático 29, Tarifa.'
        ],
        [
          'Farmacia del Viento zit in onze straat, Mar Adriático. Buiten de gebruikelijke openingstijden zoeken jullie de actuele *farmacia de guardia* in de provincie Cádiz op. Ons adres is Family & Surf, Mar Adriático 29, Tarifa.'
        ],
        [
          'Farmacia del Viento ligger på vår gata, Mar Adriático. Utanför vanliga öppettider söker ni efter aktuell *farmacia de guardia* i Cádizprovinsen. Vår adress är Family & Surf, Mar Adriático 29, Tarifa.'
        ]
      )
    },
    good: {
      title: l(
        'Short distances matter even more on windy days',
        'Kurze Wege sind an windigen Tagen besonders wertvoll',
        'Las distancias cortas valen más con viento',
        'Korte afstanden tellen extra op winderige dagen',
        'Korta avstånd betyder mer på blåsiga dagar'
      ),
      intro: lp(
        [
          'On a strong Levante day, nearby essentials feel especially valuable.'
        ],
        [
          'An einem kräftigen Levante-Tag merkt ihr besonders, wie angenehm alles in der Nähe liegt.'
        ],
        [
          'Con Levante fuerte se agradece tener lo esencial cerca.'
        ],
        [
          'Bij sterke Levante is alles dichtbij extra prettig.'
        ],
        [
          'Under stark Levante är allt nära extra värdefullt.'
        ]
      ),
      localTitle: l(
        'Let the wind shape the day',
        'Den Wind in den Tagesplan einbauen',
        'Adaptad el día al viento',
        'Laat de wind het plan vormen',
        'Låt vinden forma dagen'
      ),
      local: lp(
        [
          'Tarifa rewards flexible plans rather than fighting the conditions.'
        ],
        [
          'Tarifa belohnt flexible Pläne, statt gegen die Bedingungen anzukämpfen.'
        ],
        [
          'Tarifa premia los planes flexibles.'
        ],
        [
          'Tarifa beloont flexibele plannen.'
        ],
        [
          'Tarifa belönar flexibla planer.'
        ]
      ),
      amaraTitle: l(
        'Keep daily errands local',
        'Die täglichen Wege klein halten',
        'Mantened cerca los recados',
        'Houd dagelijkse boodschappen lokaal',
        'Håll vardagsärendena lokala'
      ),
      amara: lp(
        [
          'We use Mercadona and the nearby pharmacy daily, Pastelito for quick bread and Bernal when heading into the old town.'
        ],
        [
          'Wir nutzen Mercadona und die nahe Apotheke im Alltag, Pastelito für schnelles Brot und Bernal auf dem Weg in die Altstadt.'
        ],
        [
          'Usamos Mercadona y la farmacia cercana a diario, Pastelito para pan rápido y Bernal al ir al casco antiguo.'
        ],
        [
          'Wij gebruiken Mercadona en de apotheek dagelijks, Pastelito voor snel brood en Bernal onderweg naar de oude stad.'
        ],
        [
          'Vi använder Mercadona och apoteket dagligen, Pastelito för snabbt bröd och Bernal på väg till gamla stan.'
        ]
      )
    },
    mobility: l(
      'Supermarket and pharmacy are on the same street; bakeries and centre combine easily on foot.',
      'Supermarkt und Apotheke liegen in derselben Straße; Bäckereien und Zentrum lassen sich zu Fuß verbinden.',
      'Supermercado y farmacia están en la misma calle; panaderías y centro se combinan a pie.',
      'Supermarkt en apotheek liggen in dezelfde straat; bakkers en centrum zijn te voet te combineren.',
      'Mataffär och apotek ligger på samma gata; bagerier och centrum kombineras till fots.'
    )
  }
} as const;

const emergencyCallSummary = {
  en: 'Give the exact address or your location, say what happened and tell the operator how many people need help.',
  de: 'Nennt die genaue Adresse oder euren Standort, sagt, was passiert ist und wie viele Menschen Hilfe brauchen.',
  es: 'Decid la dirección exacta o dónde estáis, qué ha pasado y cuántas personas necesitan ayuda.',
  nl: 'Noem het precieze adres of jullie locatie, vertel wat er is gebeurd en hoeveel mensen hulp nodig hebben.',
  sv: 'Uppge den exakta adressen eller er position, berätta vad som hänt och hur många som behöver hjälp.'
} satisfies LocalizedText;

const emergencyNote = {
  en: '112 is free and open around the clock.',
  de: 'Die 112 ist kostenlos und rund um die Uhr erreichbar.',
  es: 'El 112 es gratuito y está disponible las 24 horas.',
  nl: '112 is gratis en dag en nacht bereikbaar.',
  sv: '112 är gratis och öppet dygnet runt.'
} satisfies LocalizedText;

const healthContactsChecked = {
  en: 'Health centre contacts checked in December 2026',
  de: 'Kontaktdaten der Gesundheitszentren geprüft im Dezember 2026',
  es: 'Datos de contacto de los centros de salud comprobados en diciembre de 2026',
  nl: 'Contactgegevens van de gezondheidscentra gecontroleerd in december 2026',
  sv: 'Vårdcentralernas kontaktuppgifter kontrollerades i december 2026'
} satisfies LocalizedText;

const shopSourceNames = { frigiliana: 'EROSKI/city', nerja: 'ALDI', tarifa: 'DIA' };


function buildLocale(destination: DailyLifeDestination, topic: DailyLifeTopic, lang: AmaraLanguage, place: string, data: RawLocale): DailyLifeGuideLocale {
  const l = resolveLocale(labels, lang);
  const sourcePair = destination === 'frigiliana' ? [urls.frigilianaShopping, urls.frigilianaHealth] : destination === 'nerja' ? [urls.nerjaShopping, urls.nerjaHealth] : [urls.tarifaShopping, urls.tarifaHealth];
  const makeSection = (id: DailyLifeGuideSection['id'], eyebrow: string, section: RawSection, note?: string): DailyLifeGuideSection => ({
    id, eyebrow, title: section.title, intro: id === 'health-emergency' ? [] : section.intro,
    paragraphs: [...section.intro, ...section.local, ...section.amara],
    localContext: { eyebrow: place, title: section.localTitle, paragraphs: section.local },
    amaraContext: { eyebrow: l.host, title: section.amaraTitle, paragraphs: section.amara },
    guestGuideNote: note
  });
  const tokens = relatedTokens[destination];
  const isShopping = topic === 'shopping-markets';
  const section = isShopping ? data.shop : data.health;
  const shoppingFactCount = destination === 'tarifa' ? 2 : 3;
  const facts = data.facts.map((value, index) => ({ label: data.factLabels[index], value }));
  const selectedFacts = isShopping ? facts.slice(0, shoppingFactCount) : facts.slice(shoppingFactCount);
  const navLabel = getLocationGuideTopicLabels(lang)[topic];
  return {
    navLabel,
    hero: {
      eyebrow: `${place} · ${l.nav}`,
      title: navLabel,
      subtitle: isShopping ? data.title : data.health.title,
      standfirst: isShopping ? data.standfirst : data.health.intro.join(' '),
      note: isShopping ? l.note : emergencyNote[lang],
      updated: isShopping ? l.updated : healthContactsChecked[lang]
    },
    summary: {
      eyebrow: l.onThisPage,
      body: isShopping ? data.mobility : emergencyCallSummary[lang]
    },
    facts: selectedFacts,
    factIcons: isShopping
      ? (destination === 'tarifa' ? ['supermarket', 'walkable'] : ['supermarket', 'walkable', 'opening-hours'])
      : ['pharmacy', 'opening-hours'],
    sections: [makeSection(topic, isShopping ? l.shop : l.health, section, isShopping ? l.guide : l.medicalGuide)],
    mobilitySummary: data.mobility,
    related: isShopping ? { eyebrow: l.related, title: l.relatedTitle, links: [
      { token: tokens[0], label: l.food, text: l.foodText },
      { token: tokens[1], label: l.discover, text: l.discoverText },
      { token: tokens[2], label: l.more, text: l.moreText }
    ] } : undefined,
    sources: { eyebrow: l.source, title: l.sourceTitle, intro: l.sourceIntro, checked: isShopping ? l.checked : healthContactsChecked[lang], links: [
      ...(isShopping
        ? [{ label: shopSourceNames[destination], text: l.shop, href: sourcePair[0] }]
        : [
            { label: 'Servicio Andaluz de Salud', text: l.health, href: sourcePair[1] },
            { label: 'Emergencias Sanitarias de Andalucía', text: '061 / 112', href: urls.emergency }
          ])
    ] },
    closing: isShopping
      ? { eyebrow: l.closing, title: l.closingTitle, body: l.closingBody, availabilityLabel: l.availability, locationLabel: l.location }
      : { eyebrow: l.health, title: l.healthClosingTitle, body: l.healthClosingBody, availabilityLabel: l.availability, locationLabel: l.location }
  };
}

export const dailyLifeGuideContent = Object.fromEntries(
  (['frigiliana', 'nerja', 'tarifa'] as DailyLifeDestination[]).map((destination) => [
    destination,
    Object.fromEntries((['shopping-markets', 'health-emergency'] as DailyLifeTopic[]).map((topic) => [
      topic,
      Object.fromEntries((['en', 'de', 'es', 'nl', 'sv'] as AmaraLanguage[]).map((lang) => [
        lang, buildLocale(destination, topic, lang, destination[0].toUpperCase() + destination.slice(1), resolveLocale(raw[destination], lang))
      ]))
    ]))
  ])
) as Record<DailyLifeDestination, Record<DailyLifeTopic, Record<AmaraLanguage, DailyLifeGuideLocale>>>;
