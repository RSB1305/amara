import { defineRouteImages } from '../../lib/images/routeImageContract';

export const tarifaWinterImages = defineRouteImages({
  routeKey: 'tarifa.winter',
  images: [
    {
      role: 'split',
      id: 'fire-and-wood',
      src: '/images/tarifa/family-surf-fireplace.jpg',
      alt: {
        en: 'A fire burning beside the sofa under the stairs in the Family & Surf living room',
        de: 'Im Wohnzimmer von Family & Surf brennt der Kamin neben dem Sofa unter der Treppe',
        es: 'Chimenea encendida junto al sofá, bajo la escalera del salón de Family & Surf',
        nl: 'De haard brandt naast de bank onder de trap in de woonkamer van Family & Surf',
        sv: 'En brasa i kaminen bredvid soffan under trappan i vardagsrummet på Family & Surf'
      }
    }
  ]
});
