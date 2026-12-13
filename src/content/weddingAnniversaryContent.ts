import type { LocalizedText, LocalizedTextList } from '../types/content';
import type { AmaraAuthoringSeo } from '../types/seo';
import { honeymoonContent } from './honeymoonContent';

const l = (en: string, de: string, es: string, nl: string, sv: string): LocalizedText => ({
  en,
  de,
  es,
  nl,
  sv
});

const lp = (
  en: string[],
  de: string[],
  es: string[],
  nl: string[],
  sv: string[]
): LocalizedTextList => ({ en, de, es, nl, sv });

export const weddingAnniversarySeo: AmaraAuthoringSeo = {
  version: '2026-08-29-wedding-anniversary-v1.1-A',
  pageType: 'D',
  entityKey: 'amara-brand',
  languages: {
    en: { title: 'Wedding Anniversary in Andalusia | AMARA', description: 'Celebrate your wedding anniversary in Frigiliana, Nerja or Tarifa, with private terraces, large beds, views and quiet depending on the AMARA stay.', robots: 'index, follow', canonical: 'auto' },
    de: { title: 'Hochzeitstag in Andalusien | AMARA', description: 'Feiert euren Hochzeitstag in Frigiliana, Nerja oder Tarifa – je nach AMARA-Unterkunft mit privater Terrasse, großem Bett, Aussicht und Ruhe.', robots: 'index, follow', canonical: 'auto' },
    es: { title: 'Aniversario de boda en Andalucía | AMARA', description: 'Celebrad vuestro aniversario de boda en Frigiliana, Nerja o Tarifa, con terraza privada, cama grande, vistas y tranquilidad según el alojamiento AMARA.', robots: 'index, follow', canonical: 'auto' },
    nl: { title: 'Huwelijksverjaardag in Andalusië | AMARA', description: 'Vier jullie huwelijksverjaardag in Frigiliana, Nerja of Tarifa, afhankelijk van het AMARA-verblijf met privéterras, groot bed, uitzicht en rust.', robots: 'index, follow', canonical: 'auto' },
    sv: { title: 'Bröllopsdag i Andalusien | AMARA', description: 'Fira er bröllopsdag i Frigiliana, Nerja eller Tarifa, beroende på AMARA-boende med privat terrass, stor säng, utsikt och lugn.', robots: 'index, follow', canonical: 'auto' }
  }
};

