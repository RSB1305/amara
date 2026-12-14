import type { LocalizedText, LocalizedTextList } from '../types/content';
import type { AmaraAuthoringSeo } from '../types/seo';

type HoneymoonStayLinkToken = 'romantic_hideaways' | 'playa' | 'tarifa';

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

export const honeymoonSeo: AmaraAuthoringSeo = {
  version: '2026-08-29-honeymoon-v1.1-A',
  pageType: 'D',
  entityKey: 'amara-brand',
  languages: {
    en: { title: 'Honeymoon in Andalusia | AMARA', description: 'Find a honeymoon hideaway in Frigiliana, Nerja or Tarifa, with private terraces, large beds, views and quiet depending on the AMARA stay.', robots: 'index, follow', canonical: 'auto' },
    de: { title: 'Flitterwochen in Andalusien | AMARA', description: 'Findet euer Hideaway für die Flitterwochen in Frigiliana, Nerja oder Tarifa – je nach AMARA-Unterkunft mit privater Terrasse, großem Bett, Aussicht und Ruhe.', robots: 'index, follow', canonical: 'auto' },
    es: { title: 'Luna de miel en Andalucía | AMARA', description: 'Encontrad vuestro refugio de luna de miel en Frigiliana, Nerja o Tarifa, con terraza privada, cama grande, vistas y tranquilidad según el alojamiento AMARA.', robots: 'index, follow', canonical: 'auto' },
    nl: { title: 'Huwelijksreis in Andalusië | AMARA', description: 'Vind jullie hideaway voor de huwelijksreis in Frigiliana, Nerja of Tarifa, afhankelijk van het AMARA-verblijf met privéterras, groot bed, uitzicht en rust.', robots: 'index, follow', canonical: 'auto' },
    sv: { title: 'Smekmånad i Andalusien | AMARA', description: 'Hitta ert hideaway för smekmånaden i Frigiliana, Nerja eller Tarifa, beroende på AMARA-boende med privat terrass, stor säng, utsikt och lugn.', robots: 'index, follow', canonical: 'auto' }
  }
};

