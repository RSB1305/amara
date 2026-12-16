import { defineRouteImages } from '../../lib/images/routeImageContract';

export const amaraExperienceImages = defineRouteImages({
  routeKey: 'amara-experience',
  images: [
    {
      role: 'hero',
      src: '/images/amara-maha/91-amara-frigiliana.jpg',
      alt: {
        en: 'The rooftop terrace at AMARA Maha looking out towards the hills around Frigiliana',
        de: 'Die Dachterrasse von AMARA Maha mit Blick auf die Hügel bei Frigiliana',
        es: 'La azotea de AMARA Maha con vistas a las colinas de Frigiliana',
        nl: 'Het dakterras van AMARA Maha met uitzicht op de heuvels rond Frigiliana',
        sv: 'Takterrassen hos AMARA Maha med utsikt mot kullarna runt Frigiliana'
      },
      caption: {
        en: "The view from the roof terrace at AMARA Maha",
        de: "Blick von der Dachterrasse von AMARA Maha",
        es: "Vistas desde la azotea de AMARA Maha",
        nl: "Uitzicht vanaf het dakterras van AMARA Maha",
        sv: "Utsikten från takterrassen på AMARA Maha"
      }
    }
  ]
});
