import { defineRouteImages } from '../../lib/images/routeImageContract';
import { aiGeneratedImageCaption } from './aiGeneratedImageCaption';

export const staysHoneymoonImages = defineRouteImages({
  routeKey: 'stays.honeymoon',
  images: [
    {
      role: 'hero',
      src: '/images/couples/honeymoon-lounis.webp',
      focalPoint: '10% 50%',
      alt: {
        en: "A couple with coffee on the terrace steps at AMARA Lounis in Frigiliana",
        de: "Ein Paar sitzt mit Kaffee auf der Terrassentreppe bei AMARA Lounis in Frigiliana",
        es: "Una pareja toma café en los escalones de la terraza de AMARA Lounis en Frigiliana",
        nl: "Een stel drinkt koffie op de terrastrap van AMARA Lounis in Frigiliana",
        sv: "Ett par dricker kaffe på terrassens trappa vid AMARA Lounis i Frigiliana"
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
