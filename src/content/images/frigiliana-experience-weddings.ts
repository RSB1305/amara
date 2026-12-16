import { defineRouteImages } from '../../lib/images/routeImageContract';
import { aiGeneratedImageCaption } from './aiGeneratedImageCaption';

export const frigilianaExperienceWeddingsImages = defineRouteImages({
  routeKey: 'frigiliana.experience.weddings',
  images: [
    {
      role: 'hero',
      src: '/images/couples/frigiliana-wedding.webp',
      alt: {
        en: "Newlyweds walking past pebble-mosaic steps in Frigiliana’s old town",
        de: "Ein Brautpaar geht an einer Treppe mit Kieselmosaiken in Frigilianas Altstadt vorbei",
        es: "Una pareja de recién casados pasa junto a una escalera con mosaicos de guijarros en el casco antiguo de Frigiliana",
        nl: "Een bruidspaar loopt langs een trap met kiezelmozaïeken in het oude centrum van Frigiliana",
        sv: "Ett brudpar går förbi en trappa med stenmosaik i Frigilianas gamla stad"
      },
      caption: {
        en: `A wedding in Frigiliana’s old town · ${aiGeneratedImageCaption.en}`,
        de: `Hochzeit in Frigilianas Altstadt · ${aiGeneratedImageCaption.de}`,
        es: `Una boda en el casco antiguo de Frigiliana · ${aiGeneratedImageCaption.es}`,
        nl: `Een bruiloft in de oude kern van Frigiliana · ${aiGeneratedImageCaption.nl}`,
        sv: `Bröllop i Frigilianas gamla kvarter · ${aiGeneratedImageCaption.sv}`
      }
    },
    {
      role: 'split',
      id: 'village',
      src: '/images/hero-frigiliana.jpg',
      alt: {
        en: "White houses in the historic centre of Frigiliana",
        de: "Weiße Häuser im historischen Zentrum von Frigiliana",
        es: "Casas blancas del centro histórico de Frigiliana",
        nl: "Witte huizen in het historische centrum van Frigiliana",
        sv: "Vita hus i Frigilianas historiska centrum"
      },
      caption: {
        en: "White houses in Frigiliana’s old town",
        de: "Die weißen Häuser in Frigilianas Altstadt",
        es: "Las casas blancas del casco antiguo de Frigiliana",
        nl: "De witte huizen in de oude kern van Frigiliana",
        sv: "De vita husen i Frigilianas gamla kvarter"
      }
    },
    {
      role: 'split',
      id: 'house',
      src: '/images/amara-entrada/casa-amara-frigiliana-fuerra.jpg',
      alt: {
        en: "Casa AMARA on Calle Chorruelo in Frigiliana old town",
        de: "Casa AMARA in der Calle Chorruelo in Frigilianas Altstadt",
        es: "Casa AMARA en la calle Chorruelo del casco antiguo de Frigiliana",
        nl: "Casa AMARA aan Calle Chorruelo in de oude kern van Frigiliana",
        sv: "Casa AMARA på Calle Chorruelo i Frigilianas gamla by"
      },
      caption: {
        en: "Casa AMARA on Calle Chorruelo",
        de: "Casa AMARA in der Calle Chorruelo",
        es: "Casa AMARA en la calle Chorruelo",
        nl: "Casa AMARA aan de Calle Chorruelo",
        sv: "Casa AMARA på Calle Chorruelo"
      }
    },
    {
      role: 'gallery',
      id: 'church-nave',
      src: '/images/frigiliana/san-antonio-kirchenschiff-2026.webp',
      sizes: '(max-width: 639px) calc(100vw - 3rem), (max-width: 767px) calc((100vw - 5rem) / 2), (max-width: 991px) calc((100vw - 8rem) / 2), 432px',
      alt: {
        en: 'View along the central aisle towards the altar beneath the timber ceiling of San Antonio de Padua in Frigiliana',
        de: 'Blick durch den Mittelgang zum Altar unter der Holzdecke von San Antonio de Padua in Frigiliana',
        es: 'Vista del pasillo central hacia el altar bajo la techumbre de madera de San Antonio de Padua en Frigiliana',
        nl: 'Zicht door het middenpad naar het altaar onder het houten plafond van San Antonio de Padua in Frigiliana',
        sv: 'Utsikt längs mittgången mot altaret under trätaket i San Antonio de Padua i Frigiliana'
      },
      takenAt: '2026-10-14',
      caption: {
        en: "The central aisle beneath the timber ceiling",
        de: "Der Mittelgang unter der Holzdecke",
        es: "El pasillo central bajo la techumbre de madera",
        nl: "Het middenpad onder het houten plafond",
        sv: "Mittgången under trätaket"
      }
    },
    {
      role: 'gallery',
      id: 'church-altar',
      src: '/images/frigiliana/san-antonio-innenraum-2026.webp',
      sizes: '(max-width: 639px) calc(100vw - 3rem), (max-width: 767px) calc((100vw - 5rem) / 2), (max-width: 991px) calc((100vw - 8rem) / 2), 432px',
      alt: {
        en: 'Altar and front rows of pews in San Antonio de Padua in Frigiliana',
        de: 'Altar und vordere Kirchenbänke von San Antonio de Padua in Frigiliana',
        es: 'Altar y primeras filas de bancos de San Antonio de Padua en Frigiliana',
        nl: 'Altaar en voorste kerkbanken van San Antonio de Padua in Frigiliana',
        sv: 'Altaret och de främre kyrkbänkarna i San Antonio de Padua i Frigiliana'
      },
      takenAt: '2026-10-14',
      caption: {
        en: "Nave and altar of San Antonio de Padua in Frigiliana",
        de: "Kirchenschiff und Altar von San Antonio de Padua in Frigiliana",
        es: "Nave y altar de San Antonio de Padua en Frigiliana",
        nl: "Schip en altaar van San Antonio de Padua in Frigiliana",
        sv: "Kyrkorum och altare i San Antonio de Padua i Frigiliana"
      }
    },
    {
      role: 'split',
      id: 'prepare',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-bano.jpg',
      alt: {
        en: "Private bathroom and mirror in an AMARA apartment in Frigiliana",
        de: "Privates Badezimmer mit Spiegel in einem AMARA-Apartment in Frigiliana",
        es: "Baño privado con espejo en un apartamento AMARA de Frigiliana",
        nl: "Privébadkamer met spiegel in een AMARA-appartement in Frigiliana",
        sv: "Privat badrum med spegel i en AMARA-lägenhet i Frigiliana"
      },
      caption: {
        en: "A bathroom at Casa AMARA in Frigiliana",
        de: "Ein Bad in Casa AMARA, Frigiliana",
        es: "Un baño de Casa AMARA en Frigiliana",
        nl: "Een badkamer in Casa AMARA in Frigiliana",
        sv: "Ett badrum i Casa AMARA i Frigiliana"
      }
    }
  ]
});