export const honeymoonContent = {
  hero: {
    kicker: l('FRIGILIANA · NERJA · TARIFA', 'FRIGILIANA · NERJA · TARIFA', 'FRIGILIANA · NERJA · TARIFA', 'FRIGILIANA · NERJA · TARIFA', 'FRIGILIANA · NERJA · TARIFA'),
    title: l(
      'Honeymoon in Andalusia',
      'Flitterwochen in Andalusien',
      'Luna de miel en Andalucía',
      'Huwelijksreis in Andalusië',
      'Smekmånad i Andalusien'
    ),
    lead: l(
      'A special place for your first trip together as a married couple.',
      'Ein besonderer Ort für eure erste gemeinsame Reise als Ehepaar.',
      'Un lugar especial para vuestro primer viaje como pareja casada.',
      'Een bijzondere plek voor jullie eerste reis samen als getrouwd stel.',
      'En speciell plats för er första resa tillsammans som gifta.'
    ),
    paragraphs: lp(
      ['Spend a few days in Frigiliana’s whitewashed lanes, on a private terrace with a view towards the Mediterranean or close to the beach in Nerja. In Tarifa you can feel the Atlantic open out in front of you and watch the sun go down from your balcony.', 'Our six hideaways give you different ways to spend these first days together.'],
      ['Ein paar Tage in den weißen Gassen Frigilianas, auf einer privaten Terrasse mit Blick bis zum Mittelmeer oder ganz nah am Strand von Nerja. In Tarifa könnt ihr gemeinsam die Weite des Atlantiks erleben und den Tag mit einem Sonnenuntergang auf dem Balkon ausklingen lassen.', 'Unsere sechs Hideaways bieten euch unterschiedliche Möglichkeiten, diese besondere Zeit gemeinsam zu verbringen.'],
      ['Podéis pasar unos días entre las calles blancas de Frigiliana, en una terraza privada con vistas al Mediterráneo o muy cerca de la playa de Nerja. En Tarifa os espera la amplitud del Atlántico y un balcón desde el que ver ponerse el sol.', 'Nuestros seis refugios os ofrecen distintas formas de compartir estos primeros días.'],
      ['Breng een paar dagen door in de witte straatjes van Frigiliana, op een privéterras met uitzicht op de Middellandse Zee of vlak bij het strand van Nerja. In Tarifa beleven jullie samen de weidsheid van de Atlantische Oceaan en zien jullie vanaf het balkon de zon ondergaan.', 'Onze zes hideaways geven jullie elk een andere manier om deze eerste dagen samen door te brengen.'],
      ['Tillbringa några dagar i Frigilianas vitkalkade gränder, på en egen terrass med utsikt mot Medelhavet eller nära stranden i Nerja. I Tarifa kan ni uppleva Atlantens vidder tillsammans och se solen gå ner från balkongen.', 'Våra sex hideaways ger er olika sätt att tillbringa de här speciella dagarna tillsammans.']
    ),
    cta: l('See which stay fits', 'Schaut, welche Unterkunft passt', 'Ver qué alojamiento encaja', 'Bekijk welk verblijf past', 'Se vilket boende som passar'),
  },
  choice: {
    title: l(
      'Time for the good things together',
      'Zeit für die schönen Dinge zu zweit.',
      'Tiempo para disfrutar juntos de las pequeñas cosas',
      'Tijd voor de fijne dingen samen',
      'Tid för det fina tillsammans'
    ),
    paragraphs: lp(
      ['Sleep in together, have breakfast on the terrace, wander through Andalusia and stay outside a little longer in the evening. Pick the stay with the double shower, big bed, hammock or view you’ll most enjoy.'],
      ['Gemeinsam ausschlafen, auf der Terrasse frühstücken, durch Andalusien schlendern und abends noch ein bisschen länger draußen sitzen. Je nach Unterkunft erwarten euch bei uns eine Doppeldusche, ein großes Bett, eine Hängematte oder ein besonderer Ausblick.'],
      ['Dormid hasta tarde, desayunad en la terraza, pasead por Andalucía y quedaos un poco más fuera al caer la tarde. Según el alojamiento, os esperan una ducha doble, una cama grande, una hamaca o unas vistas especiales.'],
      ['Samen uitslapen, ontbijten op het terras, door Andalusië slenteren en ’s avonds nog wat langer buiten zitten. Afhankelijk van het verblijf wacht jullie een dubbele douche, een groot bed, een hangmat of een bijzonder uitzicht.'],
      ['Sov ut tillsammans, ät frukost på terrassen, strosa genom Andalusien och sitt ute lite längre på kvällen. Beroende på boende väntar en dubbeldusch, en stor säng, en hängmatta eller en särskild utsikt.']
    ),
  },
  stayOptions: {
    title: l('Three very different ways to stay', 'Drei ganz unterschiedliche Arten zu wohnen', 'Tres formas muy distintas de alojaros', 'Drie heel verschillende manieren om te verblijven', 'Tre helt olika sätt att bo'),
    intro: l('The details that count: terrace, shower, bed, view.', 'Die Details, die zählen: Terrasse, Dusche, Bett, Blick.', 'Los detalles que cuentan: terraza, ducha, cama, vistas.', 'De details die tellen: terras, douche, bed, uitzicht.', 'Detaljerna som räknas: terrass, dusch, säng, utsikt.'),
    items: [
      {
        id: 'frigiliana',
        eyebrow: l('OLD TOWN · PRIVATE TERRACES', 'ALTSTADT · PRIVATE TERRASSEN', 'CASCO ANTIGUO · TERRAZAS PRIVADAS', 'OUDE STAD · PRIVÉTERRASSEN', 'GAMLA STAN · PRIVATA TERRASSER'),
        title: l('Frigiliana: terraces, hammocks and double showers', 'Frigiliana: Terrassen, Hängematten und Doppelduschen', 'Frigiliana: terrazas, hamacas y duchas dobles', 'Frigiliana: terrassen, hangmatten en dubbele douches', 'Frigiliana: terrasser, hängmattor och dubbelduschar'),
        text: l(
          'Farah is a cosy old-town suite for a short stay. Lounis has historic walls and a double rain shower. Zaid has a 180 × 200 cm king-size bed, a double rain shower and a view to the Mediterranean. At Maha, cook outside on the 64 m² rooftop terrace with the widest view in the house. Lounis, Zaid and Maha each have a private terrace with a hammock, two loungers and an outdoor shower.',
          'Farah ist eine gemütliche Altstadt-Suite für kürzere Aufenthalte. Lounis hat historische Mauern und eine Doppeldusche. Bei Zaid erwarten euch ein 180 × 200 cm großes Kingsize-Bett, eine Doppeldusche und der Blick bis zum Mittelmeer. Bei Maha kocht ihr draußen auf der 64 m² großen Dachterrasse mit der weitesten Aussicht im Haus. Lounis, Zaid und Maha haben jeweils eine private Terrasse mit Hängematte, zwei Liegen und Außendusche.',
          'Farah es una suite acogedora en el casco antiguo para estancias cortas. Lounis conserva muros históricos y tiene una ducha doble de lluvia. Zaid tiene una cama king size de 180 × 200 cm, ducha doble de lluvia y vistas hasta el Mediterráneo. En Maha podéis cocinar fuera, en la azotea de 64 m² con las vistas más amplias de la casa. Lounis, Zaid y Maha tienen cada uno una terraza privada con hamaca, dos tumbonas y ducha exterior.',
          'Farah is een knusse suite in de oude dorpskern voor een kort verblijf. Lounis heeft historische muren en een dubbele regendouche. Bij Zaid vinden jullie een kingsize bed van 180 × 200 cm, een dubbele regendouche en uitzicht tot aan de Middellandse Zee. Bij Maha koken jullie buiten op het dakterras van 64 m² met het verste uitzicht van het huis. Lounis, Zaid en Maha hebben elk een privéterras met hangmat, twee ligbedden en buitendouche.',
          'Farah är en ombonad svit i gamla stan för en kortare vistelse. Lounis har historiska murar och en dubbel regndusch. I Zaid finns en kingsize-säng på 180 × 200 cm, dubbel regndusch och utsikt ända till Medelhavet. I Maha lagar ni mat ute på takterrassen på 64 m² med husets vidaste utsikt. Lounis, Zaid och Maha har varsin privat terrass med hängmatta, två solstolar och utedusch.'
        ),
        linkLabel: l('Compare the Frigiliana stays', 'Unterkünfte in Frigiliana vergleichen', 'Comparar los alojamientos de Frigiliana', 'Vergelijk de verblijven in Frigiliana', 'Jämför boendena i Frigiliana'),
        linkToken: 'romantic_hideaways' as HoneymoonStayLinkToken
      },
      {
        id: 'nerja',
        eyebrow: l('BEACH · QUIET', 'STRAND · RUHE', 'PLAYA · TRANQUILIDAD', 'STRAND · RUST', 'STRAND · LUGN'),
        title: l('Nerja: a large bed close to the sea', 'Nerja: großes Bett nah am Meer', 'Nerja: una cama grande cerca del mar', 'Nerja: een groot bed dicht bij zee', 'Nerja: en stor säng nära havet'),
        text: l('AMARA Playa has a 200 × 200 cm bed and a balcony with a side sea view. Torrecilla beach is around 200 metres away, the Balcón de Europa around 500 metres, and the apartment itself remains pleasantly quiet.', 'AMARA Playa hat ein 200 × 200 cm großes Bett und einen Balkon mit seitlichem Meerblick. Zum Strand Torrecilla sind es rund 200 Meter, zum Balcón de Europa etwa 500 Meter – und in der Wohnung wohnt ihr trotzdem angenehm ruhig.', 'AMARA Playa tiene una cama de 200 × 200 cm y balcón con vistas laterales al mar. La playa de Torrecilla está a unos 200 metros, el Balcón de Europa a unos 500, y el apartamento sigue siendo agradablemente tranquilo.', 'AMARA Playa heeft een bed van 200 × 200 cm en een balkon met zijdelings zeezicht. Het Torrecilla-strand ligt op ongeveer 200 meter, het Balcón de Europa op circa 500 meter, terwijl het appartement zelf aangenaam rustig blijft.', 'AMARA Playa har en säng på 200 × 200 cm och balkong med havsutsikt åt sidan. Torrecillastranden ligger cirka 200 meter bort, Balcón de Europa omkring 500 meter, samtidigt som lägenheten är behagligt lugn.'),
        linkLabel: l('See AMARA Playa', 'AMARA Playa ansehen', 'Ver AMARA Playa', 'Bekijk AMARA Playa', 'Se AMARA Playa'),
        linkToken: 'playa' as HoneymoonStayLinkToken
      },
      {
        id: 'tarifa',
        eyebrow: l('ATLANTIC · MORE ROOM', 'ATLANTIK · MEHR RAUM', 'ATLÁNTICO · MÁS ESPACIO', 'ATLANTISCHE OCEAAN · MEER RUIMTE', 'ATLANTEN · MER UTRYMME'),
        title: l('Tarifa: space and an Atlantic view', 'Tarifa: viel Raum und Atlantikblick', 'Tarifa: espacio y vistas al Atlántico', 'Tarifa: ruimte en uitzicht op de oceaan', 'Tarifa: utrymme och utsikt över Atlanten'),
        text: l(
          'At AMARA Family & Surf, watch the sun set over the Atlantic from your private balcony and settle by the fireplace in winter. There are 75 m² over two floors, two bathrooms, a shared pool and a reserved underground parking space.',
          'Bei AMARA Family & Surf erlebt ihr Sonnenuntergänge über dem Atlantik vom privaten Balkon. Im Winter könnt ihr es euch am Kamin gemütlich machen. Die 75 m² verteilen sich auf zwei Etagen mit zwei Bädern. Dazu kommen Gemeinschaftspool und ein reservierter Tiefgaragenplatz.',
          'En AMARA Family & Surf podéis ver la puesta de sol sobre el Atlántico desde vuestro balcón privado. En invierno os espera la chimenea. Los 75 m² se reparten en dos plantas con dos baños. También hay piscina comunitaria y plaza reservada en el garaje.',
          'Bij AMARA Family & Surf zien jullie de zon ondergaan boven de Atlantische Oceaan vanaf jullie privébalkon. In de winter kunnen jullie bij de haard zitten. De 75 m² liggen verdeeld over twee verdiepingen met twee badkamers. Er zijn ook een gedeeld zwembad en een gereserveerde ondergrondse parkeerplaats.',
          'I AMARA Family & Surf kan ni se solen gå ner över Atlanten från er egen balkong. På vintern kan ni sätta er vid brasan. De 75 m² är fördelade på två våningar med två badrum. Här finns också gemensam pool och en reserverad garageplats.'
        ),
        linkLabel: l('See Family & Surf', 'Family & Surf ansehen', 'Ver Family & Surf', 'Bekijk Family & Surf', 'Se Family & Surf'),
        linkToken: 'tarifa' as HoneymoonStayLinkToken
      }
    ],
    note: l('Each accommodation page has photos and details about the rooms.', 'Auf jeder Unterkunftsseite findet ihr Fotos und Angaben zu den Räumen.', 'En la página de cada alojamiento encontraréis fotos e información sobre las estancias.', 'Op elke accommodatiepagina vinden jullie foto’s en informatie over de ruimtes.', 'På varje boendesida finns bilder och information om rummen.'),
    collectionCta: l('Compare all Romantic Hideaways', 'Alle Romantic Hideaways vergleichen', 'Comparar todos los Romantic Hideaways', 'Vergelijk alle Romantic Hideaways', 'Jämför alla Romantic Hideaways')
  },
  closing: {
    title: l('Tell us what matters to the two of you', 'Sagt uns, was euch beiden wichtig ist', 'Contadnos qué es importante para vosotros', 'Vertel ons wat voor jullie telt', 'Berätta vad som betyder mest för er'),
    paragraphs: lp(['Send us your dates and your two or three must-haves. We know every stay and will help you narrow down the choice.'], ['Schickt uns eure Reisedaten und zwei oder drei Dinge, auf die ihr nicht verzichten möchtet. Wir kennen jede Unterkunft und helfen euch, die Auswahl einzugrenzen.'], ['Enviadnos las fechas y dos o tres cosas imprescindibles para vosotros. Conocemos cada alojamiento y os ayudaremos a reducir la selección.'], ['Stuur ons jullie data en twee of drie dingen die echt belangrijk zijn. We kennen elk verblijf en helpen jullie de keuze kleiner te maken.'], ['Skicka era datum och två eller tre saker ni inte vill vara utan. Vi känner varje boende och hjälper er att begränsa valet.']),
    cta: l('Check availability', 'Verfügbarkeit prüfen', 'Consultar disponibilidad', 'Beschikbaarheid bekijken', 'Se tillgänglighet')
  },
  footerHighlights: {
    honeymoon: l('Honeymoon in Andalusia', 'Flitterwochen in Andalusien', 'Luna de miel en Andalucía', 'Huwelijksreis in Andalusië', 'Smekmånad i Andalusien'),
    stays: l('Romantic Hideaways', 'Romantic Hideaways', 'Romantic Hideaways', 'Romantic Hideaways', 'Romantic Hideaways'),
    reviews: l('Guest reviews', 'Gästebewertungen', 'Reseñas', 'Gastbeoordelingen', 'Gästrecensioner'),
    direct: l('Book direct', 'Direkt buchen', 'Reserva directa', 'Direct boeken', 'Boka direkt')
  }
};
