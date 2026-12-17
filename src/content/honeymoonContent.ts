import type { LocalizedText, LocalizedTextList } from '../types/content';
import type { AmaraAuthoringSeo } from '../types/seo';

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
    cta: l('Explore places to stay for your honeymoon', 'Unterkünfte für eure Flitterwochen entdecken', 'Ver alojamientos para vuestra luna de miel', 'Ontdek onze verblijven voor jullie huwelijksreis', 'Hitta boende för er smekmånad'),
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
  frigilianaStays: [
    {
      token: 'zaid' as const,
      text: l(
        'Sleep in together in the 180 × 200 cm bed. Share a rain shower, then take breakfast out onto the terrace overlooking the Mediterranean.',
        'Schlaft im 180 × 200 cm großen Bett aus. Danach geht’s zu zweit unter die Regendusche und zum Frühstück auf die Terrasse mit Blick bis zum Mittelmeer.',
        'Dormid sin despertador en la cama de 180 × 200 cm. Después de una ducha de lluvia para dos, desayunad en la terraza con vistas al Mediterráneo.',
        'Slaap uit in het bed van 180 × 200 cm en stap samen onder de dubbele regendouche. Vanaf de ontbijttafel op het terras kijken jullie uit over de Middellandse Zee.',
        'Ta sovmorgon i den 180 × 200 cm stora sängen. Duscha tillsammans i dubbelduschen och ät sedan frukost på terrassen med utsikt mot Medelhavet.'
      )
    },
    {
      token: 'maha' as const,
      text: l(
        'You have the whole 64 m² roof terrace to yourselves. Cook in the outdoor kitchen and linger over dinner with the widest view in the house.',
        'Die 64 m² große Dachterrasse habt ihr ganz für euch. Kocht zusammen in der Außenküche. Von hier oben reicht der Blick weiter als von jeder anderen Terrasse des Hauses.',
        'La azotea de 64 m² es solo para vosotros. Preparad la cena en la cocina exterior y alargad la sobremesa con las más amplias vistas de la casa.',
        'Het dakterras van 64 m² is helemaal van jullie. Kook samen in de buitenkeuken en geniet tijdens het natafelen van het weidse uitzicht.',
        'Ni har hela takterrassen på 64 m² för er själva. Laga middag i uteköket och sitt kvar länge vid bordet. Härifrån har ni husets vidaste utsikt.'
      )
    },
    {
      token: 'lounis' as const,
      text: l(
        'Behind the historic walls there’s room to settle in for a longer stay, with a double rain shower and a terrace for slow mornings.',
        'Hinter den historischen Mauern habt ihr auch für längere Flitterwochen viel Platz. Zur Wohnung gehören eine Regendusche für zwei und eine Terrasse für ein spätes Frühstück.',
        'Entre los muros históricos de la casa tenéis espacio de sobra para quedaros una buena temporada. Hay una ducha de lluvia para dos y una terraza para desayunar sin prisas.',
        'Achter de oude muren hebben jullie ook voor een langere huwelijksreis alle ruimte. Begin de dag samen onder de dubbele regendouche en ontbijt op jullie gemak op het terras.',
        'Innanför husets gamla murar finns gott om plats även för en längre smekmånad. Här har ni en dubbeldusch och en terrass för långa frukostar.'
      )
    },
    {
      token: 'farah' as const,
      text: l(
        'Spending just a few nights in the village? This cosy suite is tucked away in the old town, a short walk back from dinner.',
        'Für ein paar Tage im Dorf ist die kleine Suite mitten in der Altstadt ideal. Nach dem Abendessen schlendert ihr durch die Gassen zurück.',
        'Si vais a pasar unos días en el pueblo, esta acogedora suite en pleno casco antiguo os queda a un paseo de los restaurantes.',
        'Een paar dagen in het dorp? Na het eten lopen jullie door de smalle straatjes terug naar deze knusse suite in de oude dorpskern.',
        'För några nätter i byn passar den lilla, ombonade sviten i gamla stan fint. Efter middagen promenerar ni hem genom gränderna.'
      )
    }
  ],
  stayOptions: {
    title: l('Six places to stay in three towns', 'Sechs Unterkünfte an drei Orten', 'Seis alojamientos en tres localidades', 'Zes vakantieverblijven in drie plaatsen', 'Sex boenden på tre orter'),
    frigilianaEyebrow: l('OLD TOWN', 'ALTSTADT', 'CASCO ANTIGUO', 'OUDE DORPSKERN', 'GAMLA STAN'),
    frigilianaTitle: l('Time for two in Frigiliana', 'Zeit zu zweit in Frigiliana', 'Frigiliana en pareja', 'Samen in Frigiliana', 'På tu man hand i Frigiliana'),
    terraceNote: l(
      'Lounis, Maha and Zaid each have a private terrace with a hammock, two sun loungers and an outdoor shower.',
      'Lounis, Maha und Zaid haben jeweils eine eigene Terrasse mit Hängematte, zwei Liegen und Außendusche.',
      'Lounis, Maha y Zaid tienen cada uno una terraza privada con hamaca, dos tumbonas y ducha exterior.',
      'Lounis, Maha en Zaid hebben elk een eigen terras met een hangmat, twee ligbedden en een buitendouche.',
      'Lounis, Maha och Zaid har varsin privat terrass med hängmatta, två solstolar och utedusch.'
    ),
    items: [
      {
        id: 'nerja',
        eyebrow: l('BEACH · QUIET', 'STRAND · RUHE', 'PLAYA · TRANQUILIDAD', 'STRAND · RUST', 'STRAND · LUGN'),
        title: l('Nerja: a large bed close to the sea', 'Nerja: großes Bett nah am Meer', 'Nerja: una cama grande cerca del mar', 'Nerja: een groot bed dicht bij zee', 'Nerja: en stor säng nära havet'),
        text: l('AMARA Playa has a 200 × 200 cm bed and a balcony with a side sea view. Torrecilla beach is around 200 metres away, the Balcón de Europa around 500 metres, and the apartment itself remains pleasantly quiet.', 'AMARA Playa hat ein 200 × 200 cm großes Bett und einen Balkon mit seitlichem Meerblick. Zum Strand Torrecilla sind es rund 200 Meter, zum Balcón de Europa etwa 500 Meter. Die Wohnung selbst liegt ruhig zum Innenhof.', 'AMARA Playa tiene una cama de 200 × 200 cm y balcón con vistas laterales al mar. La playa de Torrecilla está a unos 200 metros, el Balcón de Europa a unos 500, y el apartamento sigue siendo agradablemente tranquilo.', 'AMARA Playa heeft een bed van 200 × 200 cm en een balkon met zijdelings zeezicht. Het Torrecilla-strand ligt op ongeveer 200 meter, het Balcón de Europa op circa 500 meter, terwijl het appartement zelf aangenaam rustig blijft.', 'AMARA Playa har en säng på 200 × 200 cm och balkong med havsutsikt åt sidan. Torrecillastranden ligger cirka 200 meter bort, Balcón de Europa omkring 500 meter, samtidigt som lägenheten är behagligt lugn.'),
        linkLabel: l('See AMARA Playa', 'AMARA Playa ansehen', 'Ver AMARA Playa', 'Bekijk AMARA Playa', 'Se AMARA Playa'),
        linkToken: 'playa' as const
      },
      {
        id: 'tarifa',
        eyebrow: l('ATLANTIC · MORE ROOM', 'ATLANTIK · MEHR RAUM', 'ATLÁNTICO · MÁS ESPACIO', 'ATLANTISCHE OCEAAN · MEER RUIMTE', 'ATLANTEN · MER UTRYMME'),
        title: l('Tarifa: space and an Atlantic view', 'Tarifa: viel Raum und Atlantikblick', 'Tarifa: espacio y vistas al Atlántico', 'Tarifa: ruimte en uitzicht op de oceaan', 'Tarifa: utrymme och utsikt över Atlanten'),
        text: l(
          'At AMARA Family & Surf, watch the sun set over the Atlantic from your private balcony. There are 75 m² over two floors, two bathrooms, a seasonal shared pool and a reserved underground parking space.',
          'Bei AMARA Family & Surf erlebt ihr Sonnenuntergänge über dem Atlantik vom privaten Balkon. Die Wohnung hat 75 m² auf zwei Etagen, zwei Bäder und einen reservierten Tiefgaragenplatz. In der Saison könnt ihr den Gemeinschaftspool nutzen.',
          'En AMARA Family & Surf podéis ver la puesta de sol sobre el Atlántico desde vuestro balcón privado. Los 75 m² se reparten en dos plantas con dos baños. También hay piscina comunitaria de temporada y plaza reservada en el garaje.',
          'Bij AMARA Family & Surf zien jullie de zon ondergaan boven de Atlantische Oceaan vanaf jullie privébalkon. De 75 m² zijn verdeeld over twee verdiepingen met twee badkamers. Jullie hebben een gereserveerde plek in de parkeergarage. In het zwemseizoen kunnen jullie gebruikmaken van het gemeenschappelijke zwembad.',
          'I AMARA Family & Surf kan ni se solen gå ner över Atlanten från er egen balkong. De 75 m² är fördelade på två våningar med två badrum. Ni har en reserverad garageplats och under badsäsongen kan ni använda den gemensamma poolen.'
        ),
        linkLabel: l('See Family & Surf', 'Family & Surf ansehen', 'Ver Family & Surf', 'Bekijk Family & Surf', 'Se Family & Surf'),
        linkToken: 'tarifa' as const
      }
    ],
    collectionCta: l('Compare all Romantic Hideaways', 'Alle Romantic Hideaways vergleichen', 'Comparar todos los Romantic Hideaways', 'Vergelijk alle Romantic Hideaways', 'Jämför alla Romantic Hideaways')
  },
  closing: {
    title: l('Still deciding where to stay?', 'Ihr seid euch noch nicht sicher?', '¿Aún no sabéis cuál elegir?', 'Twijfelen jullie nog?', 'Har ni svårt att välja?'),
    paragraphs: lp(
      ['Tell us when you’d like to come and what matters most to you both. We know all six of our places well and would love to help you choose.'],
      ['Schreibt uns, wann ihr kommen möchtet und was euch für eure gemeinsame Zeit besonders wichtig ist. Wir kennen jede unserer sechs Unterkünfte und helfen euch gerne bei der Auswahl.'],
      ['Contadnos cuándo os gustaría venir y qué os apetece hacer juntos. Conocemos bien nuestros seis alojamientos y estaremos encantados de ayudaros a elegir.'],
      ['Vertel ons wanneer jullie willen komen en hoe jullie het liefst samen vakantie vieren. We kennen alle zes onze vakantiehuizen goed en helpen jullie graag kiezen.'],
      ['Berätta när ni vill komma och vad ni helst vill göra tillsammans. Vi känner alla våra sex boenden väl och hjälper er gärna att välja.']
    ),
    whatsapp: l('Message Robert on WhatsApp', 'Robert per WhatsApp schreiben', 'Escribir a Robert por WhatsApp', 'Stuur Robert een WhatsApp-bericht', 'Skriv till Robert på WhatsApp'),
    cta: l('Check availability', 'Verfügbarkeit prüfen', 'Consultar disponibilidad', 'Beschikbaarheid bekijken', 'Se tillgänglighet')
  },
  footerHighlights: {
    honeymoon: l('Honeymoon in Andalusia', 'Flitterwochen in Andalusien', 'Luna de miel en Andalucía', 'Huwelijksreis in Andalusië', 'Smekmånad i Andalusien'),
    stays: l('Romantic Hideaways', 'Romantic Hideaways', 'Romantic Hideaways', 'Romantic Hideaways', 'Romantic Hideaways'),
    reviews: l('Guest reviews', 'Gästebewertungen', 'Reseñas', 'Gastbeoordelingen', 'Gästrecensioner'),
    direct: l('Book direct', 'Direkt buchen', 'Reserva directa', 'Direct boeken', 'Boka direkt')
  }
};
