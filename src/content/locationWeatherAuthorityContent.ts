import { resolveLocale, type LocalizedText, type LocalizedTextList } from '../types/content';
import type { AmaraAuthoringSeo, AmaraLanguage } from '../types/seo';
import type { LinkToken } from '../lib/linkResolver';
import type { LocationGuideIconName } from '../components/location/locationGuideIconContract';
import type { WeatherAuthorityContent } from '../page-families/location-authority/weatherAuthority';
import { climateDataSourceUrls } from './locationClimateData';

export type WeatherDestination = 'frigiliana' | 'nerja' | 'tarifa';

export const weatherDestinationNames: Record<WeatherDestination, string> = {
  frigiliana: 'Frigiliana',
  nerja: 'Nerja',
  tarifa: 'Tarifa'
};

export const weatherForecastUrls: Record<WeatherDestination, string> = {
  frigiliana: 'https://www.aemet.es/es/eltiempo/prediccion/municipios/frigiliana-id29053',
  nerja: 'https://www.aemet.es/es/eltiempo/prediccion/municipios/nerja-id29075',
  tarifa: 'https://www.aemet.es/es/eltiempo/prediccion/municipios/tarifa-id11035'
};

const tarifaNormalsUrl = 'https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?k=and&l=6001';
const juntaWindUrl = 'https://www.juntadeandalucia.es/medioambiente/portal/landing-page/-/asset_publisher/4V1kD5gLiJkq/content/viento/20151';
const dwdBerlinDailyMaxNormalsUrl = 'https://opendata.dwd.de/climate_environment/CDC/observations_global/CLIMAT/multi_annual/air_temperature_mean_of_daily_max/1991_2020.txt';
const metOfficeLondonNormalsUrl = 'https://www.metoffice.gov.uk/research/climate/maps-and-data/location-specific-long-term-averages/gcpsvg3nc';
const aemetMadridNormalsUrl = 'https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?k=&l=3195';
const knmiAmsterdamNormalsUrl = 'https://cdn.knmi.nl/knmi/map/page/klimatologie/klimaatatlas/tabel/stationsdata/klimtab_9120_240.pdf';
const smhiStockholmNormalsUrl = 'https://www.smhi.se/download/18.18f5a56618fc9f08e8313e99/1741339945094/Tmax-1991-2020.xlsx';
const aemetAndalusiaNormalsUrl = 'https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos';

interface SharedLocale {
  seoTitle: (place: string) => string;
  h1: (place: string) => string;
  h1Sub: string;
  eyebrow: (place: string) => string;
  table: WeatherAuthorityContent['table'];
  seasonEyebrow: string;
  seasonTitle: string;
  seasonIntro: string;
  seasonPlanningLabel: string;
  seasons: Array<{ period: string; title: string; planning: string }>;
  bestEyebrow: string;
  bestTitle: string;
  bestIntro: string;
  intentTitles: string[];
  practicalEyebrow: string;
  practicalTitle: string;
  practicalIntro: string;
  packTitle: string;
  packItems: string[];
  forecastEyebrow: string;
  forecastTitle: string;
  forecastParagraphs: string[];
  forecastCta: string;
  sourcesEyebrow: string;
  sourcesTitle: string;
  sourcesIntro: string;
  sourcesChecked: string;
  modelSourceText: string;
  forecastSourceText: string;
  relatedEyebrow: string;
  relatedTitle: string;
  closingEyebrow: string;
  primaryLabel: string;
  secondaryLabel: string;
}

const shared: Record<AmaraLanguage, SharedLocale> = {
  en: {
    seoTitle: (place) => `${place} Weather: Climate, Seasons & Best Time to Visit`,
    h1: (place) => `${place} weather`, h1Sub: 'Climate, seasons & best time to visit',
    eyebrow: (place) => `Weather & climate · ${place}`,
    table: {
      eyebrow: '12-month climate profile', title: 'Temperature, rain and sun — month by month',
      intro: 'If a round trip inland is on your list, put it in spring or autumn. July averages in Sevilla and Córdoba run some five to six degrees above the coast — in high summer that is a different proposition altogether. For a familiar yardstick: the July average maximum at Heathrow is just under 24 degrees.',
      labels: { month: 'Month', high: 'Avg. daily high', max: 'Record high', low: 'Avg. minimum', rain: 'Rainfall', sunHours: 'Sun / day', temperature: 'Average maximum / minimum', rainfall: 'Monthly rainfall', details: 'Monthly values in detail' },
      sourceTitle: 'What these numbers are, and are not', sourceText: 'The figures come from Climate-Data.org. The provider returns the same values for Nerja and Frigiliana, so this is a regional picture rather than a village climate. And if you come across the sign in neighbouring Torrox: that “best climate in Europe” comes from a 2008 comparison between Torrox and 21 other Mediterranean coastal towns, commissioned by a company based there. It says little about Europe and nothing about Frigiliana. So you will find no superlatives here, only monthly figures.'
    },
    seasonEyebrow: 'The year in four parts', seasonTitle: 'Spring, summer, autumn and winter', seasonIntro: 'How the four seasons feel here — as a tendency, not a promise.', seasonPlanningLabel: 'What to expect',
    seasons: [
      { period: 'March – May', title: 'Spring', planning: 'Bring layers and keep one rain option; conditions can still change across a multi-day stay.' },
      { period: 'June – August', title: 'Summer', planning: 'Move exposed walks away from midday and carry water, shade and sun protection.' },
      { period: 'September – November', title: 'Autumn', planning: 'September can still feel like summer; by November rain is more likely.' },
      { period: 'December – February', title: 'Winter', planning: 'Pack for cooler evenings and mixed weather, even when a bright afternoon feels mild.' }
    ],
    bestEyebrow: 'What we recommend, by season', bestTitle: 'What is most fun when', bestIntro: 'Each season has its own good days. Below is which of them suits which kind of stay.', intentTitles: ['Beach & long evenings', 'Walking & exploring', 'Quieter town rhythm', 'Longer winter stay'],
    practicalEyebrow: 'On the ground', practicalTitle: 'What the siesta does to your day', practicalIntro: 'The table tells you what a month usually looks like. How a single day actually runs here is another question.', packTitle: 'What to bring', packItems: [],
    forecastEyebrow: 'Current weather', forecastTitle: 'Use AEMET for the actual travel dates', forecastParagraphs: ['The numbers above are long-term averages — useful for deciding which month suits you.', 'For your actual dates, use AEMET’s municipal forecast and warnings. They describe the main settlement, so a beach, a hillside or a sheltered street can still differ.'], forecastCta: 'Open the official AEMET forecast',
    sourcesEyebrow: 'Explore further', sourcesTitle: 'Links to look into it yourself', sourcesIntro: 'The monthly figures come from Climate-Data.org, the daily forecast from AEMET.', sourcesChecked: 'As of October 2026', modelSourceText: 'Monthly baseline for temperature, rainfall and sunshine.', forecastSourceText: 'Official municipal forecast and weather-warning reference.',
    relatedEyebrow: 'What follows from this', relatedTitle: 'What else you will want to know',
    closingEyebrow: 'Also worth knowing', primaryLabel: 'Explore the location guide', secondaryLabel: 'Where in town you sleep'
  },
  de: {
    seoTitle: (place) => `Wetter in ${place}: Klima, Jahreszeiten & beste Reisezeit`,
    h1: (place) => `Wetter in ${place}`, h1Sub: 'Klima, Jahreszeiten & beste Reisezeit',
    eyebrow: (place) => `Wetter & Klima · ${place}`,
    table: {
      eyebrow: 'Klimaprofil für 12 Monate', title: 'Temperatur, Regen und Sonne – Monat für Monat',
      intro: 'Die Tabelle zeigt euch schnell, wie sich das Jahr verändert. Im Sommer plant ihr steile Wege früh oder spät, im Winter gehört eine Jacke für den Abend ins Gepäck. Für eine Rundreise nach Sevilla oder Córdoba sind Frühjahr und Herbst meist angenehmer als der Hochsommer — im Binnenland wird es dann deutlich heißer als an der Küste.',
      labels: { month: 'Monat', high: 'Ø-Tageshoch', max: 'Rekord', low: 'Mittl. Minimum', rain: 'Niederschlag', sunHours: 'Sonne / Tag', temperature: 'Mittleres Maximum / Minimum', rainfall: 'Monatsniederschlag', details: 'Monatswerte im Detail' },
      sourceTitle: 'So lest ihr die Monatswerte', sourceText: 'Die Werte kommen von Climate-Data.org und geben euch eine regionale Orientierung für Nerja und Frigiliana. Für eure konkreten Reisetage ergänzt die aktuelle AEMET-Vorhersage dieses langfristige Monatsbild.'
    },
    seasonEyebrow: 'Das Jahr in vier Teilen', seasonTitle: 'Frühling, Sommer, Herbst und Winter', seasonIntro: 'So erleben wir die vier Jahreszeiten hier typischerweise.', seasonPlanningLabel: 'Was euch erwartet',
    seasons: [
      { period: 'März – Mai', title: 'Frühling', planning: 'Über mehrere Tage kann das Wetter noch wechseln. Eine Jacke und etwas gegen Regen gehören dazu.' },
      { period: 'Juni – August', title: 'Sommer', planning: 'Zwischen zwölf und fünf bleibt ihr besser im Schatten. Der Rest des Tages gehört euch.' },
      { period: 'September – November', title: 'Herbst', planning: 'September fühlt sich oft noch sommerlich an, im November wird Regen wahrscheinlicher.' },
      { period: 'Dezember – Februar', title: 'Winter', planning: 'Der Nachmittag kann mild sein und der Abend trotzdem kühl. Eine Jacke lohnt sich.' }
    ],
    bestEyebrow: 'Direkt aus den Monatswerten', bestTitle: 'Was diese Werte für eure Reise bedeuten', bestIntro: 'Aus den Monatswerten ergeben sich vier einfache Reiseideen — für Strandtage, Wege in die Berge, eine Rundreise und einen ruhigen Winter im Dorf.', intentTitles: ['Strand & lange Abende', 'Wandern & Rundreise', 'Ruhigerer Ortsrhythmus', 'Längerer Winteraufenthalt'],
    practicalEyebrow: 'Vor Ort', practicalTitle: 'Was die Siesta mit eurem Tag macht', practicalIntro: 'Die Tabelle sagt euch, wie ein Monat gewöhnlich aussieht. Wie ein einzelner Tag hier abläuft, ist eine andere Frage.', packTitle: 'Was mit muss', packItems: [],
    forecastEyebrow: 'Aktuelles Wetter', forecastTitle: 'Für eure Reisedaten zählt AEMET', forecastParagraphs: ['Die Zahlen oben sind Langzeitmittel — gut für die Frage, welcher Monat zu euch passt.', 'Für eure konkreten Reisedaten nutzt ihr die Gemeindeprognose und die Warnungen von AEMET. Sie gelten für den Hauptort; ein Strand, ein Hang oder eine geschützte Gasse kann davon abweichen.'], forecastCta: 'Amtliche AEMET-Vorhersage öffnen',
    sourcesEyebrow: 'Mehr erfahren', sourcesTitle: 'Weiterführende Links', sourcesIntro: 'Die Monatswerte kommen von Climate-Data.org, die Tagesvorhersage von AEMET.', sourcesChecked: 'Stand Oktober 2026', modelSourceText: 'Monatliche Basiswerte für Temperatur, Niederschlag und Sonne.', forecastSourceText: 'Amtliche Gemeindeprognose und Referenz für Wetterwarnungen.',
    relatedEyebrow: 'Was daraus folgt', relatedTitle: 'Was ihr sonst noch wissen wollt',
    closingEyebrow: 'Auch interessant', primaryLabel: 'Wie der Ort aufgebaut ist', secondaryLabel: 'Wo im Ort ihr wohnt'
  },
  es: {
    seoTitle: (place) => `Tiempo en ${place}: clima, estaciones y mejor época`,
    h1: (place) => `Tiempo en ${place}`, h1Sub: 'Clima, estaciones y mejor época para viajar',
    eyebrow: (place) => `Tiempo y clima · ${place}`,
    table: {
      eyebrow: 'Perfil climático de 12 meses', title: 'Temperatura, lluvia y sol — mes a mes',
      intro: 'Si lleváis una ruta por el interior en la lista, dejadla para la primavera o el otoño. Las medias de julio en Sevilla y Córdoba están unos cinco o seis grados por encima de la costa: en pleno verano eso es otra cosa.',
      labels: { month: 'Mes', high: 'Máxima media', max: 'Récord', low: 'Mínima media', rain: 'Lluvia', sunHours: 'Sol / día', temperature: 'Máxima / mínima media', rainfall: 'Lluvia mensual', details: 'Valores mensuales en detalle' },
      sourceTitle: 'Qué son estas cifras y qué no', sourceText: 'Los datos son de Climate-Data.org. El proveedor da los mismos valores para Nerja y Frigiliana, así que es una imagen regional y no un clima de pueblo. Y si os topáis con el cartel de Torrox: ese “mejor clima de Europa” viene de una comparación de 2008 entre Torrox y otras 21 localidades costeras del Mediterráneo, encargada por una empresa de allí. Dice poco de Europa y nada de Frigiliana. Por eso aquí no hay superlativos, solo valores mensuales.'
    },
    seasonEyebrow: 'El año en cuatro partes', seasonTitle: 'Primavera, verano, otoño e invierno', seasonIntro: 'Así se sienten aquí las cuatro estaciones: como tendencia, no como promesa.', seasonPlanningLabel: 'Qué os vais a encontrar',
    seasons: [
      { period: 'Marzo – mayo', title: 'Primavera', planning: 'Llevad capas y una opción para la lluvia; el tiempo aún puede variar durante varios días.' },
      { period: 'Junio – agosto', title: 'Verano', planning: 'Evitad los recorridos expuestos al mediodía y llevad agua, sombra y protección solar.' },
      { period: 'Septiembre – noviembre', title: 'Otoño', planning: 'Septiembre suele seguir siendo veraniego; en noviembre la lluvia es más probable.' },
      { period: 'Diciembre – febrero', title: 'Invierno', planning: 'Preparad capas para tardes frescas y tiempo cambiante, aunque el mediodía resulte suave.' }
    ],
    bestEyebrow: 'Lo que recomendamos, según la época', bestTitle: 'Qué apetece más en cada época', bestIntro: 'Cada estación tiene sus buenos días. Aquí veréis cuáles encajan con cada tipo de estancia.', intentTitles: ['Playa y tardes largas', 'Caminar y explorar', 'Un ritmo más tranquilo', 'Una estancia larga en invierno'],
    practicalEyebrow: 'Sobre el terreno', practicalTitle: 'Qué le hace la siesta a vuestro día', practicalIntro: 'La tabla os dice cómo suele ser un mes. Cómo transcurre aquí un día concreto es otra cuestión.', packTitle: 'Qué llevar', packItems: [],
    forecastEyebrow: 'Tiempo actual', forecastTitle: 'Para las fechas reales, consultad AEMET', forecastParagraphs: ['Las cifras de arriba son medias a largo plazo: útiles para decidir qué mes encaja.', 'Para vuestras fechas concretas, usad la predicción municipal y los avisos de AEMET. Se refieren al núcleo principal, así que una playa, una ladera o una calle protegida pueden variar.'], forecastCta: 'Abrir la previsión oficial de AEMET',
    sourcesEyebrow: 'Explorar más', sourcesTitle: 'Enlaces para saber más', sourcesIntro: 'Los valores mensuales vienen de Climate-Data.org y la previsión diaria de AEMET.', sourcesChecked: 'Actualizado en octubre de 2026', modelSourceText: 'Base mensual de temperatura, lluvia y sol.', forecastSourceText: 'Predicción municipal oficial y referencia para avisos meteorológicos.',
    relatedEyebrow: 'Lo que se sigue de esto', relatedTitle: 'Lo demás que querréis saber',
    closingEyebrow: 'También interesa', primaryLabel: 'Descubrir la guía de ubicación', secondaryLabel: 'En qué parte del pueblo dormís'
  },
  nl: {
    seoTitle: (place) => `Weer in ${place}: klimaat, seizoenen & beste reistijd`,
    h1: (place) => `Weer in ${place}`, h1Sub: 'Klimaat, seizoenen & beste reistijd',
    eyebrow: (place) => `Weer & klimaat · ${place}`,
    table: {
      eyebrow: 'Klimaatprofiel van 12 maanden', title: 'Temperatuur, regen en zon — maand voor maand',
      intro: 'Staat er een rondrit door het binnenland op je lijstje: doe die in het voorjaar of de herfst. De julygemiddelden in Sevilla en Córdoba liggen zo’n vijf tot zes graden boven die aan de kust — in de hoogzomer is dat iets heel anders.',
      labels: { month: 'Maand', high: 'Gem. dagmaximum', max: 'Record', low: 'Gem. minimum', rain: 'Neerslag', sunHours: 'Zon / dag', temperature: 'Gemiddeld maximum / minimum', rainfall: 'Maandneerslag', details: 'Maandwaarden in detail' },
      sourceTitle: 'Wat deze cijfers wel en niet zijn', sourceText: 'De cijfers komen van Climate-Data.org. De aanbieder geeft Nerja en Frigiliana dezelfde waarden, dus dit is een regionaal beeld en geen dorpsklimaat. En mocht je het bord in buurgemeente Torrox tegenkomen: dat “beste klimaat van Europa” komt uit een vergelijking uit 2008 tussen Torrox en 21 andere mediterrane kustplaatsen, in opdracht van een bedrijf daar. Over Europa zegt het weinig en over Frigiliana niets. Daarom vind je hier geen superlatieven, alleen maandwaarden.'
    },
    seasonEyebrow: 'Het jaar in vier delen', seasonTitle: 'Lente, zomer, herfst en winter', seasonIntro: 'Zo voelen de vier seizoenen hier aan — als tendens, niet als belofte.', seasonPlanningLabel: 'Wat je kunt verwachten',
    seasons: [
      { period: 'Maart – mei', title: 'Lente', planning: 'Neem laagjes en een regenoptie mee; het weer kan tijdens meerdere dagen nog wisselen.' },
      { period: 'Juni – augustus', title: 'Zomer', planning: 'Plan open routes buiten de middagwarmte en neem water, schaduw en zonbescherming serieus.' },
      { period: 'September – november', title: 'Herfst', planning: 'September voelt vaak nog zomers; in november wordt regen waarschijnlijker.' },
      { period: 'December – februari', title: 'Winter', planning: 'Pak voor koelere avonden en wisselvallig weer, ook wanneer de middag zacht aanvoelt.' }
    ],
    bestEyebrow: 'Wat wij aanraden, per seizoen', bestTitle: 'Wat wanneer het leukst is', bestIntro: 'Elk seizoen heeft zijn eigen goede dagen. Hieronder staat welke bij welk verblijf passen.', intentTitles: ['Strand en lange avonden', 'Wandelen en ontdekken', 'Een rustiger ritme', 'Een langer winterverblijf'],
    practicalEyebrow: 'Ter plaatse', practicalTitle: 'Wat de siësta met je dag doet', practicalIntro: 'De tabel vertelt je hoe een maand er meestal uitziet. Hoe een enkele dag hier verloopt, is een andere vraag.', packTitle: 'Wat mee moet', packItems: [],
    forecastEyebrow: 'Actueel weer', forecastTitle: 'Gebruik AEMET voor de echte reisdata', forecastParagraphs: ['De cijfers hierboven zijn langjarige gemiddelden — handig om te bepalen welke maand past.', 'Gebruik voor jullie eigen data de gemeentelijke verwachting en waarschuwingen van AEMET. Die gelden voor de hoofdplaats, dus een strand, een helling of een beschutte straat kan afwijken.'], forecastCta: 'Open de officiële AEMET-verwachting',
    sourcesEyebrow: 'Meer ontdekken', sourcesTitle: 'Links om zelf verder te kijken', sourcesIntro: 'De maandwaarden komen van Climate-Data.org, de dagverwachting van AEMET.', sourcesChecked: 'Stand oktober 2026', modelSourceText: 'Maandelijkse basis voor temperatuur, neerslag en zon.', forecastSourceText: 'Officiële gemeentelijke verwachting en referentie voor weerwaarschuwingen.',
    relatedEyebrow: 'Wat hieruit volgt', relatedTitle: 'Wat je verder wilt weten',
    closingEyebrow: 'Ook interessant', primaryLabel: 'Ontdek de locatiegids', secondaryLabel: 'Waar in de plaats je slaapt'
  },
  sv: {
    seoTitle: (place) => `Väder i ${place}: klimat, årstider & bästa restid`,
    h1: (place) => `Väder i ${place}`, h1Sub: 'Klimat, årstider & bästa restid',
    eyebrow: (place) => `Väder & klimat · ${place}`,
    table: {
      eyebrow: 'Klimatprofil för 12 månader', title: 'Temperatur, regn och sol – månad för månad',
      intro: 'Står en rundresa i inlandet på listan — lägg den på våren eller hösten. Julimedelvärdena i Sevilla och Córdoba ligger ungefär fem till sex grader över kustens; mitt i sommaren är det något helt annat. Som hemmamått: julimedelvärdet för dygnets högsta i Stockholm är 23,5 grader.',
      labels: { month: 'Månad', high: 'Medelmax', max: 'Rekord', low: 'Medelminimum', rain: 'Nederbörd', sunHours: 'Sol / dag', temperature: 'Medelmaximum / minimum', rainfall: 'Månadsnederbörd', details: 'Månadsvärden i detalj' },
      sourceTitle: 'Vad siffrorna är – och inte är', sourceText: 'Siffrorna kommer från Climate-Data.org. Leverantören ger samma värden för Nerja och Frigiliana, så det här är en regional bild och inte ett byklimat. Och om ni stöter på skylten i grannorten Torrox: det “bästa klimatet i Europa” kommer från en jämförelse från 2008 mellan Torrox och 21 andra kustorter vid Medelhavet, beställd av ett företag på orten. Om Europa säger det lite och om Frigiliana ingenting. Därför hittar ni inga superlativ här, bara månadsvärden.'
    },
    seasonEyebrow: 'Året i fyra delar', seasonTitle: 'Vår, sommar, höst och vinter', seasonIntro: 'Så känns de fyra årstiderna här — som tendens, inte som löfte.', seasonPlanningLabel: 'Vad ni kan vänta er',
    seasons: [
      { period: 'Mars – maj', title: 'Vår', planning: 'Ta med lager och ett regnalternativ; vädret kan fortfarande växla under flera dagar.' },
      { period: 'Juni – augusti', title: 'Sommar', planning: 'Flytta exponerade promenader från middagen och prioritera vatten, skugga och solskydd.' },
      { period: 'September – november', title: 'Höst', planning: 'September känns ofta fortfarande sommarlik; i november blir regn mer sannolikt.' },
      { period: 'December – februari', title: 'Vinter', planning: 'Packa för svalare kvällar och skiftande väder även när eftermiddagen känns mild.' }
    ],
    bestEyebrow: 'Vad vi rekommenderar, efter säsong', bestTitle: 'Vad som är roligast när', bestIntro: 'Varje årstid har sina egna bra dagar. Här står vilka som passar vilken sorts vistelse.', intentTitles: ['Strand och långa kvällar', 'Promenader och upptäckter', 'Lugnare rytm', 'Längre vintervistelse'],
    practicalEyebrow: 'På plats', practicalTitle: 'Vad siestan gör med er dag', practicalIntro: 'Tabellen säger hur en månad brukar se ut. Hur en enskild dag faktiskt går här är en annan fråga.', packTitle: 'Vad som ska med', packItems: [],
    forecastEyebrow: 'Aktuellt väder', forecastTitle: 'Använd AEMET för de verkliga resedatumen', forecastParagraphs: ['Siffrorna ovan är långtidsmedelvärden – bra för frågan vilken månad som passar er.', 'För era egna datum använder ni AEMETs kommunprognos och varningar. De gäller huvudorten, så en strand, en sluttning eller en skyddad gata kan skilja sig.'], forecastCta: 'Öppna AEMETs officiella prognos',
    sourcesEyebrow: 'Utforska mer', sourcesTitle: 'Länkar för att läsa vidare', sourcesIntro: 'Månadsvärdena kommer från Climate-Data.org, dygnsprognosen från AEMET.', sourcesChecked: 'Uppdaterad oktober 2026', modelSourceText: 'Månatliga basvärden för temperatur, nederbörd och sol.', forecastSourceText: 'Officiell kommunprognos och referens för vädervarningar.',
    relatedEyebrow: 'Vad som följer av det här', relatedTitle: 'Vad ni annars vill veta',
    closingEyebrow: 'Också värt att veta', primaryLabel: 'Upptäck platsguiden', secondaryLabel: 'Var i orten ni bor'
  }
};

