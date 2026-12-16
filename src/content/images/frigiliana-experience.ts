import { defineRouteImages } from '../../lib/images/routeImageContract';

export const frigilianaExperienceImages = defineRouteImages({
  routeKey: 'frigiliana.experience',
  images: [
    {
      role: 'hero',
      src: '/images/hero-frigiliana.jpg',
      width: 1080,
      alt: {
        en: "A whitewashed street in Frigiliana opening towards the surrounding hills",
        de: "Weiße Gasse in Frigiliana mit Blick auf die umliegenden Berge",
        es: "Calle blanca de Frigiliana abierta hacia las montañas cercanas",
        nl: "Witte straat in Frigiliana met uitzicht richting de bergen",
        sv: "Vitkalkad gata i Frigiliana med utsikt mot bergen"
      },
      caption: {
        en: "A glimpse of the mountains from the old town",
        de: "Blick aus der Altstadt auf die Berge",
        es: "Vistas a la sierra desde el casco antiguo",
        nl: "Zicht op de bergen vanuit de oude dorpskern",
        sv: "Utsikt mot bergen från gamla stan"
      }
    }
  ]
});
