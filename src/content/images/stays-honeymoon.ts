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
      caption: {
        en: `Coffee on the terrace at AMARA Lounis · ${aiGeneratedImageCaption.en}`,
        de: `Kaffee auf der Terrasse von AMARA Lounis · ${aiGeneratedImageCaption.de}`,
        es: `Café en la terraza de AMARA Lounis · ${aiGeneratedImageCaption.es}`,
        nl: `Koffie op het terras van AMARA Lounis · ${aiGeneratedImageCaption.nl}`,
        sv: `Kaffe på terrassen på AMARA Lounis · ${aiGeneratedImageCaption.sv}`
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