interface DestinationLocale {
  description: string;
  lead: string;
  summary: string;
  summaryItems: Array<{ label: string; value: string }>;
  factorsTitle: string;
  factors: string[];
  factorItems: Array<{ title: string; text: string }>;
  seasonNotes: string[];
  intentNotes: string[];
  practical: string[];
  closingTitle: string;
  closingBody: string;
  sourceText: string;
}



const l = (en: string, de: string, es: string, nl: string, sv: string): LocalizedText =>
  ({ en, de, es, nl, sv });

const lp = (en: string[], de: string[], es: string[], nl: string[], sv: string[]): LocalizedTextList =>
  ({ en, de, es, nl, sv });

const profiles = {
  frigiliana: {
    description: l(
      'Frigiliana weather by month: climate, seasons and the best travel time for walking, village days and a flexible stay in the hills above Nerja.',
      'Wetter in Frigiliana nach Monaten: Klima, Jahreszeiten und beste Reisezeit für Dorfwege, Ausflüge und einen flexiblen Aufenthalt oberhalb von Nerja.',
      'Tiempo en Frigiliana mes a mes: clima, estaciones y mejor época para caminar, vivir el pueblo y alojarse con flexibilidad sobre Nerja.',
      'Weer in Frigiliana per maand: klimaat, seizoenen en beste reistijd voor dorpsroutes, uitstapjes en een flexibel verblijf boven Nerja.',
      'Väder i Frigiliana månad för månad: klimat, årstider och bästa restid för bypromenader, utflykter och en flexibel vistelse ovanför Nerja.'
    ),
    lead: l(
      'From Avenida Carlos Cano the last stretch to our door climbs over cobbles and around 30 steps. On a hot day that walk feels different in the shade and in the full sun. Spring and autumn often give you milder hours for longer walks, and winter can bring cool evenings. For the day you want to go into the hills, look at the AEMET forecast for Frigiliana before you set off.',
      'Von der Avenida Carlos Cano geht es über Kopfsteinpflaster und rund 30 Stufen bergauf bis zu unserer Haustür. An einem heißen Tag merkt ihr auf diesem Stück, ob ihr im Schatten oder in der Sonne unterwegs seid. Im Frühling und Herbst sind die Stunden für längere Wege oft milder. Im Winter kann es nach Sonnenuntergang kühl werden. Wenn ihr in die Berge wollt, schaut vor dem Aufbruch in die AEMET-Vorhersage für Frigiliana.',
      'Desde la avenida Carlos Cano, el último tramo hasta nuestra puerta sube por calles empedradas y unos 30 escalones. Con calor, se nota si los subís a la sombra o a pleno sol. En primavera y otoño suele haber horas más suaves para caminar más lejos. En invierno refresca al caer la tarde. Si vais a salir a la sierra, mirad la previsión de AEMET para Frigiliana antes de arrancar.',
      'Vanaf Avenida Carlos Cano gaan jullie over kasseien en zo’n dertig treden omhoog naar onze voordeur. Op een warme dag merken jullie op dat stuk of het in de schaduw ligt of in de volle zon. In het voorjaar en najaar zijn er vaak mildere uren voor een langere wandeling. In de winter kan het na zonsondergang fris worden. Gaan jullie de bergen in, kijk dan voor vertrek naar de AEMET-verwachting voor Frigiliana.',
      'Från Avenida Carlos Cano går sista biten uppför över kullersten och ett trettiotal trappsteg till vår port. En varm dag märker ni skillnad mellan skugga och full sol på den sträckan. På våren och hösten finns det ofta mildare timmar för längre promenader. På vintern kan det bli svalt efter solnedgången. Ska ni upp i bergen, titta på AEMET:s prognos för Frigiliana innan ni går.'
    ),
    summary: l(
      'Summer is generally hot and dry. Rain is more common once autumn sets in, and even a mild winter afternoon can give way to a cool evening. In the village, the steep lanes feel different as the sun moves. A walk along the lower part of Calle Real can be the shorter option if the hills are hot.',
      'Der Sommer ist meist heiß und trocken. Im Herbst wird Regen wahrscheinlicher, und im Winter kann auf einen milden Nachmittag ein kühler Abend folgen. Im Dorf wandert der Schatten über die steilen Gassen. Wenn der Hang in der Sonne liegt, ist eine Runde über die untere Calle Real der kürzere Weg.',
      'El verano suele ser caluroso y seco. En otoño aumenta la probabilidad de lluvia y, en invierno, una tarde suave puede acabar en una noche fresca. La sombra va cambiando de calle a medida que se mueve el sol. Si la ladera está al sol, un paseo por la parte baja de la calle Real es la opción más corta.',
      'De zomer is meestal heet en droog. In het najaar valt er vaker regen en in de winter kan het na een zachte middag ’s avonds afkoelen. De schaduw verplaatst zich door de steile straatjes. Ligt de helling in de zon, dan kunnen jullie een korter rondje over het lage deel van Calle Real maken.',
      'Sommaren är oftast varm och torr. På hösten ökar chansen för regn, och en mild vintereftermiddag kan följas av en sval kväll. Skuggan flyttar sig genom de branta gränderna. När sluttningen ligger i solen kan ni ta den kortare rundan längs nedre Calle Real.'
    ),
    summaryItems: [
      {
        label: l('Local lens', 'Lokaler Fokus', 'Clave local', 'Ligging en klimaat', 'Lokalt fokus'),
        value: l(
          'Hillside · sun · shade',
          'Hang · Sonne · Schatten',
          'Ladera · sol · sombra',
          'Helling · zon · schaduw',
          'Sluttning · sol · skugga'
        )
      },
      {
        label: l('Best for', 'Reisezeit', 'Mejor época', 'Reistijd', 'Restid'),
        value: l(
          'Choose by activity',
          'Nach Aktivität wählen',
          'Según la actividad',
          'Kies per activiteit',
          'Välj efter aktivitet'
        )
      },
      {
        label: l('Daily check', 'Tagescheck', 'Consulta diaria', 'Dagcheck', 'Dagskontroll'),
        value: l(
          'AEMET forecast',
          'AEMET-Vorhersage',
          'Previsión AEMET',
          'AEMET-verwachting',
          'AEMET-prognos'
        )
      }
    ],
    factorsTitle: l(
      'Why the hour matters here',
      'Warum die Uhrzeit hier zählt',
      'Por qué aquí cuenta la hora',
      'Waarom hier het tijdstip telt',
      'Varför timmen räknas här'
    ),
    factors: lp(
      [
        'Frigiliana sits above the coast on sloping terrain. Elevation, exposure and shade provide useful planning context, but they do not prove an exact temperature difference from Nerja.',
        'A dry wind from inland, known here as the terral, can bring a sudden spell of heat. When warm surface water moves offshore, colder water can rise near the coast.'
      ],
      [
        'Frigiliana liegt am Hang, rund sechs Kilometer von Nerja entfernt. Für euren Tag sind Sonne, Schatten und Steigung die hilfreicheren Anhaltspunkte als ein fester Temperaturvergleich mit der Küste.',
        'Der Terral bringt trockene Luft aus dem Landesinneren und kann es plötzlich sehr heiß machen. Wenn warmes Oberflächenwasser von der Küste abgetrieben wird, kann dort kälteres Wasser aufsteigen.'
      ],
      [
        'Frigiliana está sobre la costa y en terreno inclinado. Altitud, exposición y sombra orientan la planificación, pero no demuestran una diferencia térmica exacta con Nerja.',
        'El terral trae aire seco del interior y puede hacer que suba mucho el calor en poco tiempo. Cuando el agua cálida de la superficie se aleja de la costa, puede aflorar agua más fría.'
      ],
      [
        'Frigiliana ligt boven de kust op hellend terrein. Hoogte, blootstelling en schaduw helpen bij de planning, maar bewijzen geen exact temperatuurverschil met Nerja.',
        'De terral brengt droge lucht uit het binnenland en kan de hitte snel doen oplopen. Als warm oppervlaktewater van de kust wordt weggedreven, kan er kouder water naar boven komen.'
      ],
      [
        'Frigiliana ligger ovanför kusten i lutande terräng. Höjd, exponering och skugga hjälper planeringen men bevisar ingen exakt temperaturskillnad mot Nerja.',
        'Terralvinden för med sig torr luft från inlandet och kan snabbt göra det hett. När varmt ytvatten förs ut från kusten kan kallare vatten stiga upp.'
      ]
    ),
    factorItems: [
      {
        title: l(
          'Slope and exposure',
          'Schatten macht den Unterschied',
          'Pendiente y exposición',
          'Stijging en blootstelling',
          'Lutning och exponering'
        ),
        text: l(
          'An open uphill route can feel very different from a shaded lane at the same hour.',
          'Dieselbe Gasse liegt vormittags im Schatten und nachmittags in voller Sonne.',
          'Una subida al sol puede sentirse muy distinta de una calle con sombra a la misma hora.',
          'Een open klim kan op hetzelfde uur heel anders voelen dan een steeg in de schaduw.',
          'En öppen uppförsväg kan kännas helt annorlunda än en skuggig gränd samma timme.'
        )
      },
      {
        title: l('Day and evening', 'Nach Sonnenuntergang', 'Día y tarde', 'Dag en avond', 'Dag och kväll'),
        text: l(
          'Strong sun can dominate the day; after sunset, a light layer may still be useful depending on season and wind.',
          'Auch nach einem heißen Tag kann es am Abend spürbar abkühlen.',
          'El sol puede dominar el día; tras la puesta, una capa ligera depende de la estación y del viento.',
          'Sterke zon kan de dag bepalen; na zonsondergang hangt een extra laag af van seizoen en wind.',
          'Stark sol kan dominera dagen; efter solnedgång beror ett extra lager på säsong och vind.'
        )
      },
      {
        title: l('Village and coast', 'Dorf und Küste', 'Pueblo y costa', 'Dorp en kust', 'By och kust'),
        text: l(
          'Down in Nerja the shoreline is on foot from AMARA Playa. Back at Casa AMARA, the route from the lower road climbs into the old town.',
          'In Nerja kommt ihr von AMARA Playa zu Fuß ans Meer. Zurück bei Casa AMARA geht der Heimweg von der unteren Straße bergauf in die Altstadt.',
          'Desde AMARA Playa, en Nerja, podéis ir al mar a pie. Al volver a Casa AMARA, el último tramo desde la parte baja sube hacia el casco antiguo.',
          'Vanaf AMARA Playa in Nerja lopen jullie naar zee. Terug in Frigiliana gaat de weg vanaf de lage straat bergop naar Casa AMARA.',
          'Från AMARA Playa i Nerja går ni till havet. När ni kommer tillbaka till Casa AMARA går sista biten uppför från den nedre gatan in i gamla stan.'
        )
      }
    ],
    seasonNotes: [
      l(
        'Greener surroundings, changing weather and increasingly useful daylight for longer routes.',
        'Die Umgebung ist grüner, das Wetter wechselt noch und die länger werdenden Tage passen gut zu ausgedehnten Wegen.',
        'Entorno más verde, tiempo cambiante y más luz útil para recorridos largos.',
        'Groenere omgeving, wisselend weer en meer bruikbaar daglicht voor langere routes.',
        'Grönare omgivning, växlande väder och mer användbart dagsljus för längre stråk.'
      ),
      l(
        'Dry, bright and potentially hot; early and late hours matter most on steep or exposed paths.',
        'Trocken, hell und heiß: Auf steilen oder offenen Wegen gehören die frühen und späten Stunden euch.',
        'Seco, luminoso y potencialmente caluroso; importan las primeras y últimas horas.',
        'Droog, helder en mogelijk heet; vroege en late uren tellen op steile of open paden.',
        'Torrt, ljust och potentiellt hett; tidiga och sena timmar är viktigast på öppna vägar.'
      ),
      l(
        'Early autumn can retain summer warmth before rain becomes more likely later in the season.',
        'Der frühe Herbst kann sich noch wie Sommer anfühlen; später wird Regen wahrscheinlicher.',
        'El inicio puede conservar el verano antes de que la lluvia gane probabilidad.',
        'Vroege herfst kan zomers blijven voordat regen later waarschijnlijker wordt.',
        'Tidig höst kan behålla sommarkänslan innan regn blir mer sannolikt.'
      ),
      l(
        'Quieter village days, more variable conditions and cooler evenings that reward flexible plans.',
        'Das Dorf wird ruhiger, die Abende kühler und bei wechselhaftem Wetter lohnt sich ein flexibler Plan.',
        'Pueblo más tranquilo, condiciones variables y tardes frescas que exigen flexibilidad.',
        'Rustiger dorpsleven, wisselende omstandigheden en koelere avonden vragen flexibiliteit.',
        'Lugnare bydagar, skiftande förhållanden och svalare kvällar kräver flexibilitet.'
      )
    ],
    intentNotes: [
      l(
        'On summer days you can go down to Torrecilla in Nerja. Beach towels are ready in all four Casa AMARA stays. At Lounis, Zaid and Maha there’s a private outdoor shower for when you get home.',
        'An einem Sommertag könnt ihr hinunter zur Torrecilla in Nerja fahren. Strandtücher liegen in allen vier Unterkünften von Casa AMARA bereit. Bei Lounis, Zaid und Maha habt ihr bei der Rückkehr eine eigene Außendusche.',
        'En verano podéis bajar a Torrecilla, en Nerja. En los cuatro alojamientos de Casa AMARA os dejamos toallas de playa. Al volver, Lounis, Zaid y Maha tienen ducha exterior privada.',
        'Op een zomerdag kunnen jullie naar Torrecilla in Nerja. In alle vier de verblijven van Casa AMARA liggen strandhanddoeken klaar. Bij Lounis, Zaid en Maha kunnen jullie bij thuiskomst onder de eigen buitendouche.',
        'En sommardag kan ni åka ner till Torrecilla i Nerja. Strandhanddukar finns i alla fyra boenden på Casa AMARA. På Lounis, Zaid och Maha har ni en egen utedusch när ni kommer hem.'
      ),
      l(
        'Spring and autumn often suit longer walks. Cruz de Pinto and El Fuerte have exposed stretches, so go in the cooler hours if you are walking in summer. The Higuerón route follows the riverbed. After heavy rain, choose a walk that stays out of the river channels and follow any local closures.',
        'Im Frühling und Herbst sind längere Wanderungen oft angenehm. Auf der Cruz de Pinto und am El Fuerte gibt es offene Abschnitte, die im Sommer in den kühleren Stunden besser zu gehen sind. Der Higuerón führt durchs Flussbett. Nach starkem Regen wählt ihr einen Weg abseits der Bachbetten und beachtet die Sperrhinweise.',
        'En primavera y otoño suele apetecer caminar más rato. Cruz de Pinto y El Fuerte tienen tramos expuestos, más llevaderos en las horas frescas si salís en verano. La ruta del Higuerón sigue el cauce. Tras lluvias fuertes, elegid un paseo fuera del cauce y respetad los cierres señalizados.',
        'In het voor- en najaar is het vaak aangenaam voor langere wandelingen. Op Cruz de Pinto en El Fuerte zijn open stukken, waar jullie ’s zomers het best in de koelere uren lopen. De route langs de Higuerón volgt de rivierbedding. Kies na zware regen een wandeling buiten de beddingen en houd jullie aan de plaatselijke afsluitingen.',
        'Vår och höst är ofta bra för längre vandringar. Cruz de Pinto och El Fuerte har öppna sträckor där ni sommartid kan gå under de svalare timmarna. Higuerónleden följer flodfåran. Efter kraftigt regn väljer ni en promenad utanför fårorna och följer de avspärrningar som finns.'
      ),
      l(
        'July makes the difference easy to read: Frigiliana averages 27 degrees, Málaga 31, Granada 34, Sevilla 36 and Córdoba 37. Málaga works well as a day trip. For the Golden Triangle of Granada, Córdoba and Sevilla, spring and autumn give you comfortable hours for the streets, sights and drives between them. In high summer, start sightseeing early and keep the hottest hours for a long lunch.',
        'Im Juli wird der Unterschied deutlich: Frigiliana erreicht im Mittel 27 Grad, Málaga 31, Granada 34, Sevilla 36 und Córdoba 37. Málaga passt gut als Tagesausflug. Für das goldene Dreieck aus Granada, Córdoba und Sevilla schenken euch Frühjahr und Herbst angenehme Stunden für Altstadtwege, Besichtigungen und die Fahrten dazwischen. Im Hochsommer legt ihr Besichtigungen früh und die heißesten Stunden in eine lange Mittagspause.',
        'En julio la diferencia se ve enseguida: Frigiliana ronda los 27 grados, Málaga 31, Granada 34, Sevilla 36 y Córdoba 37. Málaga encaja bien como excursión de un día. Para el triángulo de oro de Granada, Córdoba y Sevilla, primavera y otoño regalan horas agradables para pasear, visitar monumentos y conducir entre las tres ciudades. En pleno verano, empezad temprano las visitas y reservad las horas más calurosas para un almuerzo largo.',
        'In juli is het verschil helder: Frigiliana haalt gemiddeld 27 graden, Málaga 31, Granada 34, Sevilla 36 en Córdoba 37. Málaga past goed als dagtocht. Voor de Gouden Driehoek van Granada, Córdoba en Sevilla geven lente en herfst jullie aangename uren voor oude straten, bezienswaardigheden en de ritten tussen de steden. Plan in hoogzomer de bezoeken vroeg en gebruik de heetste uren voor een lange lunch.',
        'I juli syns skillnaden tydligt: Frigiliana når i genomsnitt 27 grader, Málaga 31, Granada 34, Sevilla 36 och Córdoba 37. Málaga passar bra som dagsutflykt. För Gyllene triangeln Granada, Córdoba och Sevilla ger vår och höst behagliga timmar för gamla kvarter, sevärdheter och bilresorna mellan städerna. Under högsommaren börjar ni besöken tidigt och sparar de hetaste timmarna till en lång lunch.'
      ),
      l(
        'In January the average daytime high is around 12 degrees here and 8 in London. The quieter village, its cafés and viewpoints are then easy to enjoy at your own pace. A cool evening brings you back home, where the winter comforts are ready.',
        'Im Januar liegt das durchschnittliche Tageshoch hier bei rund 12 Grad, in Berlin bei rund 3 Grad. Dann wird das Dorf ruhiger und ihr habt Altstadt, Cafés und Aussichtspunkte fast für euch. Nach einem milden Tag draußen kommt ihr am kühlen Abend gern wieder nach Hause.',
        'En enero, la máxima media ronda los 12 grados aquí y los 10 en Madrid. El pueblo está más tranquilo y podéis disfrutar del casco antiguo, los cafés y los miradores con calma. Después de las horas suaves fuera, apetece volver a casa cuando refresca la tarde.',
        'In januari ligt de gemiddelde maximumtemperatuur hier rond 12 graden en in Amsterdam rond 6 graden. Het dorp is dan rustiger en de oude kern, cafés en uitzichtpunten voelen bijna van jullie. Na de zachte uren buiten kom je aan het einde van de middag graag weer thuis.',
        'I januari ligger det genomsnittliga dagshögsta på cirka 12 grader här och 1 grad i Stockholm. Byn är då lugnare, och gamla stan, kaféerna och utsiktsplatserna känns nästan som era egna. Efter de milda timmarna ute är det skönt att komma hem när kvällen svalnar.'
      )
    ],
    practical: lp(
      [
        'In summer, leave the exposed uphill streets for a cooler part of the day. Around the middle of the day it’s easier to stay on the lower streets or take a break in the shade.',
        'If you want to cook on arrival day, you can get your groceries before coming up from Nerja. For supplies in Frigiliana, check the shop you are heading to if you arrive in the afternoon or on a holiday.'
      ],
      [
        'Im Sommer kommt ihr in den kühleren Stunden angenehmer durch die offenen Gassen am Hang. Um die Mittagszeit könnt ihr unten im Dorf bleiben oder eine Pause im Schatten machen.',
        'Wenn ihr am Anreisetag selbst kochen möchtet, könnt ihr unten in Nerja einkaufen, bevor ihr ins Dorf hochfahrt. Bei Ankunft am Nachmittag oder an einem Feiertag lohnt sich ein Blick auf die Öffnungszeiten eures Ladens in Frigiliana.'
      ],
      [
        'En verano, las calles de la ladera que quedan al sol se caminan mejor en las horas frescas. A mediodía podéis quedaros en la parte baja del pueblo o descansar a la sombra.',
        'Si queréis cocinar el día de llegada, podéis comprar en Nerja antes de subir al pueblo. Si vais a comprar en Frigiliana y llegáis por la tarde o en festivo, mirad el horario del comercio concreto.'
      ],
      [
        'In de zomer lopen jullie de open straatjes bergop prettiger in de koelere uren. Rond het midden van de dag kunnen jullie beneden in het dorp blijven of even in de schaduw zitten.',
        'Willen jullie op de dag van aankomst koken, dan kunnen jullie in Nerja boodschappen doen voor jullie naar boven rijden. Bij aankomst in de middag of op een feestdag is het handig om de openingstijden van jullie winkel in Frigiliana te bekijken.'
      ],
      [
        'På sommaren är de öppna gränderna uppför lättare att gå under de svalare timmarna. Mitt på dagen kan ni stanna i den nedre delen av byn eller ta en paus i skuggan.',
        'Vill ni laga mat på ankomstdagen kan ni handla i Nerja innan ni kör upp. Kommer ni på eftermiddagen eller en helgdag, titta på öppettiderna för butiken ni tänker gå till i Frigiliana.'
      ]
    ),
    closingTitle: l(
      'Where you sleep in the village makes a difference',
      'Wo im Dorf ihr wohnt, macht den Unterschied',
      'En qué parte del pueblo dormís sí importa',
      'Waar je in het dorp slaapt, maakt verschil',
      'Var i byn ni bor gör skillnad'
    ),
    closingBody: l(
      'From Casa AMARA, the cafés and restaurants along Calle Real are a walk from our door. At Lounis, Zaid and Maha you can come back to your own terrace when you want a break.',
      'Von unserer Tür in Casa AMARA kommt ihr zu Fuß zu den Cafés und Restaurants an der Calle Real. Bei Lounis, Zaid und Maha könnt ihr danach auf eure eigene Terrasse zurück.',
      'Desde nuestra puerta en Casa AMARA tenéis los cafés y restaurantes de la calle Real a pie. En Lounis, Zaid y Maha podéis volver después a vuestra propia terraza.',
      'Vanaf onze deur in Casa AMARA lopen jullie naar de cafés en restaurants aan Calle Real. Bij Lounis, Zaid en Maha kunnen jullie daarna op jullie eigen terras zitten.',
      'Från vår port på Casa AMARA går ni till kaféerna och restaurangerna längs Calle Real. På Lounis, Zaid och Maha kan ni komma tillbaka till er egen terrass.'
    ),
    sourceText: l(
      'Climate-Data.org gives the same monthly figures for Frigiliana and Nerja. Use them to get a sense of the season in this part of Málaga province.',
      'Climate-Data.org gibt für Frigiliana und Nerja dieselben Monatswerte an. Sie geben euch eine Orientierung für die Jahreszeiten in diesem Teil der Provinz Málaga.',
      'Climate-Data.org ofrece los mismos valores mensuales para Frigiliana y Nerja. Sirven para hacerse una idea de las estaciones en esta parte de la provincia de Málaga.',
      'Climate-Data.org geeft voor Frigiliana en Nerja dezelfde maandcijfers. Ze geven jullie een beeld van de seizoenen in dit deel van de provincie Málaga.',
      'Climate-Data.org visar samma månadsvärden för Frigiliana och Nerja. De ger er en bild av årstiderna i den här delen av Málagaprovinsen.'
    )
  },
  nerja: {
    description: l(
      'Nerja weather by month: coastal climate, seasons, sea influence and the best travel time for beaches, walking and a flexible stay.',
      'Wetter in Nerja nach Monaten: Küstenklima, Jahreszeiten, Meereseinfluss und beste Reisezeit für Strand, Wege und einen flexiblen Aufenthalt.',
      'Tiempo en Nerja mes a mes: clima costero, estaciones, influencia del mar y mejor época para playa, paseos y una estancia flexible.',
      'Weer in Nerja per maand: kustklimaat, seizoenen, invloed van de zee en beste reistijd voor strand, wandelen en een flexibel verblijf.',
      'Väder i Nerja månad för månad: kustklimat, årstider, havspåverkan och bästa restid för strand, promenader och flexibel vistelse.'
    ),
    lead: l(
      'From our AMARA Playa apartment you can be at Torrecilla in about 200 metres, with a walk along the sea if the morning is bright. In spring, the sun can feel warm while the water stays cool. The summer is usually dry, and there is a higher chance of rain in the cooler months. For a day at the beach, take a look at the coastal forecast and the flags at the beach.',
      'Von unserer AMARA Playa lauft ihr rund 200 Meter zur Torrecilla. Scheint morgens die Sonne, könnt ihr am Meer weitergehen. Im Frühjahr kann sich die Luft schon warm anfühlen, während das Wasser noch kühl ist. Der Sommer ist meist trocken, im kühleren Halbjahr regnet es häufiger. Für einen Tag am Strand zählen neben der Vorhersage auch die Meereslage und die Flaggen am Strand.',
      'Desde nuestro apartamento AMARA Playa hay unos 200 metros a Torrecilla. Si sale el sol por la mañana, podéis seguir paseando junto al mar. En primavera puede hacer calor al sol mientras el agua sigue fresca. El verano suele ser seco y en los meses frescos llueve más. Para pasar el día en la playa, mirad la previsión costera y las banderas del arenal.',
      'Vanaf ons appartement AMARA Playa lopen jullie zo’n 200 meter naar Torrecilla. Schijnt de zon, dan kunnen jullie ’s ochtends verder langs zee. In het voorjaar kan de lucht al warm aanvoelen terwijl het water nog koel is. De zomer is meestal droog, in de koelere maanden valt vaker regen. Kijk voor een stranddag naar het kustweerbericht en de vlaggen op het strand.',
      'Från vår lägenhet AMARA Playa går ni cirka 200 meter till Torrecilla. En solig morgon kan ni fortsätta längs havet. På våren kan luften kännas varm medan vattnet fortfarande är svalt. Sommaren brukar vara torr och under det svalare halvåret regnar det oftare. För en stranddag kan ni titta på kustprognosen och flaggorna på stranden.'
    ),
    summary: l(
      'The sea warms and cools more slowly than the air. In summer, a spell of dry terral wind can make the air hotter while cooler water moves in close to shore. Outside the hottest months, a walk between the old town and the water is often the easiest way to spend a mild afternoon.',
      'Das Meer wärmt sich langsamer auf als die Luft und kühlt auch langsamer ab. Bei trockenem Terralwind kann es im Sommer an Land sehr heiß werden, während am Ufer kühleres Wasser aufsteigt. Außerhalb der heißesten Monate könnt ihr einen milden Nachmittag gut mit einem Spaziergang von der Altstadt ans Wasser verbringen.',
      'El mar se calienta y se enfría más despacio que el aire. En verano, un episodio de terral seco puede dar mucho calor en tierra mientras llega agua más fría a la orilla. Fuera de los meses más calurosos, una tarde templada da para pasear del casco antiguo al mar.',
      'De zee warmt langzamer op en koelt langzamer af dan de lucht. Bij een droge terral kan het ’s zomers op het land heet worden terwijl er vlak bij de kust koeler water opkomt. Buiten de heetste maanden is een wandeling van het oude centrum naar zee een fijne manier om een zachte middag door te brengen.',
      'Havet värms upp och kyls av långsammare än luften. På sommaren kan den torra terralvinden göra det hett på land samtidigt som kallare vatten stiger upp nära stranden. Utanför de varmaste månaderna passar en mild eftermiddag för en promenad från gamla stan ner till vattnet.'
    ),
    summaryItems: [
      {
        label: l('Local lens', 'Lokaler Fokus', 'Clave local', 'Lokale lens', 'Lokalt fokus'),
        value: l(
          'Coast · sea influence',
          'Küste · Meereseinfluss',
          'Costa · influencia marina',
          'Kust · invloed van zee',
          'Kust · havspåverkan'
        )
      },
      {
        label: l('Best for', 'Reisezeit', 'Mejor época', 'Reistijd', 'Restid'),
        value: l(
          'Beach or town rhythm',
          'Strand- oder Ortsrhythmus',
          'Playa o ritmo urbano',
          'Strand- of dorpsritme',
          'Strand- eller ortsrytm'
        )
      },
      {
        label: l('Daily check', 'Tagescheck', 'Consulta diaria', 'Dagcheck', 'Dagskontroll'),
        value: l(
          'Weather + sea state',
          'Wetter + Meereslage',
          'Tiempo + estado del mar',
          'Weer + toestand zee',
          'Väder + havsläge'
        )
      }
    ],
    factorsTitle: l(
      'The coast connects air, sea and season — but does not merge them',
      'Die Küste verbindet Luft, Meer und Saison – aber setzt sie nicht gleich',
      'La costa conecta aire, mar y estación, sin confundirlos',
      'De kust verbindt lucht, zee en seizoen zonder ze gelijk te stellen',
      'Kusten förbinder luft, hav och säsong utan att blanda ihop dem'
    ),
    factors: lp(
      [
        'Nerja’s shoreline gives the page a clear maritime focus. Air temperature, sea temperature and sea state are different variables and should be checked separately.',
        'The long-term pattern is dry in summer and more changeable in the cooler half. Individual rain events remain impossible to schedule from monthly averages.'
      ],
      [
        'Nerjas Küste gibt der Seite ihren maritimen Schwerpunkt. Lufttemperatur, Wassertemperatur und Meereszustand sind verschiedene Variablen und werden getrennt betrachtet.',
        'Langfristig ist der Sommer trocken, die kühlere Jahreshälfte wechselhafter. Einzelne Regenereignisse lassen sich aus Monatsmitteln nicht terminieren.'
      ],
      [
        'La costa de Nerja aporta el enfoque marítimo. Temperatura del aire, temperatura del agua y estado del mar son variables diferentes.',
        'El verano es seco a largo plazo y la mitad fresca más variable. Las medias mensuales no permiten fechar un episodio de lluvia.'
      ],
      [
        'Nerja’s kust geeft de pagina haar maritieme focus. Luchttemperatuur, watertemperatuur en toestand van de zee zijn verschillende variabelen.',
        'De zomer is op lange termijn droog en het koelere deel wisselvalliger. Maandgemiddelden plannen geen losse regenbui.'
      ],
      [
        'Nerjas kust ger sidan dess maritima fokus. Lufttemperatur, vattentemperatur och havstillstånd är olika variabler.',
        'Sommaren är långsiktigt torr och den svalare delen mer omväxlande. Månadsmedel kan inte schemalägga en regnskur.'
      ]
    ),
    factorItems: [
      {
        title: l(
          'Sea influence',
          'Meereseinfluss',
          'Influencia marina',
          'Invloed van de zee',
          'Havspåverkan'
        ),
        text: l(
          'Water changes temperature more slowly than air, so spring warmth does not automatically mean warm swimming water.',
          'Wasser ändert seine Temperatur langsamer als Luft; Frühlingswärme bedeutet deshalb nicht automatisch warmes Badewasser.',
          'El agua cambia más despacio que el aire; el calor primaveral no implica agua cálida.',
          'Water verandert langzamer dan lucht; lentewarmte betekent niet automatisch warm zwemwater.',
          'Vatten ändrar temperatur långsammare än luft; vårvärme betyder inte automatiskt varmt badvatten.'
        )
      },
      {
        title: l(
          'Coastal exposure',
          'Exposition an der Küste',
          'Exposición costera',
          'Blootstelling aan de kust',
          'Kustexponering'
        ),
        text: l(
          'Sun, breeze and shelter can change comfort between a beach, terrace and inland street.',
          'Sonne, Brise und Schutz können den Komfort zwischen Strand, Terrasse und Straße verändern.',
          'Sol, brisa y abrigo modifican el confort entre playa, terraza y calle.',
          'Zon, bries en beschutting veranderen het comfort tussen strand, terras en straat.',
          'Sol, bris och skydd ändrar komforten mellan strand, terrass och gata.'
        )
      },
      {
        title: l(
          'No Frigiliana shortcut',
          'Keine Frigiliana-Abkürzung',
          'Sin atajos con Frigiliana',
          'Geen Frigiliana-snelkoppeling',
          'Ingen genväg via Frigiliana'
        ),
        text: l(
          'The point model returns the same values for coast and hillside, so treat any difference between them as local knowledge rather than data.',
          'Das Punktmodell liefert für Küste und Hang dieselben Werte – Unterschiede dazwischen sind Ortskenntnis, keine Messgröße.',
          'El modelo puntual da los mismos valores para la costa y la ladera: las diferencias entre ambas son conocimiento local, no dato medido.',
          'Identieke puntwaarden bewijzen geen gelijk lokaal klimaat aan kust en helling.',
          'Identiska punktvärden bevisar inte samma lokala klimat vid kust och sluttning.'
        )
      }
    ],
    seasonNotes: [
      l(
        'Comfortable walking days can arrive before the sea feels summery.',
        'Angenehme Tage für Wege können beginnen, bevor sich das Meer sommerlich anfühlt.',
        'Los días cómodos para caminar pueden llegar antes de que el mar parezca veraniego.',
        'Comfortabele wandeldagen kunnen beginnen voordat de zee zomers aanvoelt.',
        'Behagliga promenaddagar kan komma innan havet känns somrigt.'
      ),
      l(
        'Dry, bright beach weather is common; heat, sun exposure and warm nights still shape the plan.',
        'Trockenes, helles Strandwetter ist häufig; Hitze, Sonne und warme Nächte prägen dennoch den Plan.',
        'Tiempo de playa seco y luminoso, con calor, sol y noches templadas en la planificación.',
        'Droog en helder strandweer is gebruikelijk; hitte, zon en warme nachten blijven relevant.',
        'Torrt och ljust strandväder är vanligt; hetta, sol och varma nätter påverkar planen.'
      ),
      l(
        'Early autumn may retain useful sea warmth while the town gradually becomes quieter.',
        'Der frühe Herbst kann nutzbare Meereswärme bewahren, während der Ort langsam ruhiger wird.',
        'El inicio puede conservar calor en el mar mientras el pueblo recupera calma.',
        'Vroege herfst kan zeewarmte vasthouden terwijl het rustiger wordt.',
        'Tidig höst kan behålla havsvärme samtidigt som orten blir lugnare.'
      ),
      l(
        'Milder coastal days alternate with a greater chance of rain and cooler evenings.',
        'Milde Küstentage wechseln mit höherer Regenchance und kühleren Abenden.',
        'Días costeros suaves alternan con mayor probabilidad de lluvia y tardes frescas.',
        'Zachte kustdagen wisselen af met meer kans op regen en koelere avonden.',
        'Milda kustdagar växlar med större chans för regn och svalare kvällar.'
      )
    ],
    intentNotes: [
      l(
        'Long, bright summer days make it easy to pair a morning swim with a slow lunch and an evening by the sea. Choose the beach after checking heat, UV and current sea conditions.',
        'Lange, helle Sommertage verbinden ein morgendliches Bad ganz leicht mit einem ruhigen Lunch und einem Abend am Meer. Wählt den Strand nach Hitze, UV-Wert und aktueller Meereslage.',
        'Los días largos y luminosos del verano permiten unir un baño por la mañana, un almuerzo tranquilo y una tarde junto al mar. Elegid la playa tras consultar calor, UV y estado actual del mar.',
        'Lange, lichte zomerdagen verbinden een ochtendduik vanzelf met een rustige lunch en een avond aan zee. Kies het strand nadat jullie hitte, UV en actuele zeecondities hebben bekeken.',
        'Långa, ljusa sommardagar gör det enkelt att förena ett morgondopp med en lugn lunch och en kväll vid havet. Välj strand efter aktuell hetta, UV-nivå och havsläge.'
      ),
      l(
        'Spring and autumn often bring gentler midday heat for the Balcón, old-town streets and coastal paths, leaving space to explore together without rushing.',
        'Frühling und Herbst bringen oft mildere Mittagsstunden für Balcón, Altstadtgassen und Küstenwege – so bleibt Zeit, Nerja gemeinsam und ohne Eile zu entdecken.',
        'Primavera y otoño suelen suavizar el mediodía para recorrer el Balcón, las calles del casco antiguo y los caminos costeros juntos y sin prisas.',
        'Lente en herfst brengen vaak zachtere middagwarmte voor het Balcón, de oude straten en kustroutes, zodat jullie samen zonder haast op pad kunnen.',
        'Vår och höst ger ofta mildare middagsvärme för Balcón, gamla stans gränder och kuststråk, så att ni kan upptäcka Nerja tillsammans utan brådska.'
      ),
      l(
        'Outside peak summer, calmer streets and beaches make room for unhurried coffee, a seafront walk and spontaneous plans when the forecast shifts.',
        'Außerhalb des Hochsommers schaffen ruhigere Straßen und Strände Raum für einen Kaffee, einen Spaziergang am Meer und spontane Pläne, wenn die Vorhersage wechselt.',
        'Fuera del verano punta, las calles y playas más tranquilas dejan espacio para un café, un paseo marítimo y planes espontáneos cuando cambia la previsión.',
        'Buiten hoogzomer geven rustigere straten en stranden ruimte voor koffie, een wandeling langs zee en spontane plannen wanneer de verwachting verandert.',
        'Utanför högsommaren ger lugnare gator och stränder utrymme för kaffe, en promenad längs havet och spontana planer när prognosen skiftar.'
      ),
      l(
        'A longer winter stay lets you settle into Nerja’s everyday rhythm. Home comfort and flexibility matter most, with mild coastal days enjoyed as they arrive.',
        'Bei einem längeren Winteraufenthalt findet ihr in Nerjas Alltagsrhythmus. Wohnkomfort und Flexibilität zählen, während ihr die milden Küstentage nutzt, sobald sie sich zeigen.',
        'Una estancia larga en invierno permite entrar en el ritmo cotidiano de Nerja. El confort de la vivienda y la flexibilidad ayudan a disfrutar los días suaves de costa cuando llegan.',
        'Tijdens een langer winterverblijf komen jullie in het dagelijkse ritme van Nerja. Wooncomfort en flexibiliteit tellen, terwijl zachte kustdagen worden benut zodra ze zich aandienen.',
        'En längre vintervistelse låter er komma in i Nerjas vardagsrytm. Boendekomfort och flexibilitet är viktigast, medan milda kustdagar tas till vara när de kommer.'
      )
    ],
    practical: lp(
      [
        'If the water feels colder than you expected, a walk along the coast is close at hand. In wind or waves, use the flags and any instructions from the lifeguards before going in.',
        'If you are spending the afternoon at Burriana and lunch matters, look at the kitchen hours at the restaurant you want to try. Back at AMARA Playa there is a kitchen if you want to eat after the beach.'
      ],
      [
        'Wenn euch das Wasser zu kalt ist, könnt ihr direkt an der Küste weiterlaufen. Bei Wind oder Wellen achtet ihr vor dem Baden auf die Flaggen und die Anweisungen der Strandaufsicht.',
        'Wenn ihr den Nachmittag an der Burriana verbringt und dort essen möchtet, schaut auf die Küchenzeiten des Lokals vor Ort. In AMARA Playa habt ihr eine eigene Küche, wenn ihr nach dem Strand lieber daheim esst.'
      ],
      [
        'Si el agua está más fría de lo que esperabais, podéis seguir el paseo por la costa. Con viento u oleaje, fijaos en las banderas y en las indicaciones de los socorristas antes de bañaros.',
        'Si pasáis la tarde en Burriana y queréis comer allí, mirad el horario de cocina del local que os apetezca. En AMARA Playa tenéis vuestra propia cocina si, al volver de la playa, preferís comer en casa.'
      ],
      [
        'Is het water kouder dan jullie verwacht hadden, dan kunnen jullie verder langs de kust wandelen. Let bij wind of golven voor het zwemmen op de vlaggen en op aanwijzingen van de strandwacht.',
        'Willen jullie ’s middags bij Burriana eten, kijk dan op het bord bij het restaurant wanneer de keuken open is. Bij AMARA Playa hebben jullie een eigen keuken voor als jullie na het strand liever thuis eten.'
      ],
      [
        'Om vattnet känns kallare än ni väntat er kan ni fortsätta till fots längs kusten. Vid vind eller vågor, titta på flaggorna och följ badvakternas anvisningar innan ni badar.',
        'Vill ni äta vid Burriana på eftermiddagen, titta på när köket är öppet på restaurangen ni tänker gå till. På AMARA Playa har ni eget kök om ni vill äta hemma efter stranden.'
      ]
    ),
    closingTitle: l(
      'Flat does not always mean close',
      'Flach heißt nicht automatisch nah',
      'Llano no siempre quiere decir cerca',
      'Vlak betekent niet vanzelf dichtbij',
      'Platt betyder inte automatiskt nära'
    ),
    closingBody: l(
      'From our apartment, you can walk along level streets to Balcón de Europa. When you get back, there is a side view of the sea from the balcony and the apartment faces the courtyard.',
      'Von unserer Wohnung geht ihr auf ebenen Straßen bis zum Balcón de Europa. Zurück bei uns wohnt ihr zum Innenhof und schaut vom Balkon seitlich aufs Meer.',
      'Desde nuestro apartamento se llega al Balcón de Europa por calles llanas. Al volver, el piso da al patio interior y desde el balcón tenéis vistas laterales al mar.',
      'Vanuit ons appartement lopen jullie over vlakke straten naar het Balcón de Europa. Terug bij ons ligt het appartement aan de binnenplaats en kijken jullie vanaf het balkon zijdelings uit op zee.',
      'Från vår lägenhet går ni på plana gator till Balcón de Europa. Tillbaka hos oss vetter lägenheten mot innergården och från balkongen ser ni havet åt sidan.'
    ),
    sourceText: l(
      'Climate-Data.org gives the same monthly figures for Nerja and Frigiliana. These are seasonal averages for the area. AEMET gives you a forecast for the days you are actually here.',
      'Climate-Data.org gibt für Nerja und Frigiliana dieselben Monatswerte an. Das sind Durchschnittswerte für die Region. Bei AEMET findet ihr die Vorhersage für eure konkreten Reisetage.',
      'Climate-Data.org ofrece las mismas medias mensuales para Nerja y Frigiliana. Son valores de referencia de la zona. En AEMET tenéis la previsión para los días concretos de vuestro viaje.',
      'Climate-Data.org toont voor Nerja en Frigiliana dezelfde maandcijfers. Het zijn gemiddelden voor de streek. Bij AEMET vinden jullie het weerbericht voor de dagen dat jullie er zijn.',
      'Climate-Data.org ger samma månadsvärden för Nerja och Frigiliana. Det är genomsnitt för området. Hos AEMET hittar ni prognosen för de dagar ni faktiskt är här.'
    )
  },
  tarifa: {
    description: l(
      'Tarifa weather by month: climate, seasons, Levante, Poniente and the best travel time for beaches, exploring and a flexible Strait stay.',
      'Wetter in Tarifa nach Monaten: Klima, Jahreszeiten, Levante, Poniente und beste Reisezeit für Strand, Ausflüge und flexible Tage an der Meerenge.',
      'Tiempo en Tarifa mes a mes: clima, estaciones, Levante, Poniente y mejor época para playa, excursiones y días flexibles junto al Estrecho.',
      'Weer in Tarifa per maand: klimaat, seizoenen, Levante, Poniente en beste reistijd voor strand, uitstapjes en flexibele dagen aan de Straat.',
      'Väder i Tarifa månad för månad: klimat, årstider, Levante, Poniente och bästa restid för strand, utflykter och flexibla dagar vid sundet.'
    ),
    lead: l(
      'At Los Lances you feel the wind as soon as you reach the open beach. On a gusty day the lanes behind Tarifa’s old walls can feel quite different. Before you set off from Family & Surf, look at the wind direction and gusts in the AEMET forecast. If you are heading onto the water, use the coastal warnings and follow the instructions at the beach.',
      'An Los Lances spürt ihr den Wind, sobald ihr den offenen Strand erreicht. An einem böigen Tag fühlt es sich in den Gassen hinter den Altstadtmauern ganz anders an. Bevor ihr bei Family & Surf losgeht, schaut bei AEMET auf Windrichtung und Böen. Wenn ihr aufs Wasser möchtet, achtet zusätzlich auf die Küstenwarnungen und die Hinweise am Strand.',
      'En Los Lances se nota el viento nada más salir a la playa abierta. Un día de rachas, las calles detrás de las murallas se sienten de otra manera. Antes de salir de Family & Surf, mirad la dirección del viento y las rachas en AEMET. Si vais a entrar en el agua, tened en cuenta también los avisos costeros y las indicaciones de la playa.',
      'Bij Los Lances voelen jullie de wind zodra jullie het open strand opgaan. Op een dag met windstoten voelt het in de straatjes achter de stadsmuren heel anders. Kijk bij AEMET naar de windrichting en windstoten voordat jullie bij Family & Surf vertrekken. Gaan jullie het water op, let dan ook op de kustwaarschuwingen en de aanwijzingen op het strand.',
      'Vid Los Lances känner ni vinden så snart ni kommer ut på den öppna stranden. En dag med byar kan det kännas helt annorlunda i gränderna innanför stadsmuren. Titta på vindriktning och byvindar hos AEMET innan ni går från Family & Surf. Ska ni ut på vattnet, följ också kustvarningarna och anvisningarna vid stranden.'
    ),
    summary: l(
      'Summer is usually dry and bright. In winter, rain and passing fronts are more common. The Levante comes from the east and the Poniente from the west. Even at the same air temperature, an afternoon on the open shore feels different from one in the sheltered streets of town.',
      'Der Sommer ist meist trocken und hell. Im Winter kommen öfter Regen und durchziehende Fronten. Der Levante weht aus Osten, der Poniente aus Westen. Bei derselben Lufttemperatur kann sich ein Nachmittag am offenen Strand deutlich anders anfühlen als zwischen den Häusern der Altstadt.',
      'El verano suele ser seco y luminoso. En invierno pasan más frentes y llueve con más frecuencia. El levante llega del este y el poniente, del oeste. Con la misma temperatura, una tarde en la playa abierta se siente de otra forma que entre las casas del casco antiguo.',
      'De zomer is meestal droog en licht. In de winter komen er vaker regen en fronten langs. De Levante komt uit het oosten, de Poniente uit het westen. Bij dezelfde luchttemperatuur voelt een middag op het open strand anders dan tussen de huizen in de oude stad.',
      'Sommaren är oftast torr och ljus. På vintern passerar fler fronter och det regnar oftare. Levante blåser från öster och Poniente från väster. Vid samma lufttemperatur kan en eftermiddag på den öppna stranden kännas annorlunda än mellan husen i gamla stan.'
    ),
    summaryItems: [
      {
        label: l('Local lens', 'Lokaler Fokus', 'Clave local', 'Lokale lens', 'Lokalt fokus'),
        value: l(
          'Strait · Atlantic · wind',
          'Meerenge · Atlantik · Wind',
          'Estrecho · Atlántico · viento',
          'Straat · Atlantisch · wind',
          'Sund · Atlanten · vind'
        )
      },
      {
        label: l('Wind names', 'Windnamen', 'Vientos', 'Windnamen', 'Vindnamn'),
        value: l(
          'Levante · Poniente',
          'Levante · Poniente',
          'Levante · Poniente',
          'Levante · Poniente',
          'Levante · Poniente'
        )
      },
      {
        label: l('Daily check', 'Tagescheck', 'Consulta diaria', 'Dagcheck', 'Dagskontroll'),
        value: l(
          'Forecast + wind',
          'Vorhersage + Wind',
          'Previsión + viento',
          'Verwachting + wind',
          'Prognos + vind'
        )
      }
    ],
    factorsTitle: l(
      'The Strait makes wind part of ordinary travel planning',
      'An der Meerenge gehört Wind zur normalen Reiseplanung',
      'En el Estrecho, el viento forma parte de la planificación normal',
      'Aan de Straat hoort wind bij gewone reisplanning',
      'Vid sundet ingår vinden i vanlig reseplanering'
    ),
    factors: lp(
      [
        'Tarifa sits where Atlantic and Mediterranean contexts meet. The Strait helps explain a strongly maritime, exposed setting, but conditions still vary by day and place.',
        'Levante is the easterly wind and Poniente the westerly name travellers hear most often. Neither name guarantees a fixed force, temperature or beach experience.'
      ],
      [
        'Tarifa liegt im Übergang von atlantischem und mediterranem Kontext. Die Meerenge erklärt die maritime, exponierte Lage; die Bedingungen unterscheiden sich dennoch nach Tag und Ort.',
        'Levante bezeichnet den Ostwind, Poniente den Westwind. Keiner der Namen garantiert feste Stärke, Temperatur oder Strandkomfort.'
      ],
      [
        'Tarifa se sitúa entre contextos atlántico y mediterráneo. El Estrecho explica su exposición marítima, pero las condiciones varían según día y lugar.',
        'Levante es el viento del este y Poniente el del oeste. Ningún nombre garantiza fuerza, temperatura o confort fijo.'
      ],
      [
        'Tarifa ligt waar Atlantische en mediterrane context samenkomen. De Straat verklaart de maritieme blootstelling, maar omstandigheden verschillen per dag en plek.',
        'Levante is de oostenwind en Poniente de westenwind. Geen van beide namen garandeert vaste kracht, temperatuur of strandcomfort.'
      ],
      [
        'Tarifa ligger där atlantisk och mediterran kontext möts. Sundet förklarar det maritima, exponerade läget men förhållanden varierar mellan dagar och platser.',
        'Levante är östvinden och Poniente västvinden. Inget namn garanterar fast styrka, temperatur eller strandkomfort.'
      ]
    ),
    factorItems: [
      {
        title: l(
          'Strait and Atlantic',
          'Meerenge und Atlantik',
          'Estrecho y Atlántico',
          'Straat en Atlantische Oceaan',
          'Sund och Atlanten'
        ),
        text: l(
          'Passing systems, marine air and exposure create a more changeable feel than a temperature table alone suggests.',
          'Durchziehende Systeme, Meeresluft und Exposition erzeugen mehr Wechsel, als eine Temperaturtabelle zeigt.',
          'Sistemas, aire marino y exposición crean más variación de la que muestra una tabla térmica.',
          'Fronten, zeelucht en blootstelling geven meer variatie dan een temperatuurtabel toont.',
          'Fronter, havsluft och exponering ger mer variation än en temperaturtabell visar.'
        )
      },
      {
        title: l(
          'Levante and Poniente',
          'Levante und Poniente',
          'Levante y Poniente',
          'Levante en Poniente',
          'Levante och Poniente'
        ),
        text: l(
          'Direction matters to comfort, but strength and local shelter must be checked for the day.',
          'Die Richtung prägt den Komfort; Stärke und örtlicher Schutz müssen tagesaktuell geprüft werden.',
          'La dirección importa, pero fuerza y abrigo local deben comprobarse cada día.',
          'Richting beïnvloedt comfort; kracht en lokale beschutting moeten actueel worden bekeken.',
          'Riktningen påverkar komforten; styrka och lokalt skydd måste kontrolleras för dagen.'
        )
      },
      {
        title: l(
          'General guide, not spot advice',
          'Allgemeiner Guide, keine Spot-Beratung',
          'Guía general, no consejo de spot',
          'Algemene gids, geen spotadvies',
          'Allmän guide, inget spotråd'
        ),
        text: l(
          'Technical watersports and beach-safety decisions belong with current specialist information.',
          'Technische Wassersport- und Sicherheitsentscheidungen gehören zu aktuellen Spezialinformationen.',
          'Deporte acuático y seguridad requieren información técnica y actual.',
          'Technische watersport- en veiligheidskeuzes horen bij actuele specialistische informatie.',
          'Tekniska vattensport- och säkerhetsbeslut hör till aktuell specialistinformation.'
        )
      }
    ],
    seasonNotes: [
      l(
        'Longer days and mixed conditions suit flexible combinations of town, coast and landscape.',
        'Längere Tage und gemischte Bedingungen eignen sich für flexible Kombinationen aus Ort, Küste und Landschaft.',
        'Días largos y condiciones mixtas para combinar con flexibilidad pueblo, costa y paisaje.',
        'Langere dagen en gemengde omstandigheden voor flexibele combinaties van stad, kust en landschap.',
        'Längre dagar och blandade förhållanden för flexibla kombinationer av stad, kust och landskap.'
      ),
      l(
        'Dry and bright, with sun and wind both central to beach comfort.',
        'Trocken und hell; für den Strandkomfort zählen Sonne und Wind gemeinsam.',
        'Seco y luminoso, con sol y viento juntos en el confort de playa.',
        'Droog en helder, met zon en wind samen bepalend voor strandcomfort.',
        'Torrt och ljust, med både sol och vind centrala för strandkomfort.'
      ),
      l(
        'September may still feel summery before rain and Atlantic variability become more prominent.',
        'September kann sommerlich bleiben, bevor Regen und atlantische Wechselhaftigkeit zunehmen.',
        'Septiembre puede seguir veraniego antes de aumentar lluvia y variabilidad atlántica.',
        'September kan zomers blijven voordat regen en Atlantische wisselvalligheid toenemen.',
        'September kan kännas somrig innan regn och atlantisk variation ökar.'
      ),
      l(
        'Mild in coastal terms, but more exposed to rain, fronts and changing wind.',
        'Für Küstenverhältnisse mild, aber stärker von Regen, Fronten und Windwechseln geprägt.',
        'Suave para la costa, pero más expuesto a lluvia, frentes y cambios de viento.',
        'Mild voor de kust, maar meer blootgesteld aan regen, fronten en veranderende wind.',
        'Milt för kusten, men mer utsatt för regn, fronter och växlande vind.'
      )
    ],
    intentNotes: [
      l(
        'Summer’s dry, bright rhythm gives you long hours between beach and town. Check the current wind first, then choose the shore whose shelter suits the day.',
        'Der trockene, helle Sommerrhythmus schenkt euch lange Stunden zwischen Strand und Ort. Prüft zuerst den aktuellen Wind und wählt dann den Küstenabschnitt, dessen Schutz zum Tag passt.',
        'El ritmo seco y luminoso del verano ofrece muchas horas entre playa y pueblo. Consultad primero el viento actual y elegid después la costa cuyo abrigo encaje con el día.',
        'Het droge, lichte zomerritme geeft jullie lange uren tussen strand en stad. Bekijk eerst de actuele wind en kies daarna de kust waarvan de beschutting bij de dag past.',
        'Sommarens torra, ljusa rytm ger er långa timmar mellan strand och stad. Kontrollera dagens vind först och välj sedan den kuststräcka vars skydd passar dagen.'
      ),
      l(
        'Spring and autumn invite days that move between old town, coast and landscape. Keeping those options interchangeable turns changing wind into a choice rather than a disruption.',
        'Frühling und Herbst laden zu Tagen zwischen Altstadt, Küste und Landschaft ein. Wenn diese Optionen austauschbar bleiben, wird wechselnder Wind zur Wahl statt zur Störung.',
        'Primavera y otoño invitan a pasar del casco antiguo a la costa y al paisaje. Mantener esas opciones intercambiables convierte el cambio de viento en una elección, no en una interrupción.',
        'Lente en herfst nodigen uit tot dagen tussen oude stad, kust en landschap. Als die opties uitwisselbaar blijven, wordt veranderende wind een keuze in plaats van een onderbreking.',
        'Vår och höst bjuder in till dagar mellan gamla stan, kusten och landskapet. När alternativen kan byta plats blir växlande vind ett val i stället för ett avbrott.'
      ),
      l(
        'Outside peak summer, Tarifa’s quieter streets leave room for a slow lunch, a walk by the walls and an evening together; let the forecast decide which comes first.',
        'Außerhalb des Hochsommers lassen Tarifas ruhigere Gassen Raum für einen langen Lunch, einen Weg an der Mauer und einen gemeinsamen Abend; die Vorhersage bestimmt nur die Reihenfolge.',
        'Fuera del verano punta, las calles tranquilas de Tarifa dejan espacio para un almuerzo largo, un paseo junto a la muralla y una tarde juntos; la previsión solo decide el orden.',
        'Buiten hoogzomer laten Tarifas rustigere straten ruimte voor een lange lunch, een wandeling langs de muren en een avond samen; de verwachting bepaalt alleen de volgorde.',
        'Utanför högsommaren ger Tarifas lugnare gator utrymme för en lång lunch, en promenad längs murarna och en kväll tillsammans; prognosen avgör bara ordningen.'
      ),
      l(
        'A longer winter stay brings everyday Tarifa into view. The dedicated guide helps you choose home comfort and routines while flexible days follow fronts and clearer intervals.',
        'Ein längerer Winteraufenthalt zeigt euch Tarifas Alltag. Der eigene Guide hilft bei Wohnkomfort und Routinen, während flexible Tage den Fronten und helleren Phasen folgen.',
        'Una estancia larga en invierno descubre la Tarifa cotidiana. La guía específica ayuda con el confort de la vivienda y las rutinas mientras los días flexibles siguen los frentes y los claros.',
        'Een langer winterverblijf brengt het dagelijkse Tarifa in beeld. De aparte gids helpt met wooncomfort en routines, terwijl flexibele dagen fronten en heldere perioden volgen.',
        'En längre vintervistelse visar vardagens Tarifa. Den särskilda guiden hjälper er med boendekomfort och rutiner medan flexibla dagar följer fronter och klarare perioder.'
      )
    ],
    practical: lp(
      [
        'In gusty weather there is an easy walk back from the southern end of Los Lances through La Marina. Once you are home, you can make lunch and see if the wind eases later.',
        'If you want to stay in town, you can go through the Puerta de Jerez and spend some time in the lanes. For a particular meal, look at the restaurant’s kitchen hours before you set out.'
      ],
      [
        'Bei Böen kommt ihr vom südlichen Ende von Los Lances über La Marina schnell zurück. Daheim könnt ihr etwas kochen und später schauen, ob der Wind nachlässt.',
        'Wenn ihr lieber im Ort bleibt, geht ihr durch die Puerta de Jerez und könnt euch in den Gassen Zeit lassen. Wenn ihr in einem bestimmten Lokal essen möchtet, schaut vor dem Losgehen auf dessen Küchenzeiten.'
      ],
      [
        'Si hay rachas, desde el extremo sur de Los Lances podéis volver a pie por La Marina. Ya en casa podéis preparar algo y ver si el viento baja más tarde.',
        'Si os quedáis en el pueblo, podéis entrar por la Puerta de Jerez y pasear por las calles sin prisa. Si os apetece comer en un local concreto, mirad su horario de cocina antes de salir.'
      ],
      [
        'Bij windstoten lopen jullie vanaf de zuidkant van Los Lances via La Marina terug. Thuis kunnen jullie iets koken en later kijken of de wind afneemt.',
        'Blijven jullie liever in de stad, ga dan door de Puerta de Jerez en wandel rustig door de straatjes. Willen jullie ergens specifiek eten, kijk dan voor vertrek wanneer de keuken open is.'
      ],
      [
        'Vid byvindar går ni lätt tillbaka från södra delen av Los Lances genom La Marina. Väl hemma kan ni laga något och se om vinden mojnar senare.',
        'Stannar ni hellre i stan kan ni gå genom Puerta de Jerez och ta det lugnt i gränderna. Vill ni äta på ett visst ställe, titta på kökets öppettider innan ni går.'
      ]
    ),
    closingTitle: l(
      'Shelter is a question of address',
      'Windschatten ist eine Frage der Adresse',
      'El abrigo es cuestión de dirección',
      'Beschutting is een kwestie van adres',
      'Lä är en fråga om adress'
    ),
    closingBody: l(
      'At our Family & Surf apartment you have a covered balcony overlooking the Atlantic. On a windy day you are close enough to Los Lances to go back when the weather eases.',
      'Bei Family & Surf habt ihr einen überdachten Balkon mit Blick auf den Atlantik. Wenn es windig ist, seid ihr nah genug an Los Lances, um später zurückzugehen, sobald es ruhiger wird.',
      'En Family & Surf tenéis un balcón cubierto con vistas al Atlántico. Si sopla el viento, Los Lances queda lo bastante cerca como para volver andando cuando amaine.',
      'Bij Family & Surf hebben jullie een overdekt balkon met uitzicht over de Atlantische Oceaan. Op een winderige dag is Los Lances dichtbij genoeg om later terug te lopen als het rustiger wordt.',
      'På Family & Surf har ni en balkong under tak med utsikt över Atlanten. På en blåsig dag är Los Lances nära nog för att gå tillbaka när vädret lugnar sig.'
    ),
    sourceText: l(
      'The monthly figures are long-term averages from Climate-Data.org. For the wind on your dates, AEMET gives the direction, gusts and coastal warnings separately.',
      'Die Monatswerte sind langjährige Mittelwerte von Climate-Data.org. Für eure Reisetage zeigt AEMET Windrichtung, Böen und Küstenwarnungen gesondert an.',
      'Los datos mensuales son medias de varios años de Climate-Data.org. Para las fechas de vuestro viaje, AEMET indica por separado la dirección, las rachas y los avisos costeros.',
      'De maandcijfers zijn langjarige gemiddelden van Climate-Data.org. Voor jullie reisdata toont AEMET de windrichting, windstoten en kustwaarschuwingen afzonderlijk.',
      'Månadsvärdena är långtidsmedel från Climate-Data.org. För era resedatum visar AEMET separat vindriktning, byvindar och kustvarningar.'
    )
  }
} as const;

