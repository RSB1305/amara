import { defineRouteImages } from '../../lib/images/routeImageContract';

export const aboutDirectBookingImages = defineRouteImages({
  routeKey: 'about.direct-booking',
  images: [
    {
      role: 'hero',
      src: '/images/amara-entrada/casa-amara-frigiliana-entrada.jpg',
      focalPoint: '58% center',
      alt: {
        en: 'Blue-tiled steps and exposed brick in the Casa AMARA entrance hall',
        de: 'Blau geflieste Stufen und freiliegende Ziegel im Eingangsbereich der Casa AMARA',
        es: 'Escalones con azulejos azules y ladrillo visto en la entrada de Casa AMARA',
        nl: 'Een trap met blauwe tegels en zichtbare baksteen in de hal van Casa AMARA',
        sv: 'Blåkaklade trappsteg och synligt tegel i entrén till Casa AMARA'
      },
      caption: {
        en: "Blue tiles at the entrance to Casa AMARA",
        de: "Die blauen Fliesen am Eingang von Casa AMARA",
        es: "Los azulejos azules de la entrada de Casa AMARA",
        nl: "De blauwe tegels bij de ingang van Casa AMARA",
        sv: "Det blå kaklet vid entrén till Casa AMARA"
      }
    }
  ]
});
