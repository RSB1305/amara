import { defineRouteImages } from '../../lib/images/routeImageContract';
import { aiGeneratedImageCaption } from './aiGeneratedImageCaption';

export const staysWeddingAnniversaryImages = defineRouteImages({
  routeKey: 'stays.wedding-anniversary',
  images: [
    {
      role: 'hero',
      src: '/images/couples/wedding-anniversary.webp',
      alt: {
        en: "A couple laughing over dinner on an Andalusian terrace",
        de: "Ein Paar lacht beim Abendessen auf einer andalusischen Terrasse",
        es: "Una pareja ríe durante la cena en una terraza andaluza",
        nl: "Een stel lacht tijdens het eten op een Andalusisch terras",
        sv: "Ett par skrattar vid middagen på en andalusisk terrass"
      },
      caption: {
        en: `Dinner on an Andalusian terrace · ${aiGeneratedImageCaption.en}`,
        de: `Abendessen auf einer andalusischen Terrasse · ${aiGeneratedImageCaption.de}`,
        es: `Una cena en una terraza andaluza · ${aiGeneratedImageCaption.es}`,
        nl: `Diner op een Andalusisch terras · ${aiGeneratedImageCaption.nl}`,
        sv: `Middag på en andalusisk terrass · ${aiGeneratedImageCaption.sv}`
      }
    },
    {
      role: 'og',
      src: '/images/amara-lounis/15-amara-frigiliana.jpg'
    },
    {
      role: 'split',
      id: 'choice',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-terraza-5.jpg',
      alt: {
        en: "Outdoor shower and handmade tiles on AMARA Zaid’s private terrace",
        de: "Außendusche und handgefertigte Fliesen auf der privaten Terrasse von AMARA Zaid",
        es: "Ducha exterior y azulejos artesanales en la terraza privada de AMARA Zaid",
        nl: "Buitendouche en handgemaakte tegels op het privéterras van AMARA Zaid",
        sv: "Utedusch och handgjort kakel på AMARA Zaids privata terrass"
      },
      caption: {
        en: "The outdoor shower on the terrace at AMARA Zaid",
        de: "Die Außendusche auf der Terrasse von AMARA Zaid",
        es: "La ducha exterior de la terraza de AMARA Zaid",
        nl: "De buitendouche op het terras van AMARA Zaid",
        sv: "Uteduschen på terrassen på AMARA Zaid"
      }
    }
  ]
});