export const weddingAnniversaryContent = {
  hero: {
    kicker: l('FRIGILIANA · NERJA · TARIFA', 'FRIGILIANA · NERJA · TARIFA', 'FRIGILIANA · NERJA · TARIFA', 'FRIGILIANA · NERJA · TARIFA', 'FRIGILIANA · NERJA · TARIFA'),
    title: l(
      'Wedding anniversary in Andalusia',
      'Hochzeitstag in Andalusien',
      'Aniversario de boda en Andalucía',
      'Huwelijksverjaardag in Andalusië',
      'Bröllopsdag i Andalusien'
    ),
    lead: l(
      'A few special days just for you.',
      'Ein paar besondere Tage nur für euch.',
      'Unos días especiales solo para vosotros.',
      'Een paar bijzondere dagen alleen voor jullie.',
      'Några speciella dagar bara för er.'
    ),
    paragraphs: lp(
      ['Sleep in, linger over breakfast, walk through the old town or watch the sun set over the Atlantic. A place you both love and a few days with time for each other may be just what you want for your anniversary.', 'We have six individual stays for that kind of break in Frigiliana, Nerja and Tarifa.'],
      ['Gemeinsam ausschlafen, ausgiebig frühstücken, durch die Altstadt spazieren oder den Sonnenuntergang über dem Atlantik genießen. Vielleicht ist ein schöner Ort mit viel Zeit füreinander genau das, was ihr euch zu eurem Hochzeitstag wünscht.', 'Bei AMARA findet ihr sechs individuelle Unterkünfte für eine solche Auszeit in Frigiliana, Nerja und Tarifa.'],
      ['Dormid sin prisas, alargad el desayuno, pasead por el casco antiguo o ved ponerse el sol sobre el Atlántico. Quizá, para vuestro aniversario, os apetezca pasar unos días en un lugar que os guste, con tiempo para los dos.', 'En AMARA tenemos seis alojamientos distintos para esa escapada en Frigiliana, Nerja y Tarifa.'],
      ['Samen uitslapen, uitgebreid ontbijten, door de oude stad wandelen of de zon zien ondergaan boven de Atlantische Oceaan. Misschien is een fijne plek met veel tijd voor elkaar wel precies wat jullie je wensen voor jullie huwelijksverjaardag.', 'Bij AMARA vinden jullie zes verschillende verblijven voor zo’n vakantie in Frigiliana, Nerja en Tarifa.'],
      ['Sov ut tillsammans, ät långfrukost, strosa i gamla stan eller se solen gå ner över Atlanten. Kanske är en plats ni båda tycker om och några dagar med tid för varandra precis vad ni önskar er på bröllopsdagen.', 'Hos AMARA finns sex individuella boenden för en sådan paus i Frigiliana, Nerja och Tarifa.']
    ),
    cta: l('See which stay fits', 'Schaut, welche Unterkunft passt', 'Ver qué alojamiento encaja', 'Bekijk welk verblijf past', 'Se vilket boende som passar'),
  },
  choice: {
    title: l(
      'An anniversary at your own pace',
      'Euer Hochzeitstag in eurem Tempo',
      'Vuestro aniversario a vuestro ritmo',
      'Jullie huwelijksverjaardag in jullie eigen tempo',
      'Er bröllopsdag i er egen takt'
    ),
    paragraphs: lp(
      ['Book a table for two or see which tapas bar looks inviting when you’re out in the evening. A walk through the white lanes or along the water makes a good afternoon together, even outside the summer months.', 'When the days are cooler, find somewhere cosy to come back to. The stay options below show you where to find a terrace for the two of you, a big bed or a place by the fire.'],
      ['Reserviert einen Tisch für zwei oder schaut abends, welche Tapas-Bar euch gefällt. Ein Spaziergang durch die weißen Gassen oder am Wasser ist auch außerhalb der Hauptsaison ein schöner gemeinsamer Nachmittag.', 'An kühleren Tagen ist es schön, in eine gemütliche Unterkunft zurückzukommen. In der Auswahl seht ihr, wo euch eine private Terrasse, ein großes Bett oder ein Platz am Feuer erwartet.'],
      ['Reservad una mesa para dos o elegid el bar de tapas que más os apetezca al salir por la noche. Pasear entre las calles blancas o junto al agua es una buena forma de pasar la tarde juntos también fuera del verano.', 'Cuando refresca, da gusto volver a un alojamiento acogedor. En la selección podéis ver dónde os esperan una terraza privada, una cama grande o un rincón junto al fuego.'],
      ['Reserveer een tafel voor twee of kijk ’s avonds welke tapasbar jullie aanspreekt. Wandelen door de witte straatjes of langs het water is ook buiten de zomer een fijne manier om samen de middag door te brengen.', 'Als het wat frisser is, komen jullie graag terug in een knus verblijf. In de keuze hieronder zien jullie waar een privéterras, een groot bed of een plek bij het vuur op jullie wacht.'],
      ['Boka ett bord för två eller se vilken tapasbar som lockar när ni går ut på kvällen. En promenad genom de vita gränderna eller längs vattnet är en fin eftermiddag tillsammans även utanför sommaren.', 'När det är svalare är det skönt att komma hem till ett ombonat boende. I urvalet nedan ser ni var det finns en egen terrass, en stor säng eller en plats vid brasan.']
    ),
  },
  stayOptions: honeymoonContent.stayOptions,
  closing: {
    title: l('Tell us how you would like to spend the days', 'Erzählt uns, wie ihr die Tage verbringen möchtet', 'Contadnos cómo queréis pasar esos días', 'Vertel ons hoe jullie de dagen willen doorbrengen', 'Berätta hur ni vill tillbringa dagarna'),
    paragraphs: lp(
      ['Send us your dates and your two or three must-haves. We know every stay and will help you narrow down the choice.'],
      ['Schickt uns eure Reisedaten und zwei oder drei Dinge, auf die ihr nicht verzichten möchtet. Wir kennen jede Unterkunft und helfen euch, die Auswahl einzugrenzen.'],
      ['Enviadnos las fechas y dos o tres cosas imprescindibles para vosotros. Conocemos cada alojamiento y os ayudaremos a reducir la selección.'],
      ['Stuur ons jullie data en twee of drie dingen die echt belangrijk zijn. We kennen elk verblijf en helpen jullie de keuze kleiner te maken.'],
      ['Skicka era datum och två eller tre saker ni inte vill vara utan. Vi känner varje boende och hjälper er att begränsa valet.']
    ),
    cta: l('Check availability', 'Verfügbarkeit prüfen', 'Consultar disponibilidad', 'Beschikbaarheid bekijken', 'Se tillgänglighet')
  },
  footerHighlights: {
    weddingAnniversary: l('Wedding anniversary in Andalusia', 'Hochzeitstag in Andalusien', 'Aniversario de boda en Andalucía', 'Huwelijksverjaardag in Andalusië', 'Bröllopsdag i Andalusien'),
    stays: l('Romantic Hideaways', 'Romantic Hideaways', 'Romantic Hideaways', 'Romantic Hideaways', 'Romantic Hideaways'),
    reviews: l('Guest reviews', 'Gästebewertungen', 'Reseñas', 'Gastbeoordelingen', 'Gästrecensioner'),
    direct: l('Book direct', 'Direkt buchen', 'Reserva directa', 'Direct boeken', 'Boka direkt')
  }
};
