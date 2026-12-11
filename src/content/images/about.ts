import { defineRouteImages } from '../../lib/images/routeImageContract';

export const aboutImages = defineRouteImages({
  routeKey: 'about',
  images: [
    {
      role: 'hero',
      src: '/images/amara-lounis/11-amara-frigiliana.jpg',
      alt: {
        en: 'Two chairs and a small table in the courtyard of AMARA Lounis in Frigiliana',
        de: 'Zwei Stühle und ein kleiner Tisch im Innenhof von AMARA Lounis in Frigiliana',
        es: 'Dos sillas y una mesa pequeña en el patio de AMARA Lounis, en Frigiliana',
        nl: 'Twee stoelen en een tafeltje op de binnenplaats van AMARA Lounis in Frigiliana',
        sv: 'Två stolar och ett litet bord på innergården hos AMARA Lounis i Frigiliana'
      }
    }
  ]
});
