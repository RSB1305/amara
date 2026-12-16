import { defineRouteImages } from '../../lib/images/routeImageContract';

export const aboutReviewsImages = defineRouteImages({
  routeKey: 'about.reviews',
  images: [
    {
      role: 'hero',
      src: '/images/amara-farah/67-amara-frigiliana.jpg',
      alt: {
        en: 'The bedroom at AMARA Farah with exposed brick and framed photographs',
        de: 'Das Schlafzimmer von AMARA Farah mit freiliegenden Ziegeln und gerahmten Fotos',
        es: 'El dormitorio de AMARA Farah con ladrillo visto y fotografías enmarcadas',
        nl: 'De slaapkamer van AMARA Farah met zichtbare baksteen en ingelijste foto’s',
        sv: 'Sovrummet hos AMARA Farah med synligt tegel och inramade fotografier'
      },
      caption: {
        en: "The bedroom at AMARA Farah",
        de: "Das Schlafzimmer von AMARA Farah",
        es: "El dormitorio de AMARA Farah",
        nl: "De slaapkamer van AMARA Farah",
        sv: "Sovrummet på AMARA Farah"
      }
    }
  ]
});
