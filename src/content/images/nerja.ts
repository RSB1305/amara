import { defineRouteImages } from '../../lib/images/routeImageContract';

export const nerjaImages = defineRouteImages({
  routeKey: 'nerja',
  images: [
    {
      role: "hero",
      src: "/images/nerja/ortszentrum-fussgaengerzone-2026.webp",
      alt: {
        en: "Pedestrian street with trees and café terraces in central Nerja",
        de: "Fußgängerzone mit Bäumen und Caféterrassen im Zentrum von Nerja",
        es: "Calle peatonal con árboles y terrazas en el centro de Nerja",
        nl: "Voetgangersstraat met bomen en terrassen in het centrum van Nerja",
        sv: "Gågata med träd och uteserveringar i centrala Nerja"
      },
      takenAt: "2026-10-14",
      width: 1800,
      caption: {
        en: "Pavement cafés in central Nerja",
        de: "Straßencafés im Zentrum von Nerja",
        es: "Terrazas en el centro de Nerja",
        nl: "Terrasjes in het centrum van Nerja",
        sv: "Uteserveringar i centrala Nerja"
      }
    },
    { role: 'og', src: '/images/amara-frigiliana-pueblo/nerja-coast-aerial.jpeg' },
    {
      role: 'split',
      id: 'stay',
      src: '/images/amara-playa/apartment/chaparril-13.webp',
      alt: {
        en: "Bright living room at AMARA Playa in Nerja",
        de: "Helles Wohnzimmer von AMARA Playa in Nerja",
        es: "Salón luminoso de AMARA Playa en Nerja",
        nl: "Lichte woonkamer van AMARA Playa in Nerja",
        sv: "Ljust vardagsrum på AMARA Playa i Nerja"
      },
      caption: {
        en: "The living room at AMARA Playa",
        de: "Das Wohnzimmer von AMARA Playa",
        es: "El salón de AMARA Playa",
        nl: "De woonkamer van AMARA Playa",
        sv: "Vardagsrummet på AMARA Playa"
      }
    },
    {
      role: 'gallery',
      id: 'street',
      src: '/images/nerja/nerja-street-plane-trees.jpg',
      focalPoint: '50% 50%',
      alt: {
        en: "A street in Nerja's centre with plane trees and white houses with balconies",
        de: "Eine Straße in Nerjas Zentrum mit Platanen und weißen Häusern mit Balkonen",
        es: "Una calle del centro de Nerja con plátanos y casas blancas con balcones",
        nl: "Een straat in het centrum van Nerja met platanen en witte huizen met balkons",
        sv: "En gata i Nerjas centrum med platanträd och vita hus med balkonger"
      },
      caption: {
        en: "Under the plane trees in Nerja",
        de: "Unter Platanen in Nerja",
        es: "Bajo los plátanos de sombra en Nerja",
        nl: "Onder de platanen in Nerja",
        sv: "Under platanerna i Nerja"
      }
    },
    {
      role: 'gallery',
      id: 'lane',
      src: '/images/nerja/nerja-alley-flower-pots.jpg',
      focalPoint: '50% 50%',
      alt: {
        en: "A narrow lane with flower pots on a white wall and a pebble-mosaic floor",
        de: "Eine schmale Gasse mit Blumentöpfen an einer weißen Wand und Kieselmosaik-Boden",
        es: "Una callejuela con macetas en una pared blanca y suelo de mosaico de cantos",
        nl: "Een smal steegje met bloempotten aan een witte muur en een vloer van kiezelmozaïek",
        sv: "En smal gränd med blomkrukor på en vit vägg och golv av stenmosaik"
      },
      caption: {
        en: "Pebble mosaics and flowerpots in the old town",
        de: "Kieselmosaik und Blumentöpfe in der Altstadt",
        es: "Empedrado y macetas en el casco antiguo",
        nl: "Kiezelmozaïek en bloempotten in de oude stad",
        sv: "Stenmosaik och blomkrukor i gamla stan"
      }
    },
    {
      role: 'gallery',
      id: 'shopping-street',
      src: '/images/nerja/nerja-shopping-street.jpg',
      focalPoint: '50% 55%',
      alt: {
        en: "A shopping street in Nerja's centre with small shops and people strolling",
        de: "Eine Einkaufsstraße in Nerjas Zentrum mit kleinen Läden und Bummelnden",
        es: "Una calle comercial del centro de Nerja con pequeñas tiendas y gente paseando",
        nl: "Een winkelstraat in het centrum van Nerja met kleine winkels en flanerende mensen",
        sv: "En shoppinggata i Nerjas centrum med små butiker och flanerande människor"
      },
      caption: {
        en: "Small shops in the heart of Nerja",
        de: "Kleine Läden im Zentrum von Nerja",
        es: "Pequeñas tiendas en el centro de Nerja",
        nl: "Winkeltjes in het hart van Nerja",
        sv: "Små butiker i centrala Nerja"
      }
    }
  ]
});