const dailyLifeTokens: Record<WeatherDestination, LinkToken> = {
  frigiliana: 'frigiliana_daily_life',
  nerja: 'nerja_daily_life',
  tarifa: 'tarifa_daily_life'
};

const dailyLifeLabels: Record<AmaraLanguage, string> = {
  en: 'Where you shop, and what is open when',
  de: 'Wo ihr einkauft und was wann offen hat',
  es: 'Dónde comprar y qué está abierto y cuándo',
  nl: 'Waar je boodschappen doet en wat wanneer open is',
  sv: 'Var ni handlar och vad som är öppet när'
};

/** One icon per local climate driver. Held per destination because a symbol is not translated. */
const factorIcons: Record<WeatherDestination, LocationGuideIconName[]> = {
  frigiliana: ['elevation', 'evening', 'coast'],
  nerja: ['coast', 'sunshine', 'comparison'],
  tarifa: ['coast', 'comparison', 'municipality']
};

const relatedTokens: Record<WeatherDestination, LinkToken[]> = {
  frigiliana: ['frigiliana_stairs', 'frigiliana_winter_stays'],
  nerja: ['nerja_where_to_stay', 'nerja_winter_stays'],
  tarifa: ['tarifa_where_to_stay', 'tarifa_winter_stays']
};

