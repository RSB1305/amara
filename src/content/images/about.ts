import { defineRouteImages } from '../../lib/images/routeImageContract';

export const aboutImages = defineRouteImages({
  routeKey: 'about',
  images: [
    {
      role: 'hero',
      src: '/images/amara-lounis/19-amara-frigiliana.jpg',
      alt: {
        en: 'A bench with ochre and striped cushions on the terrace at AMARA Lounis in Frigiliana',
        de: 'Sitzbank mit ockerfarbenen und gestreiften Kissen auf der Terrasse von AMARA Lounis in Frigiliana',
        es: 'Banco con cojines de color ocre y de rayas en la terraza de AMARA Lounis, en Frigiliana',
        nl: 'Bankje met okergele en gestreepte kussens op het terras van AMARA Lounis in Frigiliana',
        sv: 'Bänk med ockragula och randiga kuddar på terrassen vid AMARA Lounis i Frigiliana'
      },
      caption: {
        en: 'The terrace at AMARA Lounis in Frigiliana',
        de: 'Die Terrasse von AMARA Lounis in Frigiliana',
        es: 'La terraza de AMARA Lounis en Frigiliana',
        nl: 'Het terras van AMARA Lounis in Frigiliana',
        sv: 'Terrassen på AMARA Lounis i Frigiliana'
      }
    }
  ]
});
