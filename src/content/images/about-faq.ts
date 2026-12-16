import { defineRouteImages } from '../../lib/images/routeImageContract';

export const aboutFaqImages = defineRouteImages({
  routeKey: 'about.faq',
  images: [
    {
      role: 'hero',
      src: '/images/amara-tarifa/amara-tarifa-apartment24.webp',
      focalPoint: '62% center',
      alt: {
        en: 'Open wooden storage in the entrance area at AMARA Family & Surf in Tarifa',
        de: 'Offene Holzregale im Eingangsbereich von AMARA Family & Surf in Tarifa',
        es: 'Estanterías abiertas de madera en la entrada de AMARA Family & Surf, en Tarifa',
        nl: 'Open houten rekken in de entree van AMARA Family & Surf in Tarifa',
        sv: 'Öppna trähyllor i entrén till AMARA Family & Surf i Tarifa'
      },
      caption: {
        en: "The entrance to AMARA Family & Surf in Tarifa",
        de: "Der Eingang von AMARA Family & Surf in Tarifa",
        es: "La entrada de AMARA Family & Surf en Tarifa",
        nl: "De ingang van AMARA Family & Surf in Tarifa",
        sv: "Entrén till AMARA Family & Surf i Tarifa"
      }
    }
  ]
});