const destinationLiveForecast: Record<AmaraLanguage, WeatherAuthorityContent['forecast']> = {
  en: {
    eyebrow: 'Short-term forecast',
    title: 'Is your trip getting close?',
    paragraphs: [
      'Then the climate pattern becomes a plan for the next few days. Here is AEMET’s official municipal forecast for Frigiliana.',
      'Sun, shade and open paths can still feel different, so use it as clear guidance rather than a promise for every street.'
    ],
    cta: 'Open the forecast on AEMET',
    live: {
      loading: 'Loading the official forecast…',
      today: 'Today',
      tomorrow: 'Tomorrow',
      high: 'High',
      low: 'Low',
      rain: 'Rain up to',
      issued: 'Updated by AEMET',
      unavailable: 'The forecast is currently unavailable.',
      unavailableText: 'Try again later. The climate information on this page still helps you plan the trip.',
      source: 'Official source: AEMET'
    }
  },
  de: {
    eyebrow: 'Kurzfristige Vorhersage',
    title: 'Euer Urlaub steht kurz bevor?',
    paragraphs: [
      'Dann wird aus dem Klimamuster ein Plan für die nächsten Tage. Hier seht ihr die amtliche AEMET-Gemeindeprognose für Frigiliana.',
      'Für euren genauen Weg schaut zusätzlich auf Sonne, Schatten und offene Passagen — so wird aus der Gemeindeprognose ein guter Tagesplan.'
    ],
    cta: 'Vorhersage direkt bei AEMET öffnen',
    live: {
      loading: 'Amtliche Vorhersage wird geladen …',
      today: 'Heute',
      tomorrow: 'Morgen',
      high: 'Höchstwert',
      low: 'Tiefstwert',
      rain: 'Regen bis zu',
      issued: 'Aktualisiert von AEMET',
      unavailable: 'Die Vorhersage ist gerade nicht verfügbar.',
      unavailableText: 'Versucht es später noch einmal. Die Klimainformationen auf dieser Seite helfen euch weiterhin bei der Reiseplanung.',
      source: 'Amtliche Quelle: AEMET'
    }
  },
  es: {
    eyebrow: 'Previsión a corto plazo',
    title: '¿Se acerca vuestro viaje?',
    paragraphs: [
      'Entonces el patrón climático se convierte en un plan para los próximos días. Aquí tenéis la predicción municipal oficial de AEMET para Frigiliana.',
      'El sol, la sombra y los caminos abiertos pueden sentirse distintos, así que usadla como orientación clara, no como promesa para cada calle.'
    ],
    cta: 'Abrir la previsión en AEMET',
    live: {
      loading: 'Cargando la previsión oficial…',
      today: 'Hoy',
      tomorrow: 'Mañana',
      high: 'Máxima',
      low: 'Mínima',
      rain: 'Lluvia hasta',
      issued: 'Actualizado por AEMET',
      unavailable: 'La previsión no está disponible ahora.',
      unavailableText: 'Volved a intentarlo más tarde. La información climática de esta página sigue ayudando a planificar el viaje.',
      source: 'Fuente oficial: AEMET'
    }
  },
  nl: {
    eyebrow: 'Verwachting voor de komende dagen',
    title: 'Komt jullie reis dichterbij?',
    paragraphs: [
      'Dan wordt het klimaatpatroon een plan voor de komende dagen. Hier zien jullie de officiële gemeenteverwachting van AEMET voor Frigiliana.',
      'Zon, schaduw en open paden kunnen toch anders aanvoelen. Gebruik de verwachting daarom als duidelijke leidraad, niet als belofte voor elke straat.'
    ],
    cta: 'Open de verwachting bij AEMET',
    live: {
      loading: 'Officiële verwachting wordt geladen…',
      today: 'Vandaag',
      tomorrow: 'Morgen',
      high: 'Maximum',
      low: 'Minimum',
      rain: 'Regen tot',
      issued: 'Bijgewerkt door AEMET',
      unavailable: 'De verwachting is nu niet beschikbaar.',
      unavailableText: 'Probeer het later nog eens. De klimaatinformatie op deze pagina helpt nog steeds bij het plannen van jullie reis.',
      source: 'Officiële bron: AEMET'
    }
  },
  sv: {
    eyebrow: 'Prognos för de närmaste dagarna',
    title: 'Närmar sig er resa?',
    paragraphs: [
      'Då blir klimatmönstret en plan för de närmaste dagarna. Här ser ni AEMET:s officiella kommunprognos för Frigiliana.',
      'Sol, skugga och öppna leder kan ändå kännas olika, så använd prognosen som tydlig vägledning – inte som ett löfte för varje gata.'
    ],
    cta: 'Öppna prognosen hos AEMET',
    live: {
      loading: 'Den officiella prognosen hämtas…',
      today: 'I dag',
      tomorrow: 'I morgon',
      high: 'Högsta',
      low: 'Lägsta',
      rain: 'Regn upp till',
      issued: 'Uppdaterat av AEMET',
      unavailable: 'Prognosen är inte tillgänglig just nu.',
      unavailableText: 'Försök igen senare. Klimatinformationen på sidan hjälper fortfarande när ni planerar resan.',
      source: 'Officiell källa: AEMET'
    }
  }
};

