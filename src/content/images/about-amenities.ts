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
      },
      caption: {
        en: "The kitchen and dining area at AMARA Playa",
        de: "Küche und Essplatz in AMARA Playa",
        es: "La cocina y el comedor de AMARA Playa",
        nl: "De keuken en eethoek van AMARA Playa",
        sv: "Köket och matplatsen på AMARA Playa"
      }
    },
    {
      role: 'editorial',
      id: 'beds',
      src: '/images/amara-playa/apartment/chaparril-02.webp',
      alt: {
        en: "AMARA Playa: double bed beside a window with views towards the sea",
        de: "AMARA Playa: Doppelbett am Fenster mit Blick in Richtung Meer",
        es: "AMARA Playa: cama doble junto a una ventana con vistas hacia el mar",
        nl: "AMARA Playa: tweepersoonsbed bij het raam met uitzicht richting zee",
        sv: "AMARA Playa: dubbelsäng vid ett fönster med utsikt mot havet"
      }
    },
    {
      role: 'editorial',
      id: 'bathrooms',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-bano-2.jpg',
      alt: {
        en: "AMARA Zaid: bathroom with a spacious glass shower",
        de: "AMARA Zaid: Badezimmer mit großzügiger Glasdusche",
        es: "AMARA Zaid: baño con amplia ducha acristalada",
        nl: "AMARA Zaid: badkamer met ruime glazen douche",
        sv: "AMARA Zaid: badrum med rymlig glasdusch"
      }
    },
    {
      role: 'editorial',
      id: 'terraces',
      src: '/images/amara-maha/30-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: outdoor dining table on the private terrace",
        de: "AMARA Maha: Esstisch im Freien auf der privaten Terrasse",
        es: "AMARA Maha: mesa de comedor al aire libre en la terraza privada",
        nl: "AMARA Maha: eettafel buiten op het privéterras",
        sv: "AMARA Maha: matbord utomhus på den privata terrassen"
      }
    },
    {
      role: 'editorial',
      id: 'warm-evenings',
      src: '/images/amara-maha/44-amara-frigiliana.jpg',
      alt: {
        en: 'AMARA Maha: pellet stove beside the cushioned seating nook',
        de: 'AMARA Maha: Pelletofen neben der Sitzecke mit Kissen',
        es: 'AMARA Maha: estufa de pellets junto al banco con cojines',
        nl: 'AMARA Maha: pelletkachel naast de zithoek met kussens',
        sv: 'AMARA Maha: pelletskamin intill sitthörnan med kuddar'
      }
    }
  ]
});
