import type { LinkToken } from '../lib/linkResolver';
import type { LocalizedText } from '../types/content';
import type { AmaraAuthoringSeo } from '../types/seo';
import { vacationRentalEntitiesByKey } from './vacationRentalEntities';

/** One authored string in the five AMARA locales, in EN, DE, ES, NL, SV order. */
const l = (en: string, de: string, es: string, nl: string, sv: string): LocalizedText => ({ en, de, es, nl, sv });

const familySurf = vacationRentalEntitiesByKey['amara-family-surf'];
const hasTarifaAmenity = (name: string) =>
  familySurf.amenityFeatures.some((feature) => feature.name === name && feature.value === true);

if (!['ac', 'heating', 'fireplace', 'kitchen', 'washingMachine', 'wifi', 'elevator'].every(hasTarifaAmenity)) {
  throw new Error('[Tarifa Winter Stays] AMARA Family & Surf copy is out of sync with vacationRentalEntities.');
}

/**
 * Primary intent: the lived proposition of a multi-day or multi-week Tarifa winter stay.
 * Climate values stay with the seasonal guide; this page owns the stay consequence.
 * Native query families:
 * EN Tarifa in winter / winter in Tarifa / winter stay / long stay / winter sun;
 * DE Tarifa im Winter / Winter in Tarifa / Winteraufenthalt / Langzeiturlaub / Wintersonne;
 * ES Tarifa en invierno / invierno en Tarifa / estancia de invierno / larga estancia / sol de invierno;
 * NL Tarifa in de winter / winter in Tarifa / winterverblijf / lang verblijf / winterzon;
 * SV Tarifa på vintern / vinter i Tarifa / vintervistelse / längre vistelse / vintersol.
 * Entities: Tarifa, AMARA Family & Surf, Los Lances, Tarifa Old Town, the Strait of Gibraltar,
 * and the Levante and Poniente wind regimes.
 */

const article = {
  datePublished: '2026-08-13',
  dateModified: '2026-12-17',
  authorName: 'Robert Sebastian Böhmer',
  authorType: 'Person' as const,
  authorRoute: 'about'
};

export const tarifaWinterStaysSeo: AmaraAuthoringSeo = {
  version: '2026-12-17-tarifa-winter-stays-v3.1',
  pageType: 'A',
  entityKey: 'amara-brand',
  article,
  languages: {
    en: { title: 'Tarifa in Winter: The Wind Decides the Day', description: 'Winter in Tarifa: a calmer town, Levante and Poniente deciding each day, and 75 m² with a fireplace, full kitchen and reserved garage space at AMARA Family & Surf.', robots: 'index, follow', canonical: 'auto' },
    de: { title: 'Tarifa im Winter: Der Wind entscheidet den Tag', description: 'Winter in Tarifa: ruhigerer Ort, Levante und Poniente bestimmen jeden Tag, dazu 75 m² mit Kamin, Küche und reserviertem Tiefgaragenplatz in AMARA Family & Surf.', robots: 'index, follow', canonical: 'auto' },
    es: { title: 'Tarifa en invierno: el viento decide el día', description: 'Invierno en Tarifa: pueblo más tranquilo, Levante y Poniente deciden cada día, y 75 m² con chimenea, cocina y garaje reservado en AMARA Family & Surf.', robots: 'index, follow', canonical: 'auto' },
    nl: { title: 'Tarifa in de winter: de wind bepaalt de dag', description: 'Winter in Tarifa: een rustiger stad, Levante en Poniente bepalen elke dag, en 75 m² met haard, keuken en gereserveerde garageplaats in AMARA Family & Surf.', robots: 'index, follow', canonical: 'auto' },
    sv: { title: 'Tarifa på vintern: vinden avgör dagen', description: 'Vinter i Tarifa: en lugnare stad, Levante och Poniente avgör varje dag, och 75 m² med braskamin, kök och reserverad garageplats i AMARA Family & Surf.', robots: 'index, follow', canonical: 'auto' }
  }
};

const sourceHrefs = {
  tarifaViewpoints: 'https://turismodetarifa.com/que-hacer/parques-naturales-senderismo/',
  tarifaWind: 'https://www.juntadeandalucia.es/medioambiente/portal/landing-page-%C3%ADndice/-/asset_publisher/zX2ouZa4r1Rf/content/viento/20151'
} as const;

