import { granadaImage } from './about-magazine-southern-spain';
import { defineRouteImages } from '../../lib/images/routeImageContract';

export const magazineImages = defineRouteImages({
  routeKey: 'about.magazine',
  images: [
    {
      role: 'og',
      src: '/images/amara-frigiliana-pueblo/JPG_Frigiliana_Pueblo/2000px_72dpi_sRGB/04-frigiliana-pueblo.jpg'
    },
    {
      role: 'hero',
      src: '/images/amara-frigiliana-pueblo/JPG_Frigiliana_Pueblo/2000px_72dpi_sRGB/08-frigiliana-pueblo.jpg',
      alt: {
        en: "Late light on the white walls and terracotta pots in Frigiliana",
        de: "Abendlicht auf weißen Mauern und Tontöpfen in Frigiliana",
        es: "Luz de la tarde sobre paredes blancas y macetas en Frigiliana",
        nl: "Avondlicht op de witte muren en terracotta potten van Frigiliana",
        sv: "Kvällsljus på vita murar och lerkrukor i Frigiliana"
      },
      credit: 'AMARA'
    },
    granadaImage
  ]
});
