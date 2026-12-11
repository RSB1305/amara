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
      caption: aiGeneratedImageCaption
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
      }
    }
  ]
});
