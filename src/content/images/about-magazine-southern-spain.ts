import { defineRouteImages } from '../../lib/images/routeImageContract';
import { aiGeneratedImageCaption } from './aiGeneratedImageCaption';

export const granadaImage = {
  role: 'editorial',
  id: 'granada',
  src: '/images/magazine/granada-alhambra.webp',
  alt: {
    en: "The Alhambra above a wooded hillside in Granada",
    de: "Die Alhambra über einem bewaldeten Hang in Granada",
    es: "La Alhambra sobre la ladera arbolada de Granada",
    nl: "Het Alhambra boven een beboste helling in Granada",
    sv: "Alhambra ovanför en skogklädd sluttning i Granada"
  },
  caption: aiGeneratedImageCaption
} as const;

export const southernSpainImages = defineRouteImages({
  routeKey: 'about.magazine.southern-spain',
  images: [
    {
      role: 'og',
      src: '/images/amara-frigiliana-pueblo/JPG_Frigiliana_Pueblo/2000px_72dpi_sRGB/04-frigiliana-pueblo.jpg'
    },
    {
      role: 'hero',
      src: '/images/magazine/frigiliana-blaue-tuer.jpg',
      alt: {
        en: "A cobalt-blue door where two lanes part in Frigiliana",
        de: "Kobaltblaue Tür an einer Weggabelung in Frigiliana",
        es: "Puerta azul cobalto entre dos callejuelas de Frigiliana",
        nl: "Kobaltblauwe deur op een splitsing in Frigiliana",
        sv: "Koboltblå dörr där två gränder möts i Frigiliana"
      },
      credit: 'AMARA'
    },
    {
      role: 'editorial',
      id: 'malaga',
      src: '/images/magazine/malaga-alcazaba.webp',
      alt: {
        en: "The curved stone seats of Málaga’s Roman theater below the Alcazaba",
        de: "Steinerne Sitzreihen des römischen Theaters unterhalb der Alcazaba in Málaga",
        es: "Gradas del teatro romano a los pies de la Alcazaba de Málaga",
        nl: "Stenen zitplaatsen van het Romeinse theater onder de Alcazaba van Málaga",
        sv: "Romerska teaterns stenbänkar nedanför Alcazaba i Málaga"
      },
      caption: aiGeneratedImageCaption
    },
    {
      role: 'editorial',
      id: 'breakfast',
      src: '/images/magazine/fruehstueck.webp',
      alt: {
        en: "Two cafés con leche at a café in a village lane",
        de: "Zwei Milchkaffees in einer Dorfgasse",
        es: "Dos cafés con leche en una calle del pueblo",
        nl: "Twee kopjes koffie met melk in een dorpsstraatje",
        sv: "Två koppar kaffe med mjölk i en gränd"
      },
      caption: aiGeneratedImageCaption
    },
    {
      role: 'editorial',
      id: 'walk',
      src: '/images/magazine/paar-in-der-gasse.webp',
      alt: {
        en: "Two travelers walking down a whitewashed lane",
        de: "Ein Paar geht durch eine weiß getünchte Gasse",
        es: "Una pareja pasea entre casas encaladas",
        nl: "Een stel wandelt tussen witte huizen",
        sv: "Ett par på promenad bland vitkalkade hus"
      },
      caption: aiGeneratedImageCaption
    },
    {
      role: 'editorial',
      id: 'nerja',
      src: '/images/magazine/nerja-kueste.webp',
      alt: {
        en: "Nerja’s cliffs and beach with the mountains behind the coast",
        de: "Strand und Klippen in Nerja vor den Bergen",
        es: "Playa y acantilados de Nerja con la sierra al fondo",
        nl: "Strand en rotsen van Nerja met de bergen op de achtergrond",
        sv: "Strand och klippor i Nerja med bergen i bakgrunden"
      },
      credit: 'AMARA'
    },
    granadaImage,
    {
      role: 'editorial',
      id: 'cordoba',
      src: '/images/magazine/cordoba-mezquita.webp',
      alt: {
        en: "The Roman Bridge and the bell tower of the Mosque-Cathedral in Córdoba",
        de: "Römische Brücke und Glockenturm der Mezquita-Catedral in Córdoba",
        es: "Puente romano y campanario de la Mezquita-Catedral de Córdoba",
        nl: "Romeinse brug en klokkentoren van de Mezquita in Córdoba",
        sv: "Romerska bron och klocktornet vid moskékatedralen i Córdoba"
      },
      caption: aiGeneratedImageCaption
    },
    {
      role: 'editorial',
      id: 'seville',
      src: '/images/magazine/sevilla-giralda.webp',
      alt: {
        en: "The Giralda seen past an orange tree in Seville",
        de: "Blick an einem Orangenbaum vorbei zur Giralda in Sevilla",
        es: "La Giralda de Sevilla tras un naranjo",
        nl: "De Giralda in Sevilla achter een sinaasappelboom",
        sv: "Giralda bakom ett apelsinträd i Sevilla"
      },
      caption: aiGeneratedImageCaption
    },
    {
      role: 'editorial',
      id: 'maha',
      src: '/images/amara-maha/29-amara-frigiliana.jpg',
      alt: {
        en: "Seating under the shade sails on Maha’s terrace at Casa AMARA",
        de: "Sitzplatz unter Sonnensegeln auf der Terrasse von Maha in der Casa AMARA",
        es: "Asientos bajo los toldos de la terraza de Maha en Casa AMARA",
        nl: "Zithoek onder de schaduwdoeken op het terras van Maha in Casa AMARA",
        sv: "Sittplats under solseglen på Mahas terrass i Casa AMARA"
      },
      credit: 'AMARA'
    }
  ]
});
