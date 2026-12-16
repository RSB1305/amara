import { defineRouteImages } from '../../lib/images/routeImageContract';

/**
 * AMARA Playa: the card photograph that identifies the stay everywhere, then the gallery in listing order.
 * The first eight gallery entries are the visible listing set and the VacationRental JSON-LD image set;
 * they must include at least one bedroom, one bathroom and one common-area photograph.
 */
export const laAmaraPlayaImages = defineRouteImages({
  routeKey: 'la-amara-playa',
  images: [
    {
      role: 'card',
      src: '/images/amara-playa/apartment/chaparril-13.webp',
      alt: {
        en: "AMARA Playa Nerja beach apartment with sea view",
        de: "AMARA Playa Strandapartment in Nerja mit Meerblick",
        es: "Apartamento AMARA Playa en Nerja con vistas al mar",
        nl: "AMARA Playa strandappartement in Nerja met zeezicht",
        sv: "AMARA Playa strandlägenhet i Nerja med havsutsikt"
      }
    },
    {
      role: 'gallery',
      id: 'photo-01',
      src: '/images/amara-playa/apartment/chaparril-13.webp',
      alt: {
        en: "AMARA Playa – Living room opening onto the balcony",
        de: "AMARA Playa – Wohnzimmer mit Zugang zum Balkon",
        es: "AMARA Playa – Salón con salida al balcón",
        nl: "AMARA Playa – Woonkamer met toegang tot het balkon",
        sv: "AMARA Playa – Vardagsrum med utgång till balkongen"
      },
      caption: {
        en: "Living room opening onto the balcony",
        de: "Wohnzimmer mit Zugang zum Balkon",
        es: "Salón con salida al balcón",
        nl: "Woonkamer met toegang tot het balkon",
        sv: "Vardagsrum med utgång till balkongen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-02',
      src: '/images/amara-playa/apartment/chaparril-01.webp',
      alt: {
        en: "AMARA Playa: open kitchen with breakfast bar",
        de: "AMARA Playa: offene Küche mit Frühstückstheke",
        es: "AMARA Playa: cocina abierta con barra de desayuno",
        nl: "AMARA Playa: open keuken met ontbijtbar",
        sv: "AMARA Playa: öppet kök med frukostbar"
      },
      caption: {
        en: "Open kitchen with breakfast bar",
        de: "Offene Küche mit Frühstückstheke",
        es: "Cocina abierta con barra de desayuno",
        nl: "Open keuken met ontbijtbar",
        sv: "Öppet kök med frukostbar"
      }
    },
    {
      role: 'gallery',
      id: 'photo-03',
      src: '/images/amara-playa/apartment/chaparril-02.webp',
      alt: {
        en: "AMARA Playa: double bed beside a window with views towards the sea",
        de: "AMARA Playa: Doppelbett am Fenster mit Blick in Richtung Meer",
        es: "AMARA Playa: cama doble junto a una ventana con vistas hacia el mar",
        nl: "AMARA Playa: tweepersoonsbed bij het raam met uitzicht richting zee",
        sv: "AMARA Playa: dubbelsäng vid ett fönster med utsikt mot havet"
      },
      caption: {
        en: "Double bed beside a window with views towards the sea",
        de: "Doppelbett am Fenster mit Blick in Richtung Meer",
        es: "Cama doble junto a una ventana con vistas hacia el mar",
        nl: "Tweepersoonsbed bij het raam met uitzicht richting zee",
        sv: "Dubbelsäng vid ett fönster med utsikt mot havet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-04',
      src: '/images/amara-playa/apartment/chaparril-03.webp',
      alt: {
        en: "AMARA Playa: bright double bedroom",
        de: "AMARA Playa: helles Doppelzimmer",
        es: "AMARA Playa: dormitorio doble luminoso",
        nl: "AMARA Playa: lichte tweepersoonsslaapkamer",
        sv: "AMARA Playa: ljust dubbelrum"
      },
      caption: {
        en: "Bright double bedroom",
        de: "Helles Doppelzimmer",
        es: "Dormitorio doble luminoso",
        nl: "Lichte tweepersoonsslaapkamer",
        sv: "Ljust dubbelrum"
      }
    },
    {
      role: 'gallery',
      id: 'photo-05',
      src: '/images/amara-playa/apartment/chaparril-04.webp',
      alt: {
        en: "AMARA Playa: double bedroom with built-in storage",
        de: "AMARA Playa: Doppelzimmer mit Einbauschränken",
        es: "AMARA Playa: dormitorio doble con armarios empotrados",
        nl: "AMARA Playa: tweepersoonsslaapkamer met ingebouwde kastruimte",
        sv: "AMARA Playa: dubbelrum med inbyggd förvaring"
      },
      caption: {
        en: "Double bedroom with built-in storage",
        de: "Doppelzimmer mit Einbauschränken",
        es: "Dormitorio doble con armarios empotrados",
        nl: "Tweepersoonsslaapkamer met ingebouwde kastruimte",
        sv: "Dubbelrum med inbyggd förvaring"
      }
    },
    {
      role: 'gallery',
      id: 'photo-06',
      src: '/images/amara-playa/apartment/chaparril-05.webp',
      alt: {
        en: "AMARA Playa: bathroom with a walk-in shower",
        de: "AMARA Playa: Badezimmer mit bodengleicher Dusche",
        es: "AMARA Playa: baño con ducha a ras de suelo",
        nl: "AMARA Playa: badkamer met inloopdouche",
        sv: "AMARA Playa: badrum med dusch utan tröskel"
      },
      caption: {
        en: "Bathroom with a walk-in shower",
        de: "Badezimmer mit bodengleicher Dusche",
        es: "Baño con ducha a ras de suelo",
        nl: "Badkamer met inloopdouche",
        sv: "Badrum med dusch utan tröskel"
      }
    },
    {
      role: 'gallery',
      id: 'photo-07',
      src: '/images/amara-playa/apartment/chaparril-06.webp',
      alt: {
        en: "AMARA Playa: balcony with a side view of the sea",
        de: "AMARA Playa: Balkon mit seitlichem Meerblick",
        es: "AMARA Playa: balcón con vista lateral al mar",
        nl: "AMARA Playa: balkon met zijdelings zeezicht",
        sv: "AMARA Playa: balkong med havsutsikt åt sidan"
      },
      caption: {
        en: "Balcony with a side view of the sea",
        de: "Balkon mit seitlichem Meerblick",
        es: "Balcón con vista lateral al mar",
        nl: "Balkon met zijdelings zeezicht",
        sv: "Balkong med havsutsikt åt sidan"
      }
    },
    {
      role: 'gallery',
      id: 'photo-08',
      src: '/images/amara-playa/apartment/chaparril-07.webp',
      alt: {
        en: "AMARA Playa: living area opening onto the balcony",
        de: "AMARA Playa: Wohnbereich mit Zugang zum Balkon",
        es: "AMARA Playa: zona de estar abierta al balcón",
        nl: "AMARA Playa: zithoek die uitkomt op het balkon",
        sv: "AMARA Playa: vardagsdel med utgång till balkongen"
      },
      caption: {
        en: "Living area opening onto the balcony",
        de: "Wohnbereich mit Zugang zum Balkon",
        es: "Zona de estar abierta al balcón",
        nl: "Zithoek die uitkomt op het balkon",
        sv: "Vardagsdel med utgång till balkongen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-09',
      src: '/images/amara-playa/apartment/chaparril-08.webp',
      alt: {
        en: "AMARA Playa: compact seating area with cushions",
        de: "AMARA Playa: kompakter Sitzbereich mit Kissen",
        es: "AMARA Playa: zona de estar compacta con cojines",
        nl: "AMARA Playa: compacte zithoek met kussens",
        sv: "AMARA Playa: kompakt sittgrupp med kuddar"
      },
      caption: {
        en: "Compact seating area with cushions",
        de: "Kompakter Sitzbereich mit Kissen",
        es: "Zona de estar compacta con cojines",
        nl: "Compacte zithoek met kussens",
        sv: "Kompakt sittgrupp med kuddar"
      }
    },
    {
      role: 'gallery',
      id: 'photo-10',
      src: '/images/amara-playa/apartment/chaparril-09.webp',
      alt: {
        en: "AMARA Playa: kitchen and adjoining dining area",
        de: "AMARA Playa: Küche mit angrenzendem Essbereich",
        es: "AMARA Playa: cocina con comedor contiguo",
        nl: "AMARA Playa: keuken met aangrenzende eethoek",
        sv: "AMARA Playa: kök med intilliggande matplats"
      },
      caption: {
        en: "Kitchen and adjoining dining area",
        de: "Küche mit angrenzendem Essbereich",
        es: "Cocina con comedor contiguo",
        nl: "Keuken met aangrenzende eethoek",
        sv: "Kök med intilliggande matplats"
      }
    },
    {
      role: 'gallery',
      id: 'photo-11',
      src: '/images/amara-playa/apartment/chaparril-10.webp',
      alt: {
        en: "AMARA Playa: kitchen and adjoining dining area",
        de: "AMARA Playa: Küche mit angrenzendem Essbereich",
        es: "AMARA Playa: cocina con comedor contiguo",
        nl: "AMARA Playa: keuken met aangrenzende eethoek",
        sv: "AMARA Playa: kök med intilliggande matplats"
      },
      caption: {
        en: "The dining table between the kitchen and living area",
        de: "Esstisch zwischen Küche und Wohnbereich",
        es: "La mesa entre la cocina y el salón",
        nl: "De eettafel tussen keuken en woonkamer",
        sv: "Matbordet mellan köket och vardagsrummet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-12',
      src: '/images/amara-playa/apartment/chaparril-11.webp',
      alt: {
        en: "AMARA Playa: fully equipped kitchen",
        de: "AMARA Playa: voll ausgestattete Küche",
        es: "AMARA Playa: cocina completamente equipada",
        nl: "AMARA Playa: volledig uitgeruste keuken",
        sv: "AMARA Playa: fullt utrustat kök"
      },
      caption: {
        en: "Fully equipped kitchen",
        de: "Voll ausgestattete Küche",
        es: "Cocina completamente equipada",
        nl: "Volledig uitgeruste keuken",
        sv: "Fullt utrustat kök"
      }
    },
    {
      role: 'gallery',
      id: 'photo-13',
      src: '/images/amara-playa/apartment/chaparril-12.webp',
      alt: {
        en: "AMARA Playa: balcony with a side view of the sea",
        de: "AMARA Playa: Balkon mit seitlichem Meerblick",
        es: "AMARA Playa: balcón con vista lateral al mar",
        nl: "AMARA Playa: balkon met zijdelings zeezicht",
        sv: "AMARA Playa: balkong med havsutsikt åt sidan"
      },
      caption: {
        en: "Looking out to sea from the balcony table",
        de: "Vom Balkontisch in Richtung Meer",
        es: "Vistas al mar desde la mesa del balcón",
        nl: "Uitzicht op zee vanaf de balkontafel",
        sv: "Havsutsikt från balkongbordet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-14',
      src: '/images/amara-playa/apartment/chaparril-14.webp',
      alt: {
        en: "AMARA Playa – The balcony seen from the dining table",
        de: "AMARA Playa – Blick vom Esstisch zum Balkon",
        es: "AMARA Playa – El balcón visto desde la mesa del comedor",
        nl: "AMARA Playa – Het balkon gezien vanaf de eettafel",
        sv: "AMARA Playa – Balkongen sedd från matbordet"
      },
      caption: {
        en: "The balcony seen from the dining table",
        de: "Blick vom Esstisch zum Balkon",
        es: "El balcón visto desde la mesa del comedor",
        nl: "Het balkon gezien vanaf de eettafel",
        sv: "Balkongen sedd från matbordet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-15',
      src: '/images/amara-playa/apartment/chaparril-15.webp',
      alt: {
        en: "AMARA Playa: living area with open kitchen",
        de: "AMARA Playa: Wohnbereich mit offener Küche",
        es: "AMARA Playa: zona de estar con cocina abierta",
        nl: "AMARA Playa: zithoek met open keuken",
        sv: "AMARA Playa: vardagsdel med öppet kök"
      },
      caption: {
        en: "Living area with open kitchen",
        de: "Wohnbereich mit offener Küche",
        es: "Zona de estar con cocina abierta",
        nl: "Zithoek met open keuken",
        sv: "Vardagsdel med öppet kök"
      }
    },
    {
      role: 'gallery',
      id: 'photo-16',
      src: '/images/amara-playa/apartment/chaparril-16.webp',
      alt: {
        en: "AMARA Playa: living area with open kitchen",
        de: "AMARA Playa: Wohnbereich mit offener Küche",
        es: "AMARA Playa: zona de estar con cocina abierta",
        nl: "AMARA Playa: zithoek met open keuken",
        sv: "AMARA Playa: vardagsdel med öppet kök"
      },
      caption: {
        en: "Dining table and open kitchen",
        de: "Esstisch und offene Küche",
        es: "Mesa de comedor y cocina abierta",
        nl: "Eettafel en open keuken",
        sv: "Matbord och öppet kök"
      }
    },
    {
      role: 'gallery',
      id: 'photo-17',
      src: '/images/amara-playa/apartment/chaparril-17.webp',
      alt: {
        en: "AMARA Playa: living area with flat-screen TV",
        de: "AMARA Playa: Wohnbereich mit Flachbildfernseher",
        es: "AMARA Playa: zona de estar con televisor de pantalla plana",
        nl: "AMARA Playa: zithoek met flatscreen-tv",
        sv: "AMARA Playa: vardagsdel med platt-TV"
      },
      caption: {
        en: "Living area with flat-screen TV",
        de: "Wohnbereich mit Flachbildfernseher",
        es: "Zona de estar con televisor de pantalla plana",
        nl: "Zithoek met flatscreen-tv",
        sv: "Vardagsdel med platt-TV"
      }
    },
    {
      role: 'gallery',
      id: 'photo-18',
      src: '/images/amara-playa/apartment/chaparril-18.webp',
      alt: {
        en: "AMARA Playa: living area with flat-screen TV",
        de: "AMARA Playa: Wohnbereich mit Flachbildfernseher",
        es: "AMARA Playa: zona de estar con televisor de pantalla plana",
        nl: "AMARA Playa: zithoek met flatscreen-tv",
        sv: "AMARA Playa: vardagsdel med platt-TV"
      },
      caption: {
        en: "TV and framed prints beside the kitchen",
        de: "Fernseher und gerahmte Bilder neben der Küche",
        es: "Televisor y cuadros junto a la cocina",
        nl: "Tv en ingelijste prenten naast de keuken",
        sv: "Tv och inramade tavlor vid köket"
      }
    },
    {
      role: 'gallery',
      id: 'photo-19',
      src: '/images/amara-playa/apartment/chaparril-19.webp',
      alt: {
        en: "AMARA Playa: living area opening onto the balcony",
        de: "AMARA Playa: Wohnbereich mit Zugang zum Balkon",
        es: "AMARA Playa: zona de estar abierta al balcón",
        nl: "AMARA Playa: zithoek die uitkomt op het balkon",
        sv: "AMARA Playa: vardagsdel med utgång till balkongen"
      },
      caption: {
        en: "Blue curtains at the balcony door",
        de: "Blaue Vorhänge an der Balkontür",
        es: "Cortinas azules en la puerta del balcón",
        nl: "Blauwe gordijnen bij de balkondeur",
        sv: "Blå gardiner vid balkongdörren"
      }
    },
    {
      role: 'gallery',
      id: 'photo-20',
      src: '/images/amara-playa/apartment/chaparril-20.webp',
      alt: {
        en: "AMARA Playa: living area opening onto the balcony",
        de: "AMARA Playa: Wohnbereich mit Zugang zum Balkon",
        es: "AMARA Playa: zona de estar abierta al balcón",
        nl: "AMARA Playa: zithoek die uitkomt op het balkon",
        sv: "AMARA Playa: vardagsdel med utgång till balkongen"
      },
      caption: {
        en: "The living area seen from the dining table",
        de: "Der Wohnbereich vom Esstisch aus",
        es: "El salón visto desde la mesa del comedor",
        nl: "De zithoek gezien vanaf de eettafel",
        sv: "Vardagsrummet sett från matbordet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-21',
      src: '/images/amara-playa/apartment/chaparril-21.webp',
      alt: {
        en: "AMARA Playa: double bed beside a window with views towards the sea",
        de: "AMARA Playa: Doppelbett am Fenster mit Blick in Richtung Meer",
        es: "AMARA Playa: cama doble junto a una ventana con vistas hacia el mar",
        nl: "AMARA Playa: tweepersoonsbed bij het raam met uitzicht richting zee",
        sv: "AMARA Playa: dubbelsäng vid ett fönster med utsikt mot havet"
      },
      caption: {
        en: "The bedroom at AMARA Playa",
        de: "Das Schlafzimmer von AMARA Playa",
        es: "El dormitorio de AMARA Playa",
        nl: "De slaapkamer van AMARA Playa",
        sv: "Sovrummet på AMARA Playa"
      }
    },
    {
      role: 'gallery',
      id: 'photo-22',
      src: '/images/amara-playa/apartment/chaparril-22.webp',
      alt: {
        en: "AMARA Playa: palm-lined plaza near Torrecilla beach",
        de: "AMARA Playa: Platz mit Palmen nahe dem Strand Torrecilla",
        es: "AMARA Playa: plaza con palmeras cerca de la playa de Torrecilla",
        nl: "AMARA Playa: plein met palmbomen bij het Torrecilla-strand",
        sv: "AMARA Playa: palmtorg nära Torrecilla-stranden"
      },
      caption: {
        en: "Palm-lined plaza near Torrecilla beach",
        de: "Platz mit Palmen nahe dem Strand Torrecilla",
        es: "Plaza con palmeras cerca de la playa de Torrecilla",
        nl: "Plein met palmbomen bij het Torrecilla-strand",
        sv: "Palmtorg nära Torrecilla-stranden"
      }
    },
    {
      role: 'gallery',
      id: 'photo-23',
      src: '/images/amara-playa/apartment/chaparril-23.webp',
      alt: {
        en: "AMARA Playa: Torrecilla beach near the apartment",
        de: "AMARA Playa: Strand Torrecilla in der Nähe des Apartments",
        es: "AMARA Playa: playa de Torrecilla cerca del apartamento",
        nl: "AMARA Playa: Torrecilla-strand bij het appartement",
        sv: "AMARA Playa: Torrecilla-stranden nära lägenheten"
      },
      caption: {
        en: "Torrecilla beach near the apartment",
        de: "Strand Torrecilla in der Nähe des Apartments",
        es: "Playa de Torrecilla cerca del apartamento",
        nl: "Torrecilla-strand bij het appartement",
        sv: "Torrecilla-stranden nära lägenheten"
      }
    },
    {
      role: 'gallery',
      id: 'photo-24',
      src: '/images/amara-playa/apartment/chaparril-24.webp',
      alt: {
        en: "AMARA Playa: palm-lined plaza near Torrecilla beach",
        de: "AMARA Playa: Platz mit Palmen nahe dem Strand Torrecilla",
        es: "AMARA Playa: plaza con palmeras cerca de la playa de Torrecilla",
        nl: "AMARA Playa: plein met palmbomen bij het Torrecilla-strand",
        sv: "AMARA Playa: palmtorg nära Torrecilla-stranden"
      },
      caption: {
        en: "The palm-lined path to Torrecilla beach",
        de: "Der Weg unter Palmen zur Playa Torrecilla",
        es: "El paseo entre palmeras hacia la playa de la Torrecilla",
        nl: "Het pad onder de palmen naar Playa Torrecilla",
        sv: "Gångvägen under palmerna till Playa Torrecilla"
      }
    }
  ]
});
