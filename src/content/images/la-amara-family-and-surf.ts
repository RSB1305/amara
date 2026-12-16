import { defineRouteImages } from '../../lib/images/routeImageContract';

/**
 * AMARA Family & Surf: the card photograph that identifies the stay everywhere, then the gallery in listing order.
 * The first eight gallery entries are the visible listing set and the VacationRental JSON-LD image set;
 * they must include at least one bedroom, one bathroom and one common-area photograph.
 */
export const laAmaraFamilyAndSurfImages = defineRouteImages({
  routeKey: 'la-amara-family-and-surf',
  images: [
    {
      role: 'card',
      src: '/images/amara-tarifa/amara-tarifa-apartment01.webp',
      alt: {
        en: "AMARA Family & Surf ocean-view house in Tarifa",
        de: "AMARA Family & Surf Haus mit Meerblick in Tarifa",
        es: "Casa AMARA Family & Surf con vistas al mar en Tarifa",
        nl: "AMARA Family & Surf huis met zeezicht in Tarifa",
        sv: "AMARA Family & Surf hus med havsutsikt i Tarifa"
      }
    },
    {
      role: 'gallery',
      id: 'photo-01',
      src: '/images/amara-tarifa/amara-tarifa-apartment01.webp',
      alt: {
        en: "AMARA Family & Surf: open living and dining area",
        de: "AMARA Family & Surf: offener Wohn- und Essbereich",
        es: "AMARA Family & Surf: zona abierta de salón y comedor",
        nl: "AMARA Family & Surf: open woon- en eetgedeelte",
        sv: "AMARA Family & Surf: öppen vardags- och matplats"
      },
      caption: {
        en: "Open living and dining area",
        de: "Offener Wohn- und Essbereich",
        es: "Zona abierta de salón y comedor",
        nl: "Open woon- en eetgedeelte",
        sv: "Öppen vardags- och matplats"
      }
    },
    {
      role: 'gallery',
      id: 'photo-02',
      src: '/images/amara-tarifa/amara-tarifa-apartment02.webp',
      alt: {
        en: "AMARA Family & Surf: fully equipped kitchen",
        de: "AMARA Family & Surf: voll ausgestattete Küche",
        es: "AMARA Family & Surf: cocina completamente equipada",
        nl: "AMARA Family & Surf: volledig uitgeruste keuken",
        sv: "AMARA Family & Surf: fullt utrustat kök"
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
      id: 'photo-03',
      src: '/images/amara-tarifa/amara-tarifa-apartment03.webp',
      alt: {
        en: "AMARA Family & Surf: storage area for surf and beach equipment",
        de: "AMARA Family & Surf: Stauraum für Surf- und Strandausrüstung",
        es: "AMARA Family & Surf: espacio para guardar material de surf y playa",
        nl: "AMARA Family & Surf: opbergruimte voor surf- en strandspullen",
        sv: "AMARA Family & Surf: förvaring för surf- och strandutrustning"
      },
      caption: {
        en: "Storage area for surf and beach equipment",
        de: "Stauraum für Surf- und Strandausrüstung",
        es: "Espacio para guardar material de surf y playa",
        nl: "Opbergruimte voor surf- en strandspullen",
        sv: "Förvaring för surf- och strandutrustning"
      }
    },
    {
      role: 'gallery',
      id: 'photo-04',
      src: '/images/amara-tarifa/amara-tarifa-apartment04.webp',
      alt: {
        en: "AMARA Family & Surf: comfortable living area with artwork",
        de: "AMARA Family & Surf: gemütlicher Wohnbereich mit Kunstwerken",
        es: "AMARA Family & Surf: acogedora zona de estar con obras de arte",
        nl: "AMARA Family & Surf: comfortabele zithoek met kunstwerken",
        sv: "AMARA Family & Surf: bekväm vardagsdel med konst"
      },
      caption: {
        en: "The sofa beneath the large painting",
        de: "Die Sofaecke unter dem großen Wandbild",
        es: "El sofá bajo el cuadro grande",
        nl: "De bank onder het grote schilderij",
        sv: "Soffan under den stora tavlan"
      }
    },
    {
      role: 'gallery',
      id: 'photo-05',
      src: '/images/amara-tarifa/amara-tarifa-apartment05.webp',
      alt: {
        en: "AMARA Family & Surf: open living area with stairs to the upper floor",
        de: "AMARA Family & Surf: offener Wohnbereich mit Treppe ins Obergeschoss",
        es: "AMARA Family & Surf: salón abierto con escalera a la planta superior",
        nl: "AMARA Family & Surf: open woonruimte met trap naar de bovenverdieping",
        sv: "AMARA Family & Surf: öppen vardagsdel med trappa till övervåningen"
      },
      caption: {
        en: "Open living area with stairs to the upper floor",
        de: "Offener Wohnbereich mit Treppe ins Obergeschoss",
        es: "Salón abierto con escalera a la planta superior",
        nl: "Open woonruimte met trap naar de bovenverdieping",
        sv: "Öppen vardagsdel med trappa till övervåningen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-06',
      src: '/images/amara-tarifa/amara-tarifa-apartment06.webp',
      alt: {
        en: "AMARA Family & Surf: kitchen and adjoining dining area",
        de: "AMARA Family & Surf: Küche mit angrenzendem Essbereich",
        es: "AMARA Family & Surf: cocina con comedor contiguo",
        nl: "AMARA Family & Surf: keuken met aangrenzende eethoek",
        sv: "AMARA Family & Surf: kök med intilliggande matplats"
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
      id: 'photo-07',
      src: '/images/amara-tarifa/amara-tarifa-apartment11.webp',
      alt: {
        en: "AMARA Family & Surf: separate bedroom with a bunk bed and open shelving",
        de: "AMARA Family & Surf: separates Schlafzimmer mit Etagenbett und offenen Regalen",
        es: "AMARA Family & Surf: dormitorio independiente con litera y estanterías abiertas",
        nl: "AMARA Family & Surf: aparte slaapkamer met stapelbed en open planken",
        sv: "AMARA Family & Surf: separat sovrum med våningssäng och öppna hyllor"
      },
      caption: {
        en: "Separate bedroom with a bunk bed and open shelving",
        de: "Separates Schlafzimmer mit Etagenbett und offenen Regalen",
        es: "Dormitorio independiente con litera y estanterías abiertas",
        nl: "Aparte slaapkamer met stapelbed en open planken",
        sv: "Separat sovrum med våningssäng och öppna hyllor"
      }
    },
    {
      role: 'gallery',
      id: 'photo-08',
      src: '/images/amara-tarifa/amara-tarifa-apartment13.webp',
      alt: {
        en: "AMARA Family & Surf: bathroom with a walk-in shower",
        de: "AMARA Family & Surf: Badezimmer mit bodengleicher Dusche",
        es: "AMARA Family & Surf: baño con ducha a ras de suelo",
        nl: "AMARA Family & Surf: badkamer met inloopdouche",
        sv: "AMARA Family & Surf: badrum med dusch utan tröskel"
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
      id: 'photo-09',
      src: '/images/amara-tarifa/amara-tarifa-apartment07.webp',
      alt: {
        en: "AMARA Family & Surf: comfortable living area with artwork",
        de: "AMARA Family & Surf: gemütlicher Wohnbereich mit Kunstwerken",
        es: "AMARA Family & Surf: acogedora zona de estar con obras de arte",
        nl: "AMARA Family & Surf: comfortabele zithoek met kunstwerken",
        sv: "AMARA Family & Surf: bekväm vardagsdel med konst"
      },
      caption: {
        en: "From the dining table to the sofa",
        de: "Vom Esstisch zur Sofaecke",
        es: "Del comedor al rincón del sofá",
        nl: "Van de eettafel naar de zithoek",
        sv: "Från matbordet till soffan"
      }
    },
    {
      role: 'gallery',
      id: 'photo-10',
      src: '/images/amara-tarifa/amara-tarifa-apartment08.webp',
      alt: {
        en: "AMARA Family & Surf: open kitchen with breakfast bar",
        de: "AMARA Family & Surf: offene Küche mit Frühstückstheke",
        es: "AMARA Family & Surf: cocina abierta con barra de desayuno",
        nl: "AMARA Family & Surf: open keuken met ontbijtbar",
        sv: "AMARA Family & Surf: öppet kök med frukostbar"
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
      id: 'photo-11',
      src: '/images/amara-tarifa/amara-tarifa-apartment09.webp',
      alt: {
        en: "AMARA Family & Surf: comfortable living area with artwork",
        de: "AMARA Family & Surf: gemütlicher Wohnbereich mit Kunstwerken",
        es: "AMARA Family & Surf: acogedora zona de estar con obras de arte",
        nl: "AMARA Family & Surf: comfortabele zithoek met kunstwerken",
        sv: "AMARA Family & Surf: bekväm vardagsdel med konst"
      },
      caption: {
        en: "The stove under the stairs",
        de: "Der Ofen unter der Treppe",
        es: "La estufa bajo la escalera",
        nl: "De kachel onder de trap",
        sv: "Kaminen under trappan"
      }
    },
    {
      role: 'gallery',
      id: 'photo-12',
      src: '/images/amara-tarifa/amara-tarifa-apartment10.webp',
      alt: {
        en: "AMARA Family & Surf: dining area with table and chairs",
        de: "AMARA Family & Surf: Essbereich mit Tisch und Stühlen",
        es: "AMARA Family & Surf: comedor con mesa y sillas",
        nl: "AMARA Family & Surf: eethoek met tafel en stoelen",
        sv: "AMARA Family & Surf: matplats med bord och stolar"
      },
      caption: {
        en: "Dining area with table and chairs",
        de: "Essbereich mit Tisch und Stühlen",
        es: "Comedor con mesa y sillas",
        nl: "Eethoek met tafel en stoelen",
        sv: "Matplats med bord och stolar"
      }
    },
    {
      role: 'gallery',
      id: 'photo-13',
      src: '/images/amara-tarifa/amara-tarifa-apartment12.webp',
      alt: {
        en: "AMARA Family & Surf: hallway connecting the rooms",
        de: "AMARA Family & Surf: Flur zwischen den Räumen",
        es: "AMARA Family & Surf: pasillo que conecta las estancias",
        nl: "AMARA Family & Surf: gang die de kamers met elkaar verbindt",
        sv: "AMARA Family & Surf: hall som förbinder rummen"
      },
      caption: {
        en: "Hallway connecting the rooms",
        de: "Flur zwischen den Räumen",
        es: "Pasillo que conecta las estancias",
        nl: "Gang die de kamers met elkaar verbindt",
        sv: "Hall som förbinder rummen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-14',
      src: '/images/amara-tarifa/amara-tarifa-apartment14.webp',
      alt: {
        en: "AMARA Family & Surf: bathroom with a walk-in shower",
        de: "AMARA Family & Surf: Badezimmer mit bodengleicher Dusche",
        es: "AMARA Family & Surf: baño con ducha a ras de suelo",
        nl: "AMARA Family & Surf: badkamer met inloopdouche",
        sv: "AMARA Family & Surf: badrum med dusch utan tröskel"
      },
      caption: {
        en: "Bathroom with glass shower and countertop basin",
        de: "Bad mit Glasdusche und Aufsatzwaschbecken",
        es: "Baño con ducha acristalada y lavabo sobre encimera",
        nl: "Badkamer met glazen douchewand en opzetwastafel",
        sv: "Badrum med duschvägg i glas och ovanpåliggande handfat"
      }
    },
    {
      role: 'gallery',
      id: 'photo-15',
      src: '/images/amara-tarifa/amara-tarifa-apartment15.webp',
      alt: {
        en: "AMARA Family & Surf: private balcony with views towards the sea",
        de: "AMARA Family & Surf: privater Balkon mit Blick in Richtung Meer",
        es: "AMARA Family & Surf: balcón privado con vistas hacia el mar",
        nl: "AMARA Family & Surf: privébalkon met uitzicht richting zee",
        sv: "AMARA Family & Surf: privat balkong med utsikt mot havet"
      },
      caption: {
        en: "Private balcony with views towards the sea",
        de: "Privater Balkon mit Blick in Richtung Meer",
        es: "Balcón privado con vistas hacia el mar",
        nl: "Privébalkon met uitzicht richting zee",
        sv: "Privat balkong med utsikt mot havet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-16',
      src: '/images/amara-tarifa/amara-tarifa-apartment16.webp',
      alt: {
        en: "AMARA Family & Surf: shared outdoor pool in the residential complex",
        de: "AMARA Family & Surf: gemeinschaftlicher Außenpool der Wohnanlage",
        es: "AMARA Family & Surf: piscina exterior comunitaria del complejo",
        nl: "AMARA Family & Surf: gemeenschappelijk buitenzwembad van het complex",
        sv: "AMARA Family & Surf: gemensam utomhuspool i bostadsområdet"
      },
      caption: {
        en: "Shared outdoor pool in the residential complex",
        de: "Gemeinschaftlicher Außenpool der Wohnanlage",
        es: "Piscina exterior comunitaria del complejo",
        nl: "Gemeenschappelijk buitenzwembad van het complex",
        sv: "Gemensam utomhuspool i bostadsområdet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-17',
      src: '/images/amara-tarifa/amara-tarifa-apartment17.webp',
      alt: {
        en: "AMARA Family & Surf: living area with flat-screen TV",
        de: "AMARA Family & Surf: Wohnbereich mit Flachbildfernseher",
        es: "AMARA Family & Surf: zona de estar con televisor de pantalla plana",
        nl: "AMARA Family & Surf: zithoek met flatscreen-tv",
        sv: "AMARA Family & Surf: vardagsdel med platt-TV"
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
      src: '/images/amara-tarifa/amara-tarifa-apartment18.webp',
      alt: {
        en: "AMARA Family & Surf: open living area with stairs to the upper floor",
        de: "AMARA Family & Surf: offener Wohnbereich mit Treppe ins Obergeschoss",
        es: "AMARA Family & Surf: salón abierto con escalera a la planta superior",
        nl: "AMARA Family & Surf: open woonruimte met trap naar de bovenverdieping",
        sv: "AMARA Family & Surf: öppen vardagsdel med trappa till övervåningen"
      },
      caption: {
        en: "The open staircase in the living area",
        de: "Die offene Treppe im Wohnbereich",
        es: "La escalera abierta del salón",
        nl: "De open trap in de woonkamer",
        sv: "Den öppna trappan i vardagsrummet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-19',
      src: '/images/amara-tarifa/amara-tarifa-apartment19.webp',
      alt: {
        en: "AMARA Family & Surf: dining area with table and chairs",
        de: "AMARA Family & Surf: Essbereich mit Tisch und Stühlen",
        es: "AMARA Family & Surf: comedor con mesa y sillas",
        nl: "AMARA Family & Surf: eethoek met tafel en stoelen",
        sv: "AMARA Family & Surf: matplats med bord och stolar"
      },
      caption: {
        en: "A dining nook framed by plants and paintings",
        de: "Essplatz zwischen Pflanzen und Bildern",
        es: "Un rincón para comer entre plantas y cuadros",
        nl: "Een eethoek met planten en schilderijen",
        sv: "Matplats med växter och tavlor"
      }
    },
    {
      role: 'gallery',
      id: 'photo-20',
      src: '/images/amara-tarifa/amara-tarifa-apartment20.webp',
      alt: {
        en: "AMARA Family & Surf: bright double bedroom",
        de: "AMARA Family & Surf: helles Doppelzimmer",
        es: "AMARA Family & Surf: dormitorio doble luminoso",
        nl: "AMARA Family & Surf: lichte tweepersoonsslaapkamer",
        sv: "AMARA Family & Surf: ljust dubbelrum"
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
      id: 'photo-21',
      src: '/images/amara-tarifa/amara-tarifa-apartment21.webp',
      alt: {
        en: "AMARA Family & Surf – Open wardrobe with wooden shelves",
        de: "AMARA Family & Surf – Offene Garderobe mit Holzregalen",
        es: "AMARA Family & Surf – Armario abierto con estantes de madera",
        nl: "AMARA Family & Surf – Open kledingkast met houten planken",
        sv: "AMARA Family & Surf – Öppen garderob med hyllor i trä"
      },
      caption: {
        en: "Open wardrobe with wooden shelves",
        de: "Offene Garderobe mit Holzregalen",
        es: "Armario abierto con estantes de madera",
        nl: "Open kledingkast met houten planken",
        sv: "Öppen garderob med hyllor i trä"
      }
    },
    {
      role: 'gallery',
      id: 'photo-22',
      src: '/images/amara-tarifa/amara-tarifa-apartment22.webp',
      alt: {
        en: "AMARA Family & Surf – A colourful portrait in the hallway",
        de: "AMARA Family & Surf – Farbiges Porträt im Flur",
        es: "AMARA Family & Surf – Un retrato lleno de color en el pasillo",
        nl: "AMARA Family & Surf – Een kleurrijk portret in de gang",
        sv: "AMARA Family & Surf – Ett färgstarkt porträtt i hallen"
      },
      caption: {
        en: "A colourful portrait in the hallway",
        de: "Farbiges Porträt im Flur",
        es: "Un retrato lleno de color en el pasillo",
        nl: "Een kleurrijk portret in de gang",
        sv: "Ett färgstarkt porträtt i hallen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-23',
      src: '/images/amara-tarifa/amara-tarifa-apartment23.webp',
      alt: {
        en: "AMARA Family & Surf: view across the shared pool towards the Atlantic",
        de: "AMARA Family & Surf: Blick über den Gemeinschaftspool in Richtung Atlantik",
        es: "AMARA Family & Surf: vista sobre la piscina comunitaria hacia el Atlántico",
        nl: "AMARA Family & Surf: uitzicht over het gemeenschappelijke zwembad richting de Atlantische Oceaan",
        sv: "AMARA Family & Surf: utsikt över den gemensamma poolen mot Atlanten"
      },
      caption: {
        en: "View across the shared pool towards the Atlantic",
        de: "Blick über den Gemeinschaftspool in Richtung Atlantik",
        es: "Vista sobre la piscina comunitaria hacia el Atlántico",
        nl: "Uitzicht over het gemeenschappelijke zwembad richting de Atlantische Oceaan",
        sv: "Utsikt över den gemensamma poolen mot Atlanten"
      }
    },
    {
      role: 'gallery',
      id: 'photo-24',
      src: '/images/amara-tarifa/amara-tarifa-apartment24.webp',
      alt: {
        en: "AMARA Family & Surf: entrance area with open storage",
        de: "AMARA Family & Surf: Eingangsbereich mit offener Aufbewahrung",
        es: "AMARA Family & Surf: entrada con espacio de almacenaje abierto",
        nl: "AMARA Family & Surf: entree met open opbergruimte",
        sv: "AMARA Family & Surf: entré med öppen förvaring"
      },
      caption: {
        en: "Entrance area with open storage",
        de: "Eingangsbereich mit offener Aufbewahrung",
        es: "Entrada con espacio de almacenaje abierto",
        nl: "Entree met open opbergruimte",
        sv: "Entré med öppen förvaring"
      }
    }
  ]
});