export const tarifaWinterStaysContent = {
  navLabel: l("Winter Stays", "Winteraufenthalte", "Estancias de invierno", "Winterverblijven", "Vintervistelser"),
  hero: {
    eyebrow: l("Winter stays · Tarifa", "Winteraufenthalte · Tarifa", "Estancias de invierno · Tarifa", "Winterverblijven · Tarifa", "Vintervistelser · Tarifa"),
    title: l(
      "Winter in Tarifa",
      "Winter in Tarifa",
      "Invierno en Tarifa",
      "Winter in Tarifa",
      "Vinter i Tarifa"
    ),
    subtitle: l(
      "Atlantic walks and a fire at home",
      "Atlantikspaziergänge und ein Feuer daheim",
      "Paseos junto al Atlántico y chimenea al volver",
      "Een wandeling langs de oceaan en thuis bij de haard",
      "Atlantpromenader och en brasa hemma"
    ),
    standfirst: l(
      "From Family & Surf it’s about 500 metres to Los Lances beach. On windy days you can walk through the sheltered lanes of the old town. The air conditioning units heat our apartment in winter, and you can light a fire in the living room for extra warmth. You have 75 m² over two floors, a kitchen, a washing machine and a reserved garage space. The supermarket is just across the road.",
      "Von Family & Surf geht ihr rund 500 Meter bis zum Strand von Los Lances. An windigen Tagen könnt ihr durch die geschützten Gassen der Altstadt spazieren. Im Winter heizt ihr unsere Wohnung mit den Klimaanlagen. Im Wohnzimmer sorgt der Holzkamin für zusätzliche Wärme. Auf zwei Etagen habt ihr 75 m² Platz, eine Küche und eine Waschmaschine. Der Supermarkt liegt gegenüber und in der Tiefgarage ist ein Stellplatz für euch reserviert.",
      "Desde Family & Surf tenéis unos 500 metros hasta la playa de Los Lances. Si sopla el viento, podéis pasear al abrigo de las murallas del casco antiguo. En invierno, los equipos de aire acondicionado calientan nuestro apartamento y la chimenea de leña aporta calor extra en el salón. Tenéis 75 m² en dos plantas, cocina, lavadora y una plaza de garaje reservada. El supermercado está justo enfrente.",
      "Vanuit Family & Surf lopen jullie zo’n 500 meter naar het strand van Los Lances. Op winderige dagen wandelen jullie beschut door de straatjes van de oude stad. In de winter verwarmen jullie ons appartement met de airco’s. De houthaard in de woonkamer zorgt voor extra warmte. Jullie hebben 75 m² verdeeld over twee verdiepingen, een keuken, een wasmachine en een eigen plek in de parkeergarage. De supermarkt ligt aan de overkant.",
      "Från Family & Surf har ni ungefär 500 meter till stranden Los Lances. När det blåser kan ni promenera i lä bland gränderna i gamla stan. På vintern värmer ni upp vår lägenhet med luftkonditioneringen. Braskaminen ger extra värme i vardagsrummet. Ni har 75 m² på två plan, kök, tvättmaskin och en reserverad plats i garaget. Mataffären ligger tvärs över gatan."
    ),
    note: l(
      "If one detail decides it for you, ask us before you book. We know the apartment.",
      "Wenn ein Detail für euch den Ausschlag gibt, fragt uns vor der Buchung. Wir kennen die Wohnung.",
      "Si hay un detalle que os decide, preguntadnos antes de reservar. Conocemos el apartamento.",
      "Als één detail de doorslag geeft, vraag het ons vóór het boeken. We kennen het appartement.",
      "Om en detalj avgör för er, fråga oss innan ni bokar. Vi känner lägenheten."
    ),
    updated: l(
      "As of December 2026",
      "Stand Dezember 2026",
      "Actualizado en diciembre de 2026",
      "Stand december 2026",
      "Uppdaterad december 2026"
    ),
    mark: l("WINTER", "WINTER", "INVIERNO", "WINTER", "VINTER")
  },
  facts: [
    {
      label: l("What sets the day", "Was den Tag bestimmt", "Lo que marca el día", "Wat de dag bepaalt", "Det som styr dagen"),
      value: l("Wind direction and gusts in the forecast", "Windrichtung und Böen in der Vorhersage", "Dirección del viento y rachas en la previsión", "Windrichting en windstoten in het weerbericht", "Vindriktning och byvindar i prognosen")
    },
    {
      label: l("At home", "Zu Hause", "En casa", "Thuis", "Hemma"),
      value: l("Fireplace · heating · kitchen · washing machine", "Kamin · Heizung · Küche · Waschmaschine", "Chimenea · calefacción · cocina · lavadora", "Haard · verwarming · keuken · wasmachine", "Kamin · värme · kök · tvättmaskin")
    },
    {
      label: l("On the doorstep", "Vor der Tür", "Al salir", "Voor de deur", "Utanför dörren"),
      value: l("Supermarket opposite, 500 m to Los Lances", "Supermarkt gegenüber, 500 m zu Los Lances", "Supermercado enfrente, 500 m a Los Lances", "Supermarkt tegenover, 500 m naar Los Lances", "Mataffär mitt emot, 500 m till Los Lances")
    },
    {
      label: l("For the car", "Fürs Auto", "Para el coche", "Voor de auto", "För bilen"),
      value: l("A reserved underground parking space", "Ein reservierter Tiefgaragenplatz", "Una plaza reservada en el garaje", "Een gereserveerde garageplaats", "En reserverad garageplats")
    }
  ],
  sections: [
    {
      id: "calmer-town",
      eyebrow: l("The town", "Der Ort", "El pueblo", "De stad", "Orten"),
      title: l(
        "A quieter walk into town",
        "Ein ruhigerer Weg in die Altstadt",
        "Un paseo más tranquilo al casco antiguo",
        "Rustiger wandelen naar de oude stad",
        "En lugnare promenad in till gamla stan"
      ),
      paragraphs: [
        l(
          "Summer here is transient: people arrive for the wind and move on. In winter we find the same faces in the supermarket and more room in the old town's lanes.",
          "Der Sommer hier ist flüchtig: Man kommt wegen des Windes und zieht weiter. Im Winter treffen wir dieselben Gesichter im Supermarkt und haben mehr Platz in den Gassen der Altstadt.",
          "El verano aquí es pasajero: se viene por el viento y se sigue camino. En invierno vemos las mismas caras en el supermercado y hay más sitio en las calles del casco antiguo.",
          "De zomer is hier vluchtig: mensen komen voor de wind en trekken verder. In de winter zien we dezelfde gezichten in de supermarkt en is er meer ruimte in de straatjes van de oude stad.",
          "Sommaren här är flyktig: man kommer för vinden och drar vidare. På vintern möter vi samma ansikten i mataffären och har mer plats i gamla stans gränder."
        ),
        l(
          "How much is open and how busy it feels changes from week to week; in January some restaurants take a break, and the beach and old town are yours.",
          "Wie viel offen hat und wie voll es sich anfühlt, wechselt von Woche zu Woche; im Januar haben manche Restaurants Pause, dafür gehören Strand und Altstadt euch.",
          "Cuánto está abierto y cuánta gente hay cambia de una semana a otra; en enero algunos restaurantes cierran unos días, y la playa y el casco antiguo son vuestros.",
          "Hoeveel er open is en hoe druk het voelt, wisselt per week; in januari houden sommige restaurants pauze, en dan zijn strand en oude stad van jullie.",
          "Hur mycket som är öppet och hur fullt det känns växlar från vecka till vecka; i januari har en del restauranger paus, och stranden och gamla stan är era."
        )
      ]
    },
    {
      id: "the-wind",
      eyebrow: l("The wind", "Der Wind", "El viento", "De wind", "Vinden"),
      title: l(
        "The wind on the day",
        "So weht der Wind an euren Tagen",
        "Levante o poniente: consultad el viento del día",
        "De wind op de dag zelf",
        "Vinden för dagen"
      ),
      paragraphs: [
        l(
          "Levante is the easterly and Poniente the westerly. Official information names them as the wind regimes that define the Strait, but neither name fixes a strength, a temperature or a season.",
          "Levante ist der Ostwind, Poniente der Westwind. Offizielle Informationen nennen sie als die prägenden Windlagen der Meerenge — festgelegt ist damit aber weder Stärke noch Temperatur noch Jahreszeit.",
          "El levante sopla del este y el poniente, del oeste. La fuerza y la temperatura del viento cambian según el día.",
          "Levante is de oostenwind en Poniente de westenwind. Officiële informatie noemt ze als de windregimes die de Straat bepalen, maar geen van beide namen legt kracht, temperatuur of seizoen vast.",
          "Levante är östanvinden och Poniente västanvinden. Officiell information pekar ut dem som de vindregimer som präglar sundet, men inget av namnen låser fast styrka, temperatur eller årstid."
        ),
        l(
          "**So plan the day, not the week.** When it blows hard, the old town and the inland walking routes are the better choice than an open beach — and that is exactly the kind of day the fireplace is for.",
          "**Plant deshalb den Tag, nicht die Woche.** Wenn es kräftig weht, sind Altstadt und die Wege im Hinterland die bessere Wahl als ein offener Strand — und genau für solche Tage ist der Kamin da.",
          "**Por eso planificad el día, no la semana.** Cuando sopla fuerte, el casco antiguo y las rutas del interior son mejor opción que una playa abierta, y para esos días está la chimenea.",
          "**Plan daarom de dag, niet de week.** Als het hard waait zijn de oude stad en de wandelroutes in het achterland een betere keuze dan een open strand — en precies voor zulke dagen is de haard er.",
          "**Planera därför dagen, inte veckan.** När det blåser hårt är gamla stan och lederna i inlandet ett bättre val än en öppen strand — och det är precis för sådana dagar kaminen finns."
        )
      ]
    },
    {
      id: "inside-family-surf",
      eyebrow: l("Family & Surf", "Family & Surf", "Family & Surf", "Family & Surf", "Family & Surf"),
      title: l(
        "75 m² over two floors",
        "75 m² auf zwei Etagen",
        "75 m² en dos plantas",
        "75 m² verdeeld over twee verdiepingen",
        "75 m² i två plan"
      ),
      paragraphs: [
        l(
          "Our apartment has two bedrooms and two bathrooms. The 12 m² balcony faces the Atlantic and has a wooden roof.",
          "In unserer Wohnung habt ihr zwei Schlafzimmer und zwei Bäder. Vom 12 m² großen Balkon mit Holzdach schaut ihr auf den Atlantik.",
          "Nuestro apartamento tiene dos dormitorios y dos baños. Desde el balcón de 12 m², cubierto con un techo de madera, se ve el Atlántico.",
          "Ons appartement heeft twee slaapkamers en twee badkamers. Vanaf het balkon van 12 m² met houten overkapping kijken jullie uit op de Atlantische Oceaan.",
          "Vår lägenhet har två sovrum och två badrum. Från balkongen på 12 m² med trätak har ni utsikt över Atlanten."
        ),
        l(
          "There are no steps outside and the lift goes to the apartment door. **Inside, steps lead up to the bedrooms** — worth knowing if stairs are a concern.",
          "Draußen gibt es keine Stufen, und der Aufzug fährt bis vor die Wohnungstür. **Drinnen führen Stufen hinauf zu den Schlafzimmern** — gut zu wissen, wenn Treppen für euch ein Thema sind.",
          "Fuera no hay escalones y el ascensor llega hasta la puerta del apartamento. **Dentro, unos escalones suben a los dormitorios**, conviene saberlo si las escaleras os preocupan.",
          "Buiten zijn er geen treden en de lift gaat tot aan de voordeur. **Binnen leiden treden omhoog naar de slaapkamers** — goed om te weten als trappen een punt zijn.",
          "Utomhus finns inga trappsteg och hissen går ända fram till lägenhetsdörren. **Inne leder trappsteg upp till sovrummen** — bra att veta om trappor är ett bekymmer."
        )
      ]
    },
    {
      id: "fire-and-wood",
      eyebrow: l("Fire & wood", "Feuer & Holz", "Fuego y leña", "Vuur & hout", "Eld & ved"),
      title: l(
        "An evening by the fire",
        "Ein Abend am Kamin",
        "Una tarde junto a la chimenea",
        "Een avond bij de haard",
        "En kväll vid brasan"
      ),
      paragraphs: [
        l(
          "The air conditioning units heat the apartment in winter. After a walk along Los Lances, you can light the wood-burning fireplace in the living room for extra warmth.",
          "Im Winter heizt ihr die Wohnung mit den Klimaanlagen. Nach einem Spaziergang am Strand von Los Lances könnt ihr im Wohnzimmer zusätzlich den Holzkamin anfeuern.",
          "En invierno podéis calentar el apartamento con el aire acondicionado. Al volver de un paseo por Los Lances, podéis encender la chimenea de leña para darle un poco más de calor al salón.",
          "In de winter verwarmen jullie het appartement met de airco’s. Na een wandeling over het strand van Los Lances kunnen jullie voor wat extra warmte de houthaard in de woonkamer aansteken.",
          "På vintern kan ni ställa in luftkonditioneringen på värme. Efter en promenad längs Los Lances kan ni också tända en brasa i vardagsrummet för extra värme."
        ),
        l(
          "We leave **wood for your first fire** in the apartment. You can buy more at the petrol station and take the bags straight from the underground garage to your door in the lift.",
          "**Das Holz fürs erste Feuer** legen wir euch bereit. Nachschub bekommt ihr an der Tankstelle. Von der Tiefgarage aus bringt ihr die Holzsäcke mit dem Aufzug direkt bis zur Wohnungstür.",
          "Os dejamos **leña para el primer fuego**. Si necesitáis más, podéis comprarla en la gasolinera y subir los sacos en ascensor desde el garaje hasta la puerta del apartamento.",
          "We leggen **hout voor het eerste vuur** voor jullie klaar. Bij het tankstation kunnen jullie extra hout kopen. Vanuit de parkeergarage nemen jullie de zakken met de lift mee tot aan de voordeur.",
          "Vi lägger fram **ved till den första brasan**. Behöver ni mer kan ni köpa ved på bensinstationen och ta med säckarna i hissen från garaget direkt till lägenhetsdörren."
        )
      ]
    },
    {
      id: "after-kiting",
      eyebrow: l("After kiting", "Nach dem Kiten", "Después de navegar", "Na het kiten", "Efter kiten"),
      title: l(
        "Where to put the wet wetsuit",
        "Wohin mit dem nassen Neopren?",
        "Dónde dejar el neopreno mojado",
        "Waar laat je het natte wetsuit?",
        "Var gör man av den våta våtdräkten?"
      ),
      paragraphs: [
        l(
          "Anyone who goes out on the water in winter brings back a thick, soaking wetsuit. The covered, 12 m² balcony is made for exactly that: **hang your gear here and let it drip**. The clammy Atlantic damp stays right outside the door, and inside by the fire it stays pleasantly dry.",
          "Auf dem überdachten, 12 m² großen Balkon könnt ihr nach dem Wassersport eure Neoprenanzüge aufhängen und abtropfen lassen. Drinnen könnt ihr euch am Kamin aufwärmen.",
          "Quien sale al agua en invierno vuelve con un traje grueso y empapado. El balcón cubierto de 12 m² está pensado justo para eso: **aquí colgáis el material y lo dejáis escurrir**. Así la humedad pegajosa del Atlántico se queda en la puerta, y dentro, junto al fuego, todo se mantiene agradablemente seco.",
          "Wie in de winter het water op gaat, komt terug met een dik, kletsnat pak. Het overdekte balkon van 12 m² is daar precies voor: **hang je materiaal hier op en laat het uitlekken**. Zo blijft de klamme Atlantische vochtigheid buiten de deur, en binnen bij het vuur blijft het aangenaam droog.",
          "Den som ger sig ut på vattnet på vintern kommer hem med en tjock, dyblöt dräkt. Den överbyggda balkongen på 12 m² är gjord just för det: **häng upp utrustningen här och låt den rinna av**. Så stannar den råa Atlantfukten utanför dörren, och inne vid elden håller det sig behagligt torrt."
        )
      ]
    },
    {
      id: "staying-longer",
      eyebrow: l("Staying longer", "Länger bleiben", "Quedarse más", "Langer blijven", "Stanna längre"),
      title: l(
        "Equipped for several weeks",
        "Ausgestattet für mehrere Wochen",
        "Equipado para varias semanas",
        "Uitgerust voor meerdere weken",
        "Utrustad för flera veckor"
      ),
      paragraphs: [
        l(
          "Our apartment has a fully equipped kitchen and a washing machine. There’s a place to work with fast fibre Wi-Fi and power sockets close at hand. The supermarket is across the road, Los Lances beach is about 500 metres away and you can walk into the old town.",
          "In unserer Wohnung habt ihr eine voll ausgestattete Küche und eine Waschmaschine. Am Arbeitsplatz gibt es schnelles Glasfaser-WLAN und Steckdosen in Reichweite. Der Supermarkt liegt gegenüber, zum Strand von Los Lances sind es rund 500 Meter und in die Altstadt kommt ihr zu Fuß.",
          "En nuestro apartamento tenéis cocina equipada, lavadora y un espacio para trabajar con wifi de fibra y enchufes a mano. El supermercado está enfrente y la playa de Los Lances, a unos 500 metros. Al casco antiguo podéis ir andando.",
          "In ons appartement hebben jullie een volledig uitgeruste keuken en een wasmachine. Bij de werkplek zijn stopcontacten binnen handbereik en er is snelle wifi via glasvezel. De supermarkt ligt aan de overkant, het strand van Los Lances op zo’n 500 meter. Jullie lopen in tien tot vijftien minuten naar de oude stad.",
          "I vår lägenhet har ni ett fullt utrustat kök, tvättmaskin och en arbetsplats med snabbt wifi via fiber och eluttag inom räckhåll. Mataffären ligger mitt emot huset och det är ungefär 500 meter till stranden Los Lances. Till gamla stan kan ni promenera."
        ),
        l(
          "**You have a reserved space in the underground garage.** If you book directly with us for eight nights or more, we also clean the apartment once about halfway through your stay.",
          "**In der Tiefgarage ist ein Stellplatz für euch reserviert.** Wenn ihr direkt bei uns bucht und mindestens acht Nächte bleibt, ist eine Reinigung etwa zur Hälfte eures Aufenthalts inklusive.",
          "**Tenéis una plaza reservada en el garaje subterráneo.** Si reserváis directamente con nosotros ocho noches o más, incluimos una limpieza del apartamento hacia la mitad de la estancia.",
          "**In de parkeergarage is een plek voor jullie gereserveerd.** Boeken jullie rechtstreeks bij ons voor acht nachten of langer, dan maken we het appartement halverwege jullie verblijf een keer schoon.",
          "**Ni har en reserverad plats i garaget under huset.** När ni bokar direkt hos oss och stannar minst åtta nätter ingår en städning ungefär halvvägs genom vistelsen."
        )
      ]
    },
    {
      id: "around-christmas",
      eyebrow: l("In the village", "Vor Ort", "En el pueblo", "In de stad", "På plats"),
      title: l(
        "Around Christmas there is more going on",
        "Rund um Weihnachten ist mehr los",
        "En Navidad hay más movimiento",
        "Rond kerst is er meer te doen",
        "Kring jul händer det mer"
      ),
      paragraphs: [
        l(
          "Tarifa most recently published a municipal Christmas programme running from late November to 5 January. Whether and how it happens again is decided each year.",
          "Tarifa hat zuletzt ein städtisches Weihnachtsprogramm von Ende November bis zum 5. Januar veröffentlicht. Ob und wie es wiederkommt, wird jedes Jahr neu entschieden.",
          "El Ayuntamiento anuncia el programa de Navidad de cada año. Consultad allí las fechas y actividades.",
          "Tarifa publiceerde het laatst een gemeentelijk kerstprogramma van eind november tot 5 januari. Of en hoe het terugkomt, wordt elk jaar opnieuw bepaald.",
          "Tarifa publicerade senast ett kommunalt julprogram från slutet av november till 5 januari. Om och hur det återkommer avgörs varje år."
        ),
        l(
          "The same goes for restaurants and shops: some shorten their hours in winter. **Send us your dates and we will tell you what is running that week.**",
          "Dasselbe gilt für Restaurants und Geschäfte: Manche verkürzen im Winter ihre Zeiten. **Schickt uns eure Reisedaten, dann sagen wir euch, was in der Woche läuft.**",
          "Lo mismo con restaurantes y tiendas: algunos reducen horario en invierno. **Escribidnos vuestras fechas y os decimos qué funciona esa semana.**",
          "Hetzelfde geldt voor restaurants en winkels: sommige verkorten in de winter hun tijden. **Stuur ons jullie data, dan zeggen we wat er die week draait.**",
          "Detsamma gäller restauranger och butiker: vissa kortar sina tider på vintern. **Skicka era datum, så berättar vi vad som är igång den veckan.**"
        )
      ]
    }
  ],
  related: {
    eyebrow: l("Keep reading", "Weiterlesen", "Seguir leyendo", "Verder lezen", "Läs vidare"),
    title: l(
      "Wind, coast and everyday Tarifa",
      "Wind, Küste und der Alltag in Tarifa",
      "Viento, costa y el día a día en Tarifa",
      "Wind, kust en het dagelijks leven in Tarifa",
      "Vind, kust och vardagen i Tarifa"
    ),
    links: [
      {
        token: "tarifa_weather" as LinkToken,
        label: l("Weather & Seasons", "Wetter & Jahreszeiten", "Clima y estaciones", "Weer & seizoenen", "Väder & årstider"),
        text: l("How the year runs at the Strait, and where the forecast takes over.", "Wie das Jahr an der Meerenge verläuft — und ab wann die Vorhersage zählt.", "Cómo transcurre el año en el Estrecho y dónde empieza la previsión.", "Hoe het jaar aan de Straat verloopt en waar de verwachting het overneemt.", "Hur året löper vid sundet och var prognosen tar vid.")
      },
      {
        token: "tarifa_beaches_authority" as LinkToken,
        label: l("Beaches", "Strände", "Playas", "Stranden", "Stränder"),
        text: l("Which stretch of coast suits which wind, and how to reach it.", "Welcher Küstenabschnitt zu welchem Wind passt und wie ihr hinkommt.", "Qué tramo de costa encaja con cada viento y cómo llegar.", "Welk stuk kust bij welke wind past en hoe je er komt.", "Vilken kuststräcka som passar vilken vind och hur ni tar er dit.")
      },
      {
        token: "tarifa_wind_kitesurfing_authority" as LinkToken,
        label: l("Wind & Kitesurfing", "Wind & Kitesurfen", "Viento y kitesurf", "Wind & kitesurfen", "Vind & kitesurfing"),
        text: l("What Levante and Poniente mean on the water.", "Was Levante und Poniente auf dem Wasser bedeuten.", "Qué significan Levante y Poniente en el agua.", "Wat Levante en Poniente op het water betekenen.", "Vad Levante och Poniente betyder på vattnet.")
      },
      {
        token: "tarifa_daily_life" as LinkToken,
        label: l("Daily Life & Essentials", "Alltag & Versorgung", "Vida diaria y servicios", "Dagelijks leven & voorzieningen", "Vardag & service"),
        text: l("Shops, bakeries and the practical side of a longer stay.", "Geschäfte, Bäckereien und die praktische Seite eines längeren Aufenthalts.", "Tiendas, panaderías y la parte práctica de una estancia larga.", "Winkels, bakkers en de praktische kant van een langer verblijf.", "Butiker, bagerier och det praktiska kring en längre vistelse.")
      },
      {
        token: "tarifa" as LinkToken,
        label: l("Tarifa", "Tarifa", "Tarifa", "Tarifa", "Tarifa"),
        text: l("Where the town sits between two seas and two continents.", "Wo der Ort zwischen zwei Meeren und zwei Kontinenten liegt.", "Dónde queda el pueblo entre dos mares y dos continentes.", "Waar de stad ligt tussen twee zeeën en twee continenten.", "Var orten ligger mellan två hav och två kontinenter.")
      }
    ]
  },
  sources: {
    eyebrow: l("Explore further", "Mehr erfahren", "Explorar más", "Meer ontdekken", "Utforska mer"),
    title: l("Where these details come from", "Woher diese Angaben kommen", "De dónde salen estos datos", "Waar deze gegevens vandaan komen", "Varifrån uppgifterna kommer"),
    intro: l(
      "The wind names come from official Junta information and the walking routes from Tarifa's tourism office. Everything about AMARA Family & Surf comes from us.",
      "Die Windbezeichnungen stammen aus offiziellen Informationen der Junta, die Wanderwege vom Tourismusbüro Tarifa. Alles zu AMARA Family & Surf kommt von uns.",
      "Los nombres de los vientos proceden de información oficial de la Junta y las rutas de la oficina de turismo de Tarifa. Todo lo relativo a AMARA Family & Surf viene de nosotros.",
      "De windnamen komen uit officiële informatie van de Junta en de wandelroutes van het toeristenbureau van Tarifa. Alles over AMARA Family & Surf komt van ons.",
      "Vindnamnen kommer från officiell information från Junta och vandringslederna från Tarifas turistbyrå. Allt om AMARA Family & Surf kommer från oss."
    ),
    checked: l("As of October 2026", "Stand Oktober 2026", "Actualizado en octubre de 2026", "Stand oktober 2026", "Uppdaterad oktober 2026"),
    links: [
      {
        label: l("Junta de Andalucía · wind in the Strait", "Junta de Andalucía · Wind an der Meerenge", "Junta de Andalucía · el viento en el Estrecho", "Junta de Andalucía · wind in de Straat", "Junta de Andalucía · vinden i sundet"),
        text: l("Levante and Poniente as the defining wind regimes, without seasonal frequency.", "Levante und Poniente als prägende Windlagen, ohne Aussage zur Häufigkeit je Saison.", "Levante y Poniente como regímenes definitorios, sin frecuencia estacional.", "Levante en Poniente als bepalende windregimes, zonder seizoensfrequentie.", "Levante och Poniente som de definierande vindregimerna, utan säsongsfrekvens."),
        href: sourceHrefs.tarifaWind
      },
      {
        label: l("Turismo de Tarifa · parks and walking routes", "Turismo de Tarifa · Parks und Wanderwege", "Turismo de Tarifa · parques y rutas", "Turismo de Tarifa · parken en wandelroutes", "Turismo de Tarifa · parker och vandringsleder"),
        text: l("The inland routes that work when the coast is too exposed.", "Die Wege im Hinterland, die funktionieren, wenn die Küste zu offen liegt.", "Las rutas del interior que funcionan cuando la costa está demasiado expuesta.", "De routes in het achterland die werken als de kust te open ligt.", "Lederna i inlandet som fungerar när kusten är för utsatt."),
        href: sourceHrefs.tarifaViewpoints
      }
    ]
  },
  closing: {
    eyebrow: l("Winter at AMARA", "Winter bei AMARA", "Invierno en AMARA", "Winter bij AMARA", "Vinter hos AMARA"),
    title: l(
      "Winter days at Family & Surf",
      "Wintertage bei Family & Surf",
      "Días de invierno en Family & Surf",
      "Winterdagen bij Family & Surf",
      "Vinterdagar på Family & Surf"
    ),
    body: l(
      "For a few nights or a longer winter stay, you can cook at home, walk into town and warm up by the fireplace when you come back. Check Family & Surf for your dates.",
      "Für ein paar Nächte oder einen längeren Winteraufenthalt könnt ihr bei uns kochen, zu Fuß in den Ort gehen und euch nach der Rückkehr am Kamin wärmen. Für eure Daten seht ihr, wann Family & Surf frei ist.",
      "Para unas noches o una estancia más larga, podéis cocinar en casa, ir al centro andando y calentaros junto a la chimenea al volver. Consultad si Family & Surf está libre para vuestras fechas.",
      "Voor een paar nachten of een langer winterverblijf kunnen jullie thuis koken, lopend naar de stad en na thuiskomst opwarmen bij de haard. Bekijk of Family & Surf vrij is op jullie data.",
      "För några nätter eller en längre vintervistelse kan ni laga mat hemma, gå in till stan och värma er vid brasan när ni kommer tillbaka. Se om Family & Surf är ledig på era datum."
    ),
    locationLabel: l("Explore Tarifa's location", "Tarifas Lage entdecken", "Descubrir la ubicación de Tarifa", "Ontdek de ligging van Tarifa", "Upptäck Tarifas läge"),
    propertyLabel: l("View AMARA Family & Surf", "AMARA Family & Surf ansehen", "Ver AMARA Family & Surf", "Bekijk AMARA Family & Surf", "Se AMARA Family & Surf")
  }
};
