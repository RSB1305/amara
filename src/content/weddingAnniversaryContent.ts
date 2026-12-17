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
      ['Uitslapen, uitgebreid ontbijten, samen door de oude stad wandelen of de zon zien ondergaan boven de Atlantische Oceaan.', 'Bij AMARA vinden jullie zes verschillende verblijven voor zo’n vakantie in Frigiliana, Nerja en Tarifa.'],
      ['Sov ut tillsammans, ät långfrukost, strosa i gamla stan eller se solen gå ner över Atlanten. Kanske är en plats ni båda tycker om och några dagar med tid för varandra precis vad ni önskar er på bröllopsdagen.', 'Hos AMARA finns sex individuella boenden för en sådan paus i Frigiliana, Nerja och Tarifa.']
    ),
    cta: l('Explore places to stay for your anniversary', 'Unterkünfte für euren Hochzeitstag entdecken', 'Ver alojamientos para vuestro aniversario', 'Ontdek onze verblijven voor jullie trouwdag', 'Hitta boende för er bröllopsdag'),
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
      ['Book a table for two or see which tapas bar looks inviting when you’re out in the evening. A walk through the white lanes or along the water makes a good afternoon together, even outside the summer months.', 'When the days are cooler, find somewhere cosy to come back to. The stay options below show you where to find a terrace for the two of you, a big bed or a sea view.'],
      ['Reserviert einen Tisch für zwei oder schaut abends, welche Tapas-Bar euch gefällt. Auch außerhalb der Hauptsaison könnt ihr nachmittags durch die weißen Gassen oder am Wasser entlang spazieren.', 'An kühleren Tagen ist es schön, in eine gemütliche Unterkunft zurückzukommen. In der Auswahl seht ihr, wo euch eine private Terrasse, ein großes Bett oder Meerblick erwartet.'],
      ['Reservad una mesa para dos o elegid el bar de tapas que más os apetezca al salir por la noche. Pasear entre las calles blancas o junto al agua es una buena forma de pasar la tarde juntos también fuera del verano.', 'Cuando refresca, da gusto volver a un alojamiento acogedor. En la selección podéis ver dónde os esperan una terraza privada, una cama grande o vistas al mar.'],
      ['Reserveer een tafel voor twee of kijk ’s avonds welke tapasbar jullie aanspreekt. Wandelen door de witte straatjes of langs het water is ook buiten de zomer een fijne manier om samen de middag door te brengen.', 'Als het wat frisser is, komen jullie graag terug in een knus verblijf. In de keuze hieronder zien jullie waar een privéterras, een groot bed of uitzicht op zee op jullie wacht.'],
      ['Boka ett bord för två eller se vilken tapasbar som lockar när ni går ut på kvällen. Även när sommaren är över är det fint att ta en eftermiddagspromenad genom de vita gränderna eller längs vattnet.', 'När det är svalare är det skönt att komma hem till ett ombonat boende. I urvalet nedan ser ni var det finns en egen terrass, en stor säng eller havsutsikt.']
    ),
  },
  frigilianaStays: [
    {
      token: 'lounis' as const,
      text: l(
        'Start your anniversary with a long breakfast on your own terrace. Inside, the old walls frame a quiet retreat with a double rain shower.',
        'Beginnt euren Hochzeitstag mit einem langen Frühstück auf eurer Terrasse. Hinter den historischen Mauern wartet eine Regendusche für zwei.',
        'Empezad vuestro aniversario con un desayuno sin prisas en la terraza. Dentro, entre los muros históricos de la casa, tenéis una ducha de lluvia para dos.',
        'Begin jullie trouwdag met een uitgebreid ontbijt op het terras. Achter de oude muren van het huis is er een dubbele regendouche voor jullie samen.',
        'Börja bröllopsdagen med en lång frukost på terrassen. Innanför husets gamla murar finns en regndusch för två.'
      )
    },
    {
      token: 'maha' as const,
      text: l(
        'Cook your anniversary dinner together in the outdoor kitchen. The 64 m² roof terrace has the widest view in the house.',
        'In der Außenküche auf der 64 m² großen Dachterrasse könnt ihr gemeinsam euer Festessen zubereiten. Von hier aus seht ihr am weitesten.',
        'Celebrad vuestro aniversario preparando juntos la cena al aire libre. Desde la azotea de 64 m² se disfruta de las vistas más amplias de la casa.',
        'Bereid samen een feestelijk diner in de buitenkeuken. Vanaf het dakterras van 64 m² kijken jullie verder dan vanaf elk ander terras van het huis.',
        'Laga en festmiddag tillsammans i uteköket. Från takterrassen på 64 m² har ni husets vidaste utsikt.'
      )
    },
    {
      token: 'zaid' as const,
      text: l(
        'Take your morning coffee out to the hammock and gaze out towards the Mediterranean. Inside there’s a 180 × 200 cm bed and a double rain shower.',
        'Trinkt euren Morgenkaffee in der Hängematte mit Blick bis zum Mittelmeer. Drinnen habt ihr ein 180 × 200 cm großes Bett und eine Regendusche für zwei.',
        'Tomad el primer café de la mañana en la hamaca con vistas al Mediterráneo. Dentro tenéis una cama de 180 × 200 cm y una ducha de lluvia para dos.',
        'Geniet samen van jullie eerste kop koffie in de hangmat met uitzicht op de Middellandse Zee. Binnen hebben jullie een bed van 180 × 200 cm en een dubbele regendouche.',
        'Ta med morgonkaffet ut till hängmattan och blicka ut mot Medelhavet. Inne finns en säng på 180 × 200 cm och en regndusch för två.'
      )
    },
    {
      token: 'farah' as const,
      text: l(
        'For a short anniversary getaway, stay in this cosy little suite in the old town. After dinner in the village, stroll home through the lanes.',
        'Die kleine Altstadt-Suite passt gut zu einem Kurzurlaub zu zweit. Nach dem Abendessen im Dorf schlendert ihr durch die Gassen nach Hause.',
        'Para una escapada en pareja, esta pequeña suite en el casco antiguo queda a un paseo de los restaurantes del pueblo.',
        'Een paar dagen samen weg? Na een etentje in het dorp wandelen jullie zo terug naar deze knusse suite in de oude dorpskern.',
        'Fira med en middag i byn och promenera hem genom gränderna till er lilla svit i gamla stan. Ett mysigt val för en kort vistelse.'
      )
    }
  ],
  stayOptions: honeymoonContent.stayOptions,
  closing: honeymoonContent.closing,
  footerHighlights: {
    weddingAnniversary: l('Wedding anniversary in Andalusia', 'Hochzeitstag in Andalusien', 'Aniversario de boda en Andalucía', 'Huwelijksverjaardag in Andalusië', 'Bröllopsdag i Andalusien'),
    stays: l('Romantic Hideaways', 'Romantic Hideaways', 'Romantic Hideaways', 'Romantic Hideaways', 'Romantic Hideaways'),
    reviews: l('Guest reviews', 'Gästebewertungen', 'Reseñas', 'Gastbeoordelingen', 'Gästrecensioner'),
    direct: l('Book direct', 'Direkt buchen', 'Reserva directa', 'Direct boeken', 'Boka direkt')
  }
};