function getDestinationLiveForecast(
  destination: WeatherDestination,
  lang: AmaraLanguage,
  common: SharedLocale
): WeatherAuthorityContent['forecast'] {
  const forecast = destinationLiveForecast[lang];
  if (destination === 'frigiliana') return forecast;

  return {
    eyebrow: common.forecastEyebrow,
    title: common.forecastTitle,
    paragraphs: common.forecastParagraphs,
    cta: common.forecastCta,
    live: forecast.live
  };
}

export function getWeatherAuthorityContent(destination: WeatherDestination, lang: AmaraLanguage): WeatherAuthorityContent {
  const common = shared[lang];
  const profile: DestinationLocale = resolveLocale(profiles[destination], lang);
  const place = weatherDestinationNames[destination];
  const links: WeatherAuthorityContent['sources']['links'] = [
    { label: `Climate-Data.org · ${place}`, text: common.modelSourceText, href: climateDataSourceUrls[destination] },
    { label: `AEMET · ${place}`, text: common.forecastSourceText, href: weatherForecastUrls[destination] }
  ];

  if (destination === 'frigiliana') {
    const homeCitySource: Record<AmaraLanguage, { label: string; text: string; href: string }> = {
      en: { label: 'Met Office · London', text: 'Official 1991–2020 average daily maximum temperatures.', href: metOfficeLondonNormalsUrl },
      de: { label: 'DWD · Berlin', text: 'Amtliche Normalwerte 1991–2020 für das mittlere tägliche Temperaturmaximum.', href: dwdBerlinDailyMaxNormalsUrl },
      es: { label: 'AEMET · Madrid', text: 'Valores climatológicos oficiales de la temperatura máxima media.', href: aemetMadridNormalsUrl },
      nl: { label: 'KNMI · Amsterdam', text: 'Officiële klimaatnormalen 1991–2020 voor de gemiddelde maximumtemperatuur.', href: knmiAmsterdamNormalsUrl },
      sv: { label: 'SMHI · Stockholm', text: 'Officiella normalvärden 1991–2020 för dagens genomsnittliga högsta temperatur.', href: smhiStockholmNormalsUrl }
    };
    links.splice(1, 0, homeCitySource[lang]);

    const roundTripSourceText: Record<AmaraLanguage, string> = {
      en: 'Official average daily maximum temperatures for Málaga, Granada, Sevilla and Córdoba.',
      de: 'Amtliche mittlere Tageshöchsttemperaturen für Málaga, Granada, Sevilla und Córdoba.',
      es: 'Temperaturas máximas diarias medias oficiales de Málaga, Granada, Sevilla y Córdoba.',
      nl: 'Officiële gemiddelde dagelijkse maximumtemperaturen voor Málaga, Granada, Sevilla en Córdoba.',
      sv: 'Officiella genomsnittliga dagshögsta temperaturer för Málaga, Granada, Sevilla och Córdoba.'
    };
    links.splice(2, 0, {
      label: 'AEMET · Málaga, Granada, Sevilla & Córdoba',
      text: roundTripSourceText[lang],
      href: aemetAndalusiaNormalsUrl
    });
  }

  if (destination === 'tarifa') {
    const stationText: Record<AmaraLanguage, string> = {
      en: 'Official monthly climate normals for temperature, rainfall and rain days at Tarifa station 6001.',
      de: 'Amtliche Monatsnormalwerte für Temperatur, Niederschlag und Regentage an der Tarifa-Station 6001.',
      es: 'Valores climáticos mensuales oficiales de temperatura, precipitación y días de lluvia en la estación 6001 de Tarifa.',
      nl: 'Officiële maandnormalen voor temperatuur, neerslag en regendagen bij station Tarifa 6001.',
      sv: 'Officiella månadsnormaler för temperatur, nederbörd och regndagar vid station Tarifa 6001.'
    };
    links.splice(1, 0,
      { label: 'AEMET · Tarifa station 6001', text: stationText[lang], href: tarifaNormalsUrl },
      { label: 'Junta de Andalucía · Levante & Poniente', text: profile.factorItems[1].text, href: juntaWindUrl }
    );
  }

  const navLabels: Record<AmaraLanguage, string> = {
    en: 'Weather & Seasons',
    de: 'Wetter & Jahreszeiten',
    es: 'Tiempo y estaciones',
    nl: 'Weer & seizoenen',
    sv: 'Väder & årstider'
  };
  const relatedItems: Record<WeatherDestination, Record<AmaraLanguage, Array<{ label: string; text: string }>>> = {
    frigiliana: {
      en: [{ label: 'How the village sits on the slope', text: 'Six kilometres above the coast and built into the hillside — that is where the steps, the views and the drive down to the beach come from.' }, { label: 'Winter stays in Frigiliana', text: 'All four stays have heating and underfloor heating in the bathroom; Lounis, Zaid and Maha also have a pellet stove.' }],
      de: [{ label: 'Wie das Dorf am Hang liegt', text: 'Sechs Kilometer über der Küste, an den Hang gebaut — daher die Stufen, die Aussicht und die Fahrt hinunter zum Strand.' }, { label: 'Winteraufenthalte in Frigiliana', text: 'Alle vier Unterkünfte haben Heizung und Fußbodenheizung im Bad, Lounis, Zaid und Maha zusätzlich einen Pelletofen.' }],
      es: [{ label: 'Cómo se asienta el pueblo en la ladera', text: 'Seis kilómetros por encima de la costa y construido en la ladera: de ahí vienen los escalones, las vistas y el trayecto en coche hasta la playa.' }, { label: 'Estancias de invierno en Frigiliana', text: 'Los cuatro alojamientos tienen calefacción y suelo radiante en el baño; Lounis, Zaid y Maha, además, estufa de pellets.' }],
      nl: [{ label: 'Hoe het dorp tegen de helling ligt', text: 'Zes kilometer boven de kust en tegen de helling gebouwd — daar komen de treden, het uitzicht en de rit naar het strand vandaan.' }, { label: 'Winterverblijven in Frigiliana', text: 'Alle vier de verblijven hebben verwarming en vloerverwarming in de badkamer; Lounis, Zaid en Maha bovendien een pelletkachel.' }],
      sv: [{ label: 'Hur byn ligger i sluttningen', text: 'Sex kilometer ovanför kusten och byggd in i sluttningen — därifrån kommer trappstegen, utsikten och bilfärden ner till stranden.' }, { label: 'Vintervistelser i Frigiliana', text: 'Alla fyra boendena har värme och golvvärme i badrummet; Lounis, Zaid och Maha har dessutom pelletskamin.' }],
    },
    nerja: {
      en: [{ label: 'How coast and hillside meet', text: 'The town lies flat by the water with the ground rising behind it. That decides how far you walk to the sand and how sheltered an afternoon turns out.' }, { label: 'Winter stays in Nerja', text: 'Coastal days stay mild and the evenings cool down, and then what is indoors counts. AMARA Playa has heating, a full kitchen and a washing machine, 200 metres from Torrecilla beach.' }],
      de: [{ label: 'Wie Küste und Hang zusammenkommen', text: 'Der Ort liegt flach am Wasser, dahinter steigt das Gelände an. Das entscheidet, wie weit ihr zum Sand lauft und wie geschützt ein Nachmittag ausfällt.' }, { label: 'Winteraufenthalte in Nerja', text: 'Die Küstentage bleiben mild, die Abende kühlen ab — dann zählt, was drinnen da ist. AMARA Playa hat Heizung, eine voll ausgestattete Küche und Waschmaschine, 200 Meter vom Strand Torrecilla.' }],
      es: [{ label: 'Cómo se juntan costa y ladera', text: 'El pueblo es llano junto al agua y detrás el terreno sube. Eso decide cuánto camináis hasta la arena y lo resguardada que sale una tarde.' }, { label: 'Estancias de invierno en Nerja', text: 'Los días de costa siguen suaves y las tardes refrescan, y entonces cuenta lo que hay dentro. AMARA Playa tiene calefacción, cocina completa y lavadora, a 200 metros de la playa de Torrecilla.' }],
      nl: [{ label: 'Hoe kust en helling samenkomen', text: 'De plaats ligt vlak aan het water, daarachter loopt het terrein op. Dat bepaalt hoe ver je naar het zand loopt en hoe beschut een middag uitvalt.' }, { label: 'Winterverblijven in Nerja', text: 'De kustdagen blijven mild en de avonden koelen af, en dan telt wat er binnen is. AMARA Playa heeft verwarming, een volledige keuken en een wasmachine, 200 meter van het strand Torrecilla.' }],
      sv: [{ label: 'Hur kust och sluttning möts', text: 'Orten ligger platt vid vattnet och bakom stiger terrängen. Det avgör hur långt ni går till sanden och hur skyddad en eftermiddag blir.' }, { label: 'Vintervistelser i Nerja', text: 'Kustdagarna förblir milda och kvällarna svalnar, och då räknas det som finns inomhus. AMARA Playa har värme, fullt kök och tvättmaskin, 200 meter från stranden Torrecilla.' }],
    },
    tarifa: {
      en: [{ label: 'Why the wind rules here', text: 'Two seas meet at a narrow headland. That is why the wind turns between Levante and Poniente, and why not every beach works on every day.' }, { label: 'Winter stays in Tarifa', text: 'Fronts pass through in winter, so a second plan counts here more than elsewhere. AMARA Family & Surf has 75 m² over two floors, a wood-burning fireplace and heating — and the supermarket is directly opposite.' }],
      de: [{ label: 'Warum hier der Wind regiert', text: 'An einer schmalen Landzunge treffen zwei Meere aufeinander. Deshalb dreht der Wind zwischen Levante und Poniente, und deshalb funktioniert nicht jeder Strand an jedem Tag.' }, { label: 'Winteraufenthalte in Tarifa', text: 'Im Winter ziehen Fronten durch, und ein zweiter Plan zählt hier mehr als anderswo. AMARA Family & Surf hat 75 m² auf zwei Etagen, Holzkamin und Heizung — und der Supermarkt liegt direkt gegenüber.' }],
      es: [{ label: 'Por qué aquí manda el viento', text: 'Dos mares se encuentran en una punta estrecha. Por eso el viento gira entre Levante y Poniente, y por eso no todas las playas funcionan todos los días.' }, { label: 'Estancias de invierno en Tarifa', text: 'En invierno pasan frentes, así que aquí un plan B cuenta más que en otros sitios. AMARA Family & Surf tiene 75 m² en dos plantas, chimenea de leña y calefacción, y el supermercado está justo enfrente.' }],
      nl: [{ label: 'Waarom hier de wind regeert', text: 'Bij een smalle landtong komen twee zeeën samen. Daarom draait de wind tussen Levante en Poniente, en daarom werkt niet elk strand op elke dag.' }, { label: 'Winterverblijven in Tarifa', text: 'In de winter trekken fronten over, dus een tweede plan telt hier meer dan elders. AMARA Family & Surf heeft 75 m² over twee verdiepingen, een houtkachel en verwarming — en de supermarkt ligt recht tegenover.' }],
      sv: [{ label: 'Varför vinden bestämmer här', text: 'Vid en smal udde möts två hav. Därför vrider vinden mellan levante och poniente, och därför fungerar inte varje strand varje dag.' }, { label: 'Vintervistelser i Tarifa', text: 'På vintern drar fronter förbi, så en andra plan räknas mer här än på andra håll. AMARA Family & Surf har 75 m² på två plan, braskamin och värme — och stormarknaden ligger tvärs över gatan.' }],
    },
  };
  const frigilianaBestTime: Record<AmaraLanguage, { eyebrow: string; title: string; intro: string; titles: string[] }> = {
    en: { eyebrow: 'Your time in Frigiliana', title: 'Between beaches, mountains and quiet lanes', intro: 'One day stretches out by the sea, another begins early in the mountains. In between there is time for a road trip through Andalucía — and in winter, the village settles into its calmest rhythm.', titles: ['Beaches', 'Hiking', 'Road trip', 'Winter stays'] },
    de: { eyebrow: 'Eure Zeit in Frigiliana', title: 'Zwischen Stränden, Bergen und ruhigen Gassen', intro: 'Mal wird es ein langer Tag am Meer, mal geht ihr früh hinauf in die Berge. Dazwischen bleibt Zeit für eine Rundreise durch Andalusien — und im Winter gehört das Dorf fast euch.', titles: ['Strände', 'Wandern', 'Rundreise', 'Winteraufenthalte'] },
    es: { eyebrow: 'Vuestros días en Frigiliana', title: 'Entre playas, sierra y calles tranquilas', intro: 'Un día se alarga junto al mar y otro empieza temprano en la sierra. Entre medias queda tiempo para una ruta por Andalucía; en invierno, el pueblo recupera su ritmo más tranquilo.', titles: ['Playas', 'Senderismo', 'Ruta', 'Invierno'] },
    nl: { eyebrow: 'Jullie tijd in Frigiliana', title: 'Tussen stranden, bergen en rustige straatjes', intro: 'De ene dag duurt lang aan zee, de andere begint vroeg in de bergen. Daartussen is er tijd voor een rondreis door Andalusië — en in de winter komt het dorp helemaal tot rust.', titles: ['Stranden', 'Wandelen', 'Rondreis', 'Winterverblijf'] },
    sv: { eyebrow: 'Er tid i Frigiliana', title: 'Mellan stränder, berg och lugna gränder', intro: 'En dag blir lång vid havet, en annan börjar tidigt i bergen. Däremellan finns tid för en rundresa genom Andalusien — och på vintern hittar byn sin allra lugnaste rytm.', titles: ['Stränder', 'Vandring', 'Rundresa', 'Vintervistelse'] }
  };
  const frigilianaTableIntros: Record<AmaraLanguage, string> = {
    en: 'The table shows you how the year changes. In summer, put steep paths into the early or late hours; in winter, bring a jacket for the evening.',
    de: 'Durch Frigilianas steile Gassen spaziert es sich im Sommer morgens oder am frühen Abend besonders angenehm. An sonnigen Wintertagen eignet sich die Mittagszeit besonders gut für eine Runde durchs Dorf.',
    es: 'La tabla muestra cómo cambia el año. En verano, las cuestas se disfrutan mejor a primera o última hora; en invierno viene bien una chaqueta para la tarde.',
    nl: 'De tabel laat snel zien hoe het jaar verandert. In de zomer plan je steile wegen vroeg of laat; in de winter hoort een jas voor de avond in de koffer.',
    sv: 'Tabellen visar snabbt hur året förändras. På sommaren lägger ni branta vägar tidigt eller sent; på vintern hör en jacka för kvällen till packningen.'
  };
  // These monthly values describe the six-kilometre coast Nerja and Frigiliana
  // share; the point model returns the same series for both, so the table intro
  // states plainly that this is a regional read rather than a Nerja measurement.
  const nerjaTableIntros: Record<AmaraLanguage, string> = {
    en: 'These monthly figures cover the coastal region Nerja and Frigiliana share — a regional read of how the year changes. For longer walks, summer is easiest in the morning and early evening, winter in the sunny hours around midday.',
    de: 'Diese Monatswerte gelten für die gemeinsame Küstenregion von Nerja und Frigiliana — eine regionale Orientierung, wie sich das Jahr verändert. Für längere Spaziergänge sind im Sommer der Morgen und der frühe Abend am angenehmsten, im Winter die sonnigen Stunden mitten am Tag.',
    es: 'Estos valores mensuales cubren la franja costera que comparten Nerja y Frigiliana: una orientación regional de cómo cambia el año. Para paseos largos, en verano lo mejor es la mañana y el atardecer; en invierno, las horas de sol del mediodía.',
    nl: 'Deze maandwaarden gelden voor de kuststreek die Nerja en Frigiliana delen — een regionaal beeld van hoe het jaar verandert. Voor langere wandelingen is de zomer het prettigst in de ochtend en vroege avond, de winter in de zonnige uren rond het middaguur.',
    sv: 'De här månadsvärdena gäller kustregionen som Nerja och Frigiliana delar — en regional bild av hur året förändras. För längre promenader är sommaren skönast på morgonen och tidiga kvällen, vintern under de soliga timmarna mitt på dagen.'
  };
  // Tarifa keeps its own modelled series, so the honesty note is different: these
  // are a long-term read of the Strait, and the day-to-day story here is the wind
  // the table cannot show — the wording mirrors the destination's own sourceText.
  const tarifaTableIntros: Record<AmaraLanguage, string> = {
    en: 'These monthly figures give a long-term read of temperature, rain and sun at the Strait. What the table does not show is the wind — and here it is the wind that decides a day more than the thermometer does.',
    de: 'Diese Monatswerte geben eine langfristige Orientierung zu Temperatur, Regen und Sonne an der Meerenge. Was die Tabelle nicht abbildet, ist der Wind — und der entscheidet hier einen Tag mehr als das Thermometer.',
    es: 'Estos valores mensuales ofrecen una orientación a largo plazo de temperatura, lluvia y sol en el Estrecho. Lo que la tabla no muestra es el viento, y aquí el viento decide un día más que el termómetro.',
    nl: 'Deze maandwaarden geven een langjarig beeld van temperatuur, regen en zon aan de Straat. Wat de tabel niet laat zien is de wind — en die bepaalt hier een dag meer dan de thermometer.',
    sv: 'De här månadsvärdena ger en långsiktig bild av temperatur, regn och sol vid sundet. Det tabellen inte visar är vinden — och här avgör vinden en dag mer än termometern.'
  };
  const frigilianaIntentLinks: Record<AmaraLanguage, Array<{ token: LinkToken; label: string; extra?: { token: LinkToken; label: string } }>> = {
    en: [
      { token: 'frigiliana_beaches_authority', label: 'Explore beaches near Frigiliana', extra: { token: 'amenities', label: 'What else is waiting in the apartments' } },
      { token: 'frigiliana_hiking_authority', label: 'Compare the four hiking routes' },
      { token: 'frigiliana_daytrips_authority', label: 'Plan day trips from Frigiliana' },
      { token: 'frigiliana_winter_stays', label: 'Explore winter stays in Frigiliana' }
    ],
    de: [
      { token: 'frigiliana_beaches_authority', label: 'Strände rund um Frigiliana entdecken', extra: { token: 'amenities', label: 'Was sonst noch in den Apartments wartet' } },
      { token: 'frigiliana_hiking_authority', label: 'Die vier Wanderrouten vergleichen' },
      { token: 'frigiliana_daytrips_authority', label: 'Ausflüge ab Frigiliana planen' },
      { token: 'frigiliana_winter_stays', label: 'Winteraufenthalte in Frigiliana entdecken' }
    ],
    es: [
      { token: 'frigiliana_beaches_authority', label: 'Descubrir playas cerca de Frigiliana', extra: { token: 'amenities', label: 'Qué más os espera en los apartamentos' } },
      { token: 'frigiliana_hiking_authority', label: 'Comparar las cuatro rutas de senderismo' },
      { token: 'frigiliana_daytrips_authority', label: 'Planear excursiones desde Frigiliana' },
      { token: 'frigiliana_winter_stays', label: 'Descubrir estancias de invierno en Frigiliana' }
    ],
    nl: [
      { token: 'frigiliana_beaches_authority', label: 'Ontdek stranden bij Frigiliana', extra: { token: 'amenities', label: 'Wat er verder in de appartementen klaarligt' } },
      { token: 'frigiliana_hiking_authority', label: 'Vergelijk de vier wandelroutes' },
      { token: 'frigiliana_daytrips_authority', label: 'Plan dagtochten vanuit Frigiliana' },
      { token: 'frigiliana_winter_stays', label: 'Ontdek winterverblijven in Frigiliana' }
    ],
    sv: [
      { token: 'frigiliana_beaches_authority', label: 'Upptäck stränder nära Frigiliana', extra: { token: 'amenities', label: 'Vad mer som väntar i lägenheterna' } },
      { token: 'frigiliana_hiking_authority', label: 'Jämför de fyra vandringslederna' },
      { token: 'frigiliana_daytrips_authority', label: 'Planera utflykter från Frigiliana' },
      { token: 'frigiliana_winter_stays', label: 'Upptäck vintervistelser i Frigiliana' }
    ]
  };
  const nerjaIntentLinks: Record<AmaraLanguage, Array<{ token: LinkToken; label: string; extra?: { token: LinkToken; label: string } }>> = {
    en: [
      { token: 'nerja_beaches_authority', label: 'Choose a Nerja beach' },
      { token: 'nerja_experience_hub', label: 'Explore Nerja together' },
      { token: 'nerja_daily_life', label: 'Discover Nerja’s daily rhythm' },
      { token: 'nerja_winter_stays', label: 'Explore winter stays in Nerja' }
    ],
    de: [
      { token: 'nerja_beaches_authority', label: 'Einen Strand in Nerja wählen' },
      { token: 'nerja_experience_hub', label: 'Nerja gemeinsam entdecken' },
      { token: 'nerja_daily_life', label: 'Nerjas Alltagsrhythmus kennenlernen' },
      { token: 'nerja_winter_stays', label: 'Winteraufenthalte in Nerja entdecken' }
    ],
    es: [
      { token: 'nerja_beaches_authority', label: 'Elegir una playa de Nerja' },
      { token: 'nerja_experience_hub', label: 'Descubrir Nerja juntos' },
      { token: 'nerja_daily_life', label: 'Conocer el ritmo cotidiano de Nerja' },
      { token: 'nerja_winter_stays', label: 'Descubrir estancias de invierno en Nerja' }
    ],
    nl: [
      { token: 'nerja_beaches_authority', label: 'Kies een strand in Nerja' },
      { token: 'nerja_experience_hub', label: 'Ontdek Nerja samen' },
      { token: 'nerja_daily_life', label: 'Ontdek het dagelijkse ritme van Nerja' },
      { token: 'nerja_winter_stays', label: 'Ontdek winterverblijven in Nerja' }
    ],
    sv: [
      { token: 'nerja_beaches_authority', label: 'Välj en strand i Nerja' },
      { token: 'nerja_experience_hub', label: 'Upptäck Nerja tillsammans' },
      { token: 'nerja_daily_life', label: 'Upptäck Nerjas vardagsrytm' },
      { token: 'nerja_winter_stays', label: 'Upptäck vintervistelser i Nerja' }
    ]
  };
  const tarifaIntentLinks: Record<AmaraLanguage, Array<{ token: LinkToken; label: string; extra?: { token: LinkToken; label: string } }>> = {
    en: [
      { token: 'tarifa_beaches_authority', label: 'Choose a Tarifa beach' },
      { token: 'tarifa_experience_hub', label: 'Explore Tarifa together' },
      { token: 'tarifa_old_town_history', label: 'Discover Tarifa’s old town' },
      { token: 'tarifa_winter_stays', label: 'Explore winter stays in Tarifa' }
    ],
    de: [
      { token: 'tarifa_beaches_authority', label: 'Einen Strand in Tarifa wählen' },
      { token: 'tarifa_experience_hub', label: 'Tarifa gemeinsam entdecken' },
      { token: 'tarifa_old_town_history', label: 'Tarifas Altstadt entdecken' },
      { token: 'tarifa_winter_stays', label: 'Winteraufenthalte in Tarifa entdecken' }
    ],
    es: [
      { token: 'tarifa_beaches_authority', label: 'Elegir una playa de Tarifa' },
      { token: 'tarifa_experience_hub', label: 'Descubrir Tarifa juntos' },
      { token: 'tarifa_old_town_history', label: 'Descubrir el casco antiguo de Tarifa' },
      { token: 'tarifa_winter_stays', label: 'Descubrir estancias de invierno en Tarifa' }
    ],
    nl: [
      { token: 'tarifa_beaches_authority', label: 'Kies een strand in Tarifa' },
      { token: 'tarifa_experience_hub', label: 'Ontdek Tarifa samen' },
      { token: 'tarifa_old_town_history', label: 'Ontdek de oude stad van Tarifa' },
      { token: 'tarifa_winter_stays', label: 'Ontdek winterverblijven in Tarifa' }
    ],
    sv: [
      { token: 'tarifa_beaches_authority', label: 'Välj en strand i Tarifa' },
      { token: 'tarifa_experience_hub', label: 'Upptäck Tarifa tillsammans' },
      { token: 'tarifa_old_town_history', label: 'Upptäck Tarifas gamla stad' },
      { token: 'tarifa_winter_stays', label: 'Upptäck vintervistelser i Tarifa' }
    ]
  };
  const intentLinks = destination === 'frigiliana'
    ? frigilianaIntentLinks[lang]
    : destination === 'nerja'
      ? nerjaIntentLinks[lang]
      : tarifaIntentLinks[lang];
  const relatedCopy = {
    eyebrow: common.relatedEyebrow,
    title: common.relatedTitle,
    items: relatedItems[destination][lang]
  };

  return {
    navLabel: navLabels[lang],
    hero: {
      eyebrow: common.eyebrow(place), title: common.h1(place), subtitle: common.h1Sub, lead: profile.lead,
      summaryEyebrow: lang === 'de' ? 'Kurz gesagt' : lang === 'es' ? 'En resumen' : lang === 'nl' ? 'Kort gezegd' : lang === 'sv' ? 'Kort sagt' : 'In short',
      summary: profile.summary, summaryItems: profile.summaryItems
    },
    factors: { eyebrow: lang === 'de' ? 'Lokale Klimafaktoren' : lang === 'es' ? 'Factores climáticos locales' : lang === 'nl' ? 'Lokale klimaatfactoren' : lang === 'sv' ? 'Lokala klimatfaktorer' : 'Local climate drivers', title: profile.factorsTitle, paragraphs: profile.factors, items: profile.factorItems.map((item, index) => ({ ...item, icon: factorIcons[destination][index] })) },
    table: { ...common.table, intro: destination === 'frigiliana' ? frigilianaTableIntros[lang] : destination === 'nerja' ? nerjaTableIntros[lang] : destination === 'tarifa' ? tarifaTableIntros[lang] : common.table.intro, sourceText: profile.sourceText },
    seasons: { eyebrow: common.seasonEyebrow, title: common.seasonTitle, intro: common.seasonIntro, planningLabel: common.seasonPlanningLabel, items: common.seasons.map((season, index) => ({ ...season, summary: profile.seasonNotes[index] })) },
    bestTime: {
      eyebrow: destination === 'frigiliana' ? frigilianaBestTime[lang].eyebrow : common.bestEyebrow,
      title: destination === 'frigiliana' ? frigilianaBestTime[lang].title : common.bestTitle,
      intro: destination === 'frigiliana' ? frigilianaBestTime[lang].intro : common.bestIntro,
      items: (destination === 'frigiliana' ? frigilianaBestTime[lang].titles : common.intentTitles).map((title, index) => {
        const link = intentLinks[index];
        return {
          title,
          text: profile.intentNotes[index],
          ...(link ? { link: { token: link.token, label: link.label } } : {}),
          ...(link && link.extra ? { extraLink: link.extra } : {})
        };
      })
    },
    practical: { eyebrow: common.practicalEyebrow, title: common.practicalTitle, paragraphs: [common.practicalIntro, ...profile.practical], link: { token: dailyLifeTokens[destination], label: dailyLifeLabels[lang] }, listTitle: common.packTitle, items: common.packItems },
    forecast: getDestinationLiveForecast(destination, lang, common),
    sources: { eyebrow: common.sourcesEyebrow, title: common.sourcesTitle, intro: common.sourcesIntro, checked: common.sourcesChecked, links },
    related: {
      eyebrow: relatedCopy.eyebrow,
      title: relatedCopy.title,
      links: relatedTokens[destination].map((token, index) => ({
        token,
        label: relatedCopy.items[index].label,
        text: relatedCopy.items[index].text
      }))
    },
    closing: { eyebrow: common.closingEyebrow, title: profile.closingTitle, body: profile.closingBody, primaryLabel: common.primaryLabel, secondaryLabel: common.secondaryLabel }
  };
}

const article = {
  datePublished: '2026-08-13',
  dateModified: '2026-08-27',
  authorName: 'Robert Sebastian Böhmer',
  authorType: 'Person' as const,
  authorRoute: 'about'
};

export function getWeatherSeo(destination: WeatherDestination): AmaraAuthoringSeo {
  const place = weatherDestinationNames[destination];
  return {
    version: `2026-08-28-${destination}-weather-v2.3`,
    pageType: 'A',
    entityKey: 'amara-brand',
    article,
    languages: Object.fromEntries((['en', 'de', 'es', 'nl', 'sv'] as AmaraLanguage[]).map((lang) => [lang, {
      title: shared[lang].seoTitle(place),
      description: profiles[destination].description[lang],
      robots: 'index, follow',
      canonical: 'auto'
    }])) as AmaraAuthoringSeo['languages']
  };
}

export const weatherMonthLabels: Record<AmaraLanguage, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  de: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  nl: ['Jan', 'Feb', 'Mrt', 'Apr', 'Mei', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dec'],
  sv: ['Jan', 'Feb', 'Mar', 'Apr', 'Maj', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dec']
};
