import { defineRouteImages } from '../../lib/images/routeImageContract';

/**
 * AMARA Zaid: the card photograph that identifies the stay everywhere, then the gallery in listing order.
 * The first eight gallery entries are the visible listing set and the VacationRental JSON-LD image set;
 * they must include at least one bedroom, one bathroom and one common-area photograph.
 */
export const laAmaraZaidImages = defineRouteImages({
  routeKey: 'la-amara-zaid',
  images: [
    {
      role: 'card',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-terraza-5.jpg',
      alt: {
        en: "AMARA Zaid terrace apartment in Frigiliana",
        de: "AMARA Zaid Terrassenapartment in Frigiliana",
        es: "Apartamento con terraza AMARA Zaid en Frigiliana",
        nl: "AMARA Zaid terrasappartement in Frigiliana",
        sv: "AMARA Zaid terrasslägenhet i Frigiliana"
      }
    },
    {
      role: 'gallery',
      id: 'photo-01',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-terraza-5.jpg',
      alt: {
        en: "AMARA Zaid – The tiled outdoor shower beside the arched door",
        de: "AMARA Zaid – Die geflieste Außendusche neben der Rundbogentür",
        es: "AMARA Zaid – La ducha exterior alicatada junto a la puerta de arco",
        nl: "AMARA Zaid – De betegelde buitendouche naast de boogdeur",
        sv: "AMARA Zaid – Den kaklade uteduschen intill den välvda dörren"
      },
      caption: {
        en: "The tiled outdoor shower beside the arched door",
        de: "Die geflieste Außendusche neben der Rundbogentür",
        es: "La ducha exterior alicatada junto a la puerta de arco",
        nl: "De betegelde buitendouche naast de boogdeur",
        sv: "Den kaklade uteduschen intill den välvda dörren"
      }
    },
    {
      role: 'gallery',
      id: 'photo-02',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-dormitorio.jpg',
      alt: {
        en: "AMARA Zaid: double bed beside an exposed-brick wall",
        de: "AMARA Zaid: Doppelbett an einer Wand aus freigelegtem Ziegel",
        es: "AMARA Zaid: cama doble junto a una pared de ladrillo visto",
        nl: "AMARA Zaid: tweepersoonsbed naast een muur van zichtbare baksteen",
        sv: "AMARA Zaid: dubbelsäng intill en vägg med synligt tegel"
      },
      caption: {
        en: "Double bed beside an exposed-brick wall",
        de: "Doppelbett an einer Wand aus freigelegtem Ziegel",
        es: "Cama doble junto a una pared de ladrillo visto",
        nl: "Tweepersoonsbed naast een muur van zichtbare baksteen",
        sv: "Dubbelsäng intill en vägg med synligt tegel"
      }
    },
    {
      role: 'gallery',
      id: 'photo-03',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-dormitorio-2.jpg',
      alt: {
        en: "AMARA Zaid: bright double bedroom",
        de: "AMARA Zaid: helles Doppelzimmer",
        es: "AMARA Zaid: dormitorio doble luminoso",
        nl: "AMARA Zaid: lichte tweepersoonsslaapkamer",
        sv: "AMARA Zaid: ljust dubbelrum"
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
      id: 'photo-04',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-bano.jpg',
      alt: {
        en: "AMARA Zaid: washbasin and mirror in the bathroom",
        de: "AMARA Zaid: Waschbecken und Spiegel im Badezimmer",
        es: "AMARA Zaid: lavabo y espejo en el baño",
        nl: "AMARA Zaid: wastafel en spiegel in de badkamer",
        sv: "AMARA Zaid: handfat och spegel i badrummet"
      },
      caption: {
        en: "Washbasin and mirror in the bathroom",
        de: "Waschbecken und Spiegel im Badezimmer",
        es: "Lavabo y espejo en el baño",
        nl: "Wastafel en spiegel in de badkamer",
        sv: "Handfat och spegel i badrummet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-05',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-bano-2.jpg',
      alt: {
        en: "AMARA Zaid: bathroom with a spacious glass shower",
        de: "AMARA Zaid: Badezimmer mit großzügiger Glasdusche",
        es: "AMARA Zaid: baño con amplia ducha acristalada",
        nl: "AMARA Zaid: badkamer met ruime glazen douche",
        sv: "AMARA Zaid: badrum med rymlig glasdusch"
      },
      caption: {
        en: "Bathroom with a spacious glass shower",
        de: "Badezimmer mit großzügiger Glasdusche",
        es: "Baño con amplia ducha acristalada",
        nl: "Badkamer met ruime glazen douche",
        sv: "Badrum med rymlig glasdusch"
      }
    },
    {
      role: 'gallery',
      id: 'photo-06',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-cocina.jpg',
      alt: {
        en: "AMARA Zaid: kitchen and adjoining dining area",
        de: "AMARA Zaid: Küche mit angrenzendem Essbereich",
        es: "AMARA Zaid: cocina con comedor contiguo",
        nl: "AMARA Zaid: keuken met aangrenzende eethoek",
        sv: "AMARA Zaid: kök med intilliggande matplats"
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
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-cocina-2.jpg',
      alt: {
        en: "AMARA Zaid – The dining nook beside the wooden door",
        de: "AMARA Zaid – Der kleine Essplatz neben der Holztür",
        es: "AMARA Zaid – El rincón para comer junto a la puerta de madera",
        nl: "AMARA Zaid – De eethoek naast de houten deur",
        sv: "AMARA Zaid – Matplatsen vid trädörren"
      },
      caption: {
        en: "The dining nook beside the wooden door",
        de: "Der kleine Essplatz neben der Holztür",
        es: "El rincón para comer junto a la puerta de madera",
        nl: "De eethoek naast de houten deur",
        sv: "Matplatsen vid trädörren"
      }
    },
    {
      role: 'gallery',
      id: 'photo-08',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-terraza.jpg',
      alt: {
        en: "AMARA Zaid: covered daybed on the private terrace",
        de: "AMARA Zaid: überdachtes Tagesbett auf der privaten Terrasse",
        es: "AMARA Zaid: tumbona cubierta en la terraza privada",
        nl: "AMARA Zaid: overdekt dagbed op het privéterras",
        sv: "AMARA Zaid: övertäckt dagbädd på den privata terrassen"
      },
      caption: {
        en: "Covered daybed on the private terrace",
        de: "Überdachtes Tagesbett auf der privaten Terrasse",
        es: "Tumbona cubierta en la terraza privada",
        nl: "Overdekt dagbed op het privéterras",
        sv: "Övertäckt dagbädd på den privata terrassen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-09',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-bano-3.jpg',
      alt: {
        en: "AMARA Zaid: washbasin and mirror in the bathroom",
        de: "AMARA Zaid: Waschbecken und Spiegel im Badezimmer",
        es: "AMARA Zaid: lavabo y espejo en el baño",
        nl: "AMARA Zaid: wastafel en spiegel in de badkamer",
        sv: "AMARA Zaid: handfat och spegel i badrummet"
      },
      caption: {
        en: "The basin beside the arched window",
        de: "Waschbecken vor dem kleinen Bogenfenster",
        es: "El lavabo junto a la ventana de arco",
        nl: "De wastafel naast het boograam",
        sv: "Handfatet vid det välvda fönstret"
      }
    },
    {
      role: 'gallery',
      id: 'photo-10',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-cocina-3.jpg',
      alt: {
        en: "AMARA Zaid: fully equipped kitchen",
        de: "AMARA Zaid: voll ausgestattete Küche",
        es: "AMARA Zaid: cocina completamente equipada",
        nl: "AMARA Zaid: volledig uitgeruste keuken",
        sv: "AMARA Zaid: fullt utrustat kök"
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
      id: 'photo-11',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-dormitorio-3.jpg',
      alt: {
        en: "AMARA Zaid – Desk and TV in the wall recesses",
        de: "AMARA Zaid – Schreibtisch und Fernseher in den Wandnischen",
        es: "AMARA Zaid – Escritorio y televisor en los huecos de la pared",
        nl: "AMARA Zaid – Bureau en tv in de muurnissen",
        sv: "AMARA Zaid – Skrivbord och tv i väggnischerna"
      },
      caption: {
        en: "Desk and TV in the wall recesses",
        de: "Schreibtisch und Fernseher in den Wandnischen",
        es: "Escritorio y televisor en los huecos de la pared",
        nl: "Bureau en tv in de muurnissen",
        sv: "Skrivbord och tv i väggnischerna"
      }
    },
    {
      role: 'gallery',
      id: 'photo-12',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-dormitorio-4.jpg',
      alt: {
        en: "AMARA Zaid: double bed beside an exposed-brick wall",
        de: "AMARA Zaid: Doppelbett an einer Wand aus freigelegtem Ziegel",
        es: "AMARA Zaid: cama doble junto a una pared de ladrillo visto",
        nl: "AMARA Zaid: tweepersoonsbed naast een muur van zichtbare baksteen",
        sv: "AMARA Zaid: dubbelsäng intill en vägg med synligt tegel"
      },
      caption: {
        en: "A side view of the bed against the brick wall",
        de: "Seitlicher Blick auf das Bett vor der Ziegelwand",
        es: "Vista lateral de la cama junto a la pared de ladrillo",
        nl: "Zijaanzicht van het bed tegen de bakstenen muur",
        sv: "Sängen vid tegelväggen sedd från sidan"
      }
    },
    {
      role: 'gallery',
      id: 'photo-13',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-escalera.jpg',
      alt: {
        en: "AMARA Zaid: interior stairs between the apartment levels",
        de: "AMARA Zaid: Innentreppe zwischen den Ebenen des Apartments",
        es: "AMARA Zaid: escalera interior entre los niveles del apartamento",
        nl: "AMARA Zaid: binnentrap tussen de verdiepingen van het appartement",
        sv: "AMARA Zaid: inomhustrappa mellan lägenhetens våningsplan"
      },
      caption: {
        en: "Interior stairs between the apartment levels",
        de: "Innentreppe zwischen den Ebenen des Apartments",
        es: "Escalera interior entre los niveles del apartamento",
        nl: "Binnentrap tussen de verdiepingen van het appartement",
        sv: "Inomhustrappa mellan lägenhetens våningsplan"
      }
    },
    {
      role: 'gallery',
      id: 'photo-14',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-escritorio.jpg',
      alt: {
        en: "AMARA Zaid: work desk and TV beside an exposed-brick wall",
        de: "AMARA Zaid: Schreibtisch und Fernseher an einer Wand aus freigelegtem Ziegel",
        es: "AMARA Zaid: escritorio y televisor junto a una pared de ladrillo visto",
        nl: "AMARA Zaid: werkplek en tv naast een muur van zichtbare baksteen",
        sv: "AMARA Zaid: arbetsplats och TV intill en vägg med synligt tegel"
      },
      caption: {
        en: "Work desk and TV beside an exposed-brick wall",
        de: "Schreibtisch und Fernseher an einer Wand aus freigelegtem Ziegel",
        es: "Escritorio y televisor junto a una pared de ladrillo visto",
        nl: "Werkplek en tv naast een muur van zichtbare baksteen",
        sv: "Arbetsplats och TV intill en vägg med synligt tegel"
      }
    },
    {
      role: 'gallery',
      id: 'photo-15',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-terraza-2.jpg',
      alt: {
        en: "AMARA Zaid: hammock on the private terrace",
        de: "AMARA Zaid: Hängematte auf der privaten Terrasse",
        es: "AMARA Zaid: hamaca en la terraza privada",
        nl: "AMARA Zaid: hangmat op het privéterras",
        sv: "AMARA Zaid: hängmatta på den privata terrassen"
      },
      caption: {
        en: "Hammock on the private terrace",
        de: "Hängematte auf der privaten Terrasse",
        es: "Hamaca en la terraza privada",
        nl: "Hangmat op het privéterras",
        sv: "Hängmatta på den privata terrassen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-16',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-terraza-3.jpg',
      alt: {
        en: "AMARA Zaid: private terrace overlooking the countryside",
        de: "AMARA Zaid: private Terrasse mit Blick über die Landschaft",
        es: "AMARA Zaid: terraza privada con vistas al campo",
        nl: "AMARA Zaid: privéterras met uitzicht over het landschap",
        sv: "AMARA Zaid: privat terrass med utsikt över landskapet"
      },
      caption: {
        en: "Private terrace overlooking the countryside",
        de: "Private Terrasse mit Blick über die Landschaft",
        es: "Terraza privada con vistas al campo",
        nl: "Privéterras met uitzicht over het landschap",
        sv: "Privat terrass med utsikt över landskapet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-17',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-terraza-4.jpg',
      alt: {
        en: "AMARA Zaid: outdoor dining table on the private terrace",
        de: "AMARA Zaid: Esstisch im Freien auf der privaten Terrasse",
        es: "AMARA Zaid: mesa de comedor al aire libre en la terraza privada",
        nl: "AMARA Zaid: eettafel buiten op het privéterras",
        sv: "AMARA Zaid: matbord utomhus på den privata terrassen"
      },
      caption: {
        en: "Outdoor dining table on the private terrace",
        de: "Esstisch im Freien auf der privaten Terrasse",
        es: "Mesa de comedor al aire libre en la terraza privada",
        nl: "Eettafel buiten op het privéterras",
        sv: "Matbord utomhus på den privata terrassen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-18',
      src: '/images/amara-zaid/cara-rural-frigiliana-amara-said-terraza-6.jpg',
      alt: {
        en: "AMARA Zaid: entrance from the apartment onto the private terrace",
        de: "AMARA Zaid: Ausgang vom Apartment auf die private Terrasse",
        es: "AMARA Zaid: salida del apartamento a la terraza privada",
        nl: "AMARA Zaid: uitgang van het appartement naar het privéterras",
        sv: "AMARA Zaid: utgång från lägenheten till den privata terrassen"
      },
      caption: {
        en: "Entrance from the apartment onto the private terrace",
        de: "Ausgang vom Apartment auf die private Terrasse",
        es: "Salida del apartamento a la terraza privada",
        nl: "Uitgang van het appartement naar het privéterras",
        sv: "Utgång från lägenheten till den privata terrassen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-19',
      src: '/images/amara-insta-facebook/casa-amara-frigiliana-zaid-ducha-exterior.jpg',
      alt: {
        en: "AMARA Zaid: outdoor shower with handmade tiles",
        de: "AMARA Zaid: Außendusche mit handgefertigten Fliesen",
        es: "AMARA Zaid: ducha exterior con azulejos artesanales",
        nl: "AMARA Zaid: buitendouche met handgemaakte tegels",
        sv: "AMARA Zaid: utedusch med handgjorda kakelplattor"
      },
      caption: {
        en: "Outdoor shower with handmade tiles",
        de: "Außendusche mit handgefertigten Fliesen",
        es: "Ducha exterior con azulejos artesanales",
        nl: "Buitendouche met handgemaakte tegels",
        sv: "Utedusch med handgjorda kakelplattor"
      }
    },
    {
      role: 'gallery',
      id: 'photo-20',
      src: '/images/amara-insta-facebook/casa-amara-frigiliana-zaid-ducha-exterior-ii.jpg',
      alt: {
        en: "AMARA Zaid: outdoor shower with handmade tiles",
        de: "AMARA Zaid: Außendusche mit handgefertigten Fliesen",
        es: "AMARA Zaid: ducha exterior con azulejos artesanales",
        nl: "AMARA Zaid: buitendouche met handgemaakte tegels",
        sv: "AMARA Zaid: utedusch med handgjorda kakelplattor"
      },
      caption: {
        en: "Turquoise tiles beneath the rain shower",
        de: "Türkisfarbene Fliesen unter der Regendusche",
        es: "Azulejos turquesa bajo la ducha de lluvia",
        nl: "Turquoise tegels onder de regendouche",
        sv: "Turkosa plattor under takduschen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-21',
      src: '/images/amara-insta-facebook/casa-amara-frigiliana-zaid-ducha-exterior-iii.jpg',
      alt: {
        en: "AMARA Zaid: outdoor shower with handmade tiles",
        de: "AMARA Zaid: Außendusche mit handgefertigten Fliesen",
        es: "AMARA Zaid: ducha exterior con azulejos artesanales",
        nl: "AMARA Zaid: buitendouche met handgemaakte tegels",
        sv: "AMARA Zaid: utedusch med handgjorda kakelplattor"
      },
      caption: {
        en: "Brick and ceramic tiles by the terrace shower",
        de: "Ziegel und Keramik an der Terrassendusche",
        es: "Ladrillo y cerámica junto a la ducha de la terraza",
        nl: "Baksteen en keramiek bij de terrasdouche",
        sv: "Tegel och keramik vid terrassduschen"
      }
    }
  ]
});
