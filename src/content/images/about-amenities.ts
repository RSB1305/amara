import { defineRouteImages } from '../../lib/images/routeImageContract';

export const aboutAmenitiesImages = defineRouteImages({
  routeKey: 'about.amenities',
  images: [
    {
      role: 'hero',
      src: '/images/amara-playa/apartment/chaparril-15.webp',
      alt: {
        en: 'The open kitchen and set dining table at AMARA Playa in Nerja',
        de: 'Die offene Küche und der gedeckte Esstisch bei AMARA Playa in Nerja',
        es: 'La cocina abierta y la mesa puesta en AMARA Playa, en Nerja',
        nl: 'De open keuken en gedekte eettafel van AMARA Playa in Nerja',
        sv: 'Det öppna köket och det dukade matbordet hos AMARA Playa i Nerja'
      }
    }
  ]
});
