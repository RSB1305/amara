import type { LocalizedText } from '../types/content';
import type { VacationRentalEntityKey } from './vacationRentalEntities';

type VacationRentalEditorial = {
  headline: LocalizedText;
  intro: LocalizedText;
  secondaryPhotoId: `photo-${number}`;
  detailsTitle: LocalizedText;
};

export const vacationRentalEditorial = {
  'amara-farah': {
    secondaryPhotoId: 'photo-08',
    headline: {
      en: 'A cosy base in the heart of the village',
      de: 'Klein und gemütlich, mitten im Dorf',
      es: 'Un pequeño refugio en pleno casco antiguo',
      nl: 'Een knus plekje midden in het dorp',
      sv: 'Ett ombonat krypin mitt i byn'
    },
    intro: {
      en: 'Wander through Frigiliana’s whitewashed lanes and stay out for dinner. At the end of the evening, your little suite is a short walk home.',
      de: 'Schlendert abends durch Frigilianas weiße Gassen und bleibt zum Essen im Dorf. Danach ist es nur ein kurzer Spaziergang zurück in eure kleine Suite.',
      es: 'Pasead al atardecer por las callejuelas blancas de Frigiliana y quedaos a cenar en el pueblo. Luego podéis volver dando un paseo a vuestra pequeña suite.',
      nl: 'Dwaal ’s avonds door de witte straatjes van Frigiliana en schuif aan in een dorpsrestaurant. Daarna wandelen jullie zo terug naar jullie knusse suite.',
      sv: 'Strosa längs Frigilianas vitkalkade gränder och stanna kvar i byn för middag. Sedan är det bara en kort promenad hem till er lilla svit.'
    },
    detailsTitle: {
      en: 'A few days in the old town',
      de: 'Ein paar Tage in der Altstadt',
      es: 'Unos días en el casco antiguo',
      nl: 'Een paar dagen in de oude dorpskern',
      sv: 'Några dagar i gamla stan'
    }
  },
  'amara-lounis': {
    secondaryPhotoId: 'photo-03',
    headline: {
      en: 'Time together within centuries-old walls',
      de: 'Zeit zu zweit zwischen alten Mauern',
      es: 'Tiempo para dos entre muros centenarios',
      nl: 'Samen genieten tussen eeuwenoude muren',
      sv: 'Tid för två bland hundraåriga murar'
    },
    intro: {
      en: 'Linger over breakfast outside. On days you feel like staying in, take a book out onto the terrace and spend the evening in this old village house.',
      de: 'Lasst euch für das Frühstück draußen Zeit. Wenn euch nach einem ruhigen Tag ist, bleibt mit einem Buch auf der Terrasse und macht es euch abends im alten Dorfhaus gemütlich.',
      es: 'Desayunad fuera sin prisas. Si os apetece un día tranquilo, podéis quedaros leyendo en la terraza y terminar la jornada en vuestro apartamento del casco antiguo.',
      nl: 'Ontbijt uitgebreid buiten. Als jullie zin hebben in een rustige dag, neem dan een boek mee naar het terras en breng de avond door in het oude dorpshuis.',
      sv: 'Ät långfrukost ute. När ni vill ta det lugnt kan ni läsa en bok på terrassen och tillbringa kvällen i det gamla byhuset.'
    },
    detailsTitle: {
      en: 'An old well and a terrace of your own',
      de: 'Ein alter Brunnen und eine Terrasse für euch',
      es: 'Un pozo antiguo y una terraza para vosotros',
      nl: 'Een oude waterput en een terras voor jullie twee',
      sv: 'En gammal brunn och en egen terrass'
    }
  },
  'amara-zaid': {
    secondaryPhotoId: 'photo-08',
    headline: {
      en: 'A hammock with a view of the Mediterranean',
      de: 'Eure Hängematte mit Blick zum Mittelmeer',
      es: 'Vuestra hamaca con vistas al Mediterráneo',
      nl: 'Jullie hangmat met uitzicht op de Middellandse Zee',
      sv: 'En hängmatta med utsikt mot Medelhavet'
    },
    intro: {
      en: 'Take your coffee out onto the terrace and let your book wait a little while you look out over the orchards towards the sea.',
      de: 'Nehmt euren Kaffee mit auf die Terrasse. Wenn der Blick über die Obstgärten bis zum Meer wandert, kann das nächste Kapitel im Buch noch ein bisschen warten.',
      es: 'Llevaos el café a la terraza. Con la vista puesta en los frutales y el mar, el siguiente capítulo del libro puede esperar un poco.',
      nl: 'Neem jullie koffie mee naar het terras. Met uitzicht over de boomgaarden tot aan zee kan het volgende hoofdstuk nog even wachten.',
      sv: 'Ta med kaffet ut på terrassen. Med blicken över odlingarna bort mot havet kan nästa kapitel i boken vänta en stund.'
    },
    detailsTitle: {
      en: 'Above the groves of the Frigiliana countryside',
      de: 'Über den Obstgärten von Frigiliana',
      es: 'Sobre los frutales del campo de Frigiliana',
      nl: 'Boven de boomgaarden van Frigiliana',
      sv: 'Ovanför odlingarna i Frigiliana'
    }
  },
  'amara-maha': {
    secondaryPhotoId: 'photo-02',
    headline: {
      en: 'Your living room under the open sky',
      de: 'Euer Wohnzimmer unter freiem Himmel',
      es: 'Vuestro salón al aire libre',
      nl: 'Jullie woonkamer onder de open hemel',
      sv: 'Ert vardagsrum under bar himmel'
    },
    intro: {
      en: 'Have your morning coffee on the rooftop, then cook dinner together outside as the day winds down. From up here, the view stretches across the hills to the sea.',
      de: 'Morgens Kaffee auf dem Dach, abends zu zweit draußen kochen. Ganz oben in Casa AMARA reicht der Blick über die Hügel bis zum Meer.',
      es: 'Por la mañana, un café en la azotea. Al caer la tarde, podéis preparar juntos la cena al aire libre. Desde lo alto de Casa AMARA, la vista se pierde entre las colinas y el mar.',
      nl: 'Drink ’s ochtends koffie op het dak en kook ’s avonds samen buiten. Vanaf de bovenste verdieping van Casa AMARA kijken jullie over de heuvels uit naar zee.',
      sv: 'Börja dagen med kaffe på takterrassen och laga sedan middag tillsammans utomhus. Från Casa AMARAs översta våning sträcker sig utsikten över kullarna mot havet.'
    },
    detailsTitle: {
      en: 'Long days on the rooftop terrace',
      de: 'Lange Tage auf der Dachterrasse',
      es: 'Días largos en la azotea',
      nl: 'Lange dagen op het dakterras',
      sv: 'Långa dagar på takterrassen'
    }
  },
  'amara-playa': {
    secondaryPhotoId: 'photo-07',
    headline: {
      en: 'Sleep in, then wander down to the sea',
      de: 'Ausschlafen, dann ans Meer',
      es: 'Despertad sin prisas y bajad al mar',
      nl: 'Uitslapen en dan naar zee',
      sv: 'Sov ut och gå sedan ner till havet'
    },
    intro: {
      en: 'Take your time over the first coffee of the day. Later, walk barefoot along Torrecilla beach and pick up an ice cream on the way home.',
      de: 'Nehmt euch Zeit für den ersten Kaffee. Später könnt ihr barfuß an der Torrecilla entlanglaufen und euch auf dem Rückweg ein Eis holen.',
      es: 'Tomad el primer café del día sin prisas. Más tarde podéis caminar descalzos por la playa de Torrecilla y parar a tomar un helado de vuelta a casa.',
      nl: 'Begin de dag rustig met een kop koffie. Later kunnen jullie op blote voeten over het strand van Torrecilla lopen en op de terugweg een ijsje halen.',
      sv: 'Drick dagens första kaffe i lugn och ro. Senare kan ni gå barfota längs stranden Torrecilla och köpa en glass på vägen hem.'
    },
    detailsTitle: {
      en: 'From Nerja’s old town to the beach on foot',
      de: 'Zu Fuß durch Nerja und bis ans Meer',
      es: 'De paseo por Nerja hasta el mar',
      nl: 'Te voet door Nerja en naar het strand',
      sv: 'Till fots genom Nerja och ner till havet'
    }
  },
  'amara-family-surf': {
    secondaryPhotoId: 'photo-04',
    headline: {
      en: 'Sunset from your Atlantic balcony',
      de: 'Sonnenuntergänge über dem Atlantik',
      es: 'Puestas de sol desde vuestro balcón al Atlántico',
      nl: 'Zonsondergang vanaf jullie balkon aan de Atlantische Oceaan',
      sv: 'Solnedgång på er balkong mot Atlanten'
    },
    intro: {
      en: 'Spend the day on the wide sands of Los Lances or in Tarifa’s old town. Come home to your own balcony and watch the light change over the Atlantic.',
      de: 'Verbringt den Tag am breiten Sandstrand von Los Lances oder in Tarifas Altstadt. Abends könnt ihr von eurem Balkon aus zuschauen, wie sich das Licht über dem Atlantik verändert.',
      es: 'Pasad el día en la amplia playa de Los Lances o en el casco antiguo de Tarifa. De vuelta en casa, podéis ver desde vuestro balcón cómo cambia la luz sobre el Atlántico.',
      nl: 'Breng de dag door op het brede strand van Los Lances of in de oude binnenstad van Tarifa. Kijk bij thuiskomst vanaf jullie balkon hoe het licht boven de oceaan verandert.',
      sv: 'Tillbringa dagen på den breda sandstranden Los Lances eller i Tarifas gamla stad. När ni kommer hem kan ni se ljuset skifta över Atlanten från er egen balkong.'
    },
    detailsTitle: {
      en: 'Beach days in Tarifa, a home on two floors',
      de: 'Strandtage in Tarifa und ein Zuhause auf zwei Etagen',
      es: 'Días de playa en Tarifa y un apartamento en dos plantas',
      nl: 'Stranddagen in Tarifa en een thuis op twee verdiepingen',
      sv: 'Stranddagar i Tarifa och ett hem i två plan'
    }
  }
} satisfies Record<VacationRentalEntityKey, VacationRentalEditorial>;

export const vacationRentalArrivalTitle: LocalizedText = {
  en: 'Good to know for your arrival',
  de: 'Gut zu wissen für eure Anreise',
  es: 'Lo que conviene saber antes de llegar',
  nl: 'Handig om te weten voor jullie aankomst',
  sv: 'Bra att veta inför ankomsten'
};
