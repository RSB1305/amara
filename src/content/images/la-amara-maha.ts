import { defineRouteImages } from '../../lib/images/routeImageContract';

/**
 * AMARA Maha: the card photograph that identifies the stay everywhere, then the gallery in listing order.
 * The first eight gallery entries are the visible listing set and the VacationRental JSON-LD image set;
 * they must include at least one bedroom, one bathroom and one common-area photograph.
 */
export const laAmaraMahaImages = defineRouteImages({
  routeKey: 'la-amara-maha',
  images: [
    {
      role: 'card',
      src: '/images/amara-maha/29-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha apartment with large terrace in Frigiliana",
        de: "AMARA Maha Apartment mit großer Terrasse in Frigiliana",
        es: "Apartamento AMARA Maha con gran terraza en Frigiliana",
        nl: "AMARA Maha appartement met groot terras in Frigiliana",
        sv: "AMARA Maha lägenhet med stor terrass i Frigiliana"
      }
    },
    {
      role: 'gallery',
      id: 'photo-01',
      src: '/images/amara-maha/29-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: shaded seating area on the private terrace",
        de: "AMARA Maha: beschatteter Sitzbereich auf der privaten Terrasse",
        es: "AMARA Maha: zona de estar con sombra en la terraza privada",
        nl: "AMARA Maha: beschutte zithoek op het privéterras",
        sv: "AMARA Maha: skuggad sittgrupp på den privata terrassen"
      },
      caption: {
        en: "The sofa beneath the shade sail",
        de: "Die Sofaecke unter dem Sonnensegel",
        es: "El sofá bajo el toldo de vela",
        nl: "De zithoek onder het schaduwdoek",
        sv: "Soffhörnan under solseglet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-02',
      src: '/images/amara-maha/30-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: outdoor dining table on the private terrace",
        de: "AMARA Maha: Esstisch im Freien auf der privaten Terrasse",
        es: "AMARA Maha: mesa de comedor al aire libre en la terraza privada",
        nl: "AMARA Maha: eettafel buiten op het privéterras",
        sv: "AMARA Maha: matbord utomhus på den privata terrassen"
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
      id: 'photo-03',
      src: '/images/amara-maha/31-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: whitewashed steps and plants on the terrace",
        de: "AMARA Maha: weiß getünchte Stufen und Pflanzen auf der Terrasse",
        es: "AMARA Maha: escalones encalados y plantas en la terraza",
        nl: "AMARA Maha: witgekalkte treden en planten op het terras",
        sv: "AMARA Maha: vitkalkade trappsteg och växter på terrassen"
      },
      caption: {
        en: "Whitewashed steps and plants on the terrace",
        de: "Weiß getünchte Stufen und Pflanzen auf der Terrasse",
        es: "Escalones encalados y plantas en la terraza",
        nl: "Witgekalkte treden en planten op het terras",
        sv: "Vitkalkade trappsteg och växter på terrassen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-04',
      src: '/images/amara-maha/35-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: shaded seating area on the private terrace",
        de: "AMARA Maha: beschatteter Sitzbereich auf der privaten Terrasse",
        es: "AMARA Maha: zona de estar con sombra en la terraza privada",
        nl: "AMARA Maha: beschutte zithoek op het privéterras",
        sv: "AMARA Maha: skuggad sittgrupp på den privata terrassen"
      },
      caption: {
        en: "From the sofa towards the terrace door",
        de: "Blick vom Sofa zur Terrassentür",
        es: "Desde el sofá hacia la puerta de la terraza",
        nl: "Van de bank naar de terrasdeur",
        sv: "Från soffan mot terrassdörren"
      }
    },
    {
      role: 'gallery',
      id: 'photo-05',
      src: '/images/amara-maha/38-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: open apartment with sleeping and living areas",
        de: "AMARA Maha: offenes Apartment mit Schlaf- und Wohnbereich",
        es: "AMARA Maha: apartamento diáfano con zona de descanso y salón",
        nl: "AMARA Maha: open appartement met slaap- en woongedeelte",
        sv: "AMARA Maha: öppen lägenhet med sov- och vardagsdel"
      },
      caption: {
        en: "Open apartment with sleeping and living areas",
        de: "Offenes Apartment mit Schlaf- und Wohnbereich",
        es: "Apartamento diáfano con zona de descanso y salón",
        nl: "Open appartement met slaap- en woongedeelte",
        sv: "Öppen lägenhet med sov- och vardagsdel"
      }
    },
    {
      role: 'gallery',
      id: 'photo-06',
      src: '/images/amara-maha/40-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: washbasin and mirror in the bathroom",
        de: "AMARA Maha: Waschbecken und Spiegel im Badezimmer",
        es: "AMARA Maha: lavabo y espejo en el baño",
        nl: "AMARA Maha: wastafel en spiegel in de badkamer",
        sv: "AMARA Maha: handfat och spegel i badrummet"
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
      id: 'photo-07',
      src: '/images/amara-maha/42-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: compact seating area with cushions",
        de: "AMARA Maha: kompakter Sitzbereich mit Kissen",
        es: "AMARA Maha: zona de estar compacta con cojines",
        nl: "AMARA Maha: compacte zithoek met kussens",
        sv: "AMARA Maha: kompakt sittgrupp med kuddar"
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
      id: 'photo-08',
      src: '/images/amara-maha/91-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha – The hills seen from the terrace",
        de: "AMARA Maha – Blick von der Terrasse auf die Hügel",
        es: "AMARA Maha – Las colinas vistas desde la terraza",
        nl: "AMARA Maha – Uitzicht op de heuvels vanaf het terras",
        sv: "AMARA Maha – Kullarna sedda från terrassen"
      },
      caption: {
        en: "The hills seen from the terrace",
        de: "Blick von der Terrasse auf die Hügel",
        es: "Las colinas vistas desde la terraza",
        nl: "Uitzicht op de heuvels vanaf het terras",
        sv: "Kullarna sedda från terrassen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-09',
      src: '/images/amara-maha/32-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: outdoor kitchen on the private terrace",
        de: "AMARA Maha: Außenküche auf der privaten Terrasse",
        es: "AMARA Maha: cocina exterior en la terraza privada",
        nl: "AMARA Maha: buitenkeuken op het privéterras",
        sv: "AMARA Maha: utekök på den privata terrassen"
      },
      caption: {
        en: "Outdoor kitchen on the private terrace",
        de: "Außenküche auf der privaten Terrasse",
        es: "Cocina exterior en la terraza privada",
        nl: "Buitenkeuken op het privéterras",
        sv: "Utekök på den privata terrassen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-10',
      src: '/images/amara-maha/33-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: shaded seating area on the private terrace",
        de: "AMARA Maha: beschatteter Sitzbereich auf der privaten Terrasse",
        es: "AMARA Maha: zona de estar con sombra en la terraza privada",
        nl: "AMARA Maha: beschutte zithoek op het privéterras",
        sv: "AMARA Maha: skuggad sittgrupp på den privata terrassen"
      },
      caption: {
        en: "Built-in seating and a dining area outdoors",
        de: "Sitzbank und Essplatz im Freien",
        es: "Banco de obra y comedor al aire libre",
        nl: "Vaste bank en eethoek buiten",
        sv: "Fast sittbänk och matplats utomhus"
      }
    },
    {
      role: 'gallery',
      id: 'photo-11',
      src: '/images/amara-maha/34-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: wide view across the large private terrace",
        de: "AMARA Maha: weiter Blick über die große private Terrasse",
        es: "AMARA Maha: vista amplia de la gran terraza privada",
        nl: "AMARA Maha: ruim zicht over het grote privéterras",
        sv: "AMARA Maha: vid vy över den stora privata terrassen"
      },
      caption: {
        en: "Wide view across the large private terrace",
        de: "Weiter Blick über die große private Terrasse",
        es: "Vista amplia de la gran terraza privada",
        nl: "Ruim zicht over het grote privéterras",
        sv: "Vid vy över den stora privata terrassen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-12',
      src: '/images/amara-maha/36-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: bright double bedroom",
        de: "AMARA Maha: helles Doppelzimmer",
        es: "AMARA Maha: dormitorio doble luminoso",
        nl: "AMARA Maha: lichte tweepersoonsslaapkamer",
        sv: "AMARA Maha: ljust dubbelrum"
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
      id: 'photo-13',
      src: '/images/amara-maha/37-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: living area with flat-screen TV",
        de: "AMARA Maha: Wohnbereich mit Flachbildfernseher",
        es: "AMARA Maha: zona de estar con televisor de pantalla plana",
        nl: "AMARA Maha: zithoek met flatscreen-tv",
        sv: "AMARA Maha: vardagsdel med platt-TV"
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
      id: 'photo-14',
      src: '/images/amara-maha/39-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: view into the bathroom through historic wooden doors",
        de: "AMARA Maha: Blick durch historische Holztüren ins Badezimmer",
        es: "AMARA Maha: vista del baño a través de puertas históricas de madera",
        nl: "AMARA Maha: zicht op de badkamer door historische houten deuren",
        sv: "AMARA Maha: vy in i badrummet genom historiska trädörrar"
      },
      caption: {
        en: "View into the bathroom through historic wooden doors",
        de: "Blick durch historische Holztüren ins Badezimmer",
        es: "Vista del baño a través de puertas históricas de madera",
        nl: "Zicht op de badkamer door historische houten deuren",
        sv: "Vy in i badrummet genom historiska trädörrar"
      }
    },
    {
      role: 'gallery',
      id: 'photo-15',
      src: '/images/amara-maha/41-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha – Open wardrobe beside the kitchenette",
        de: "AMARA Maha – Offene Garderobe neben der Küchenzeile",
        es: "AMARA Maha – Armario abierto junto a la cocina",
        nl: "AMARA Maha – Open kledingkast naast het keukenblok",
        sv: "AMARA Maha – Öppen garderob intill pentryt"
      },
      caption: {
        en: "Open wardrobe beside the kitchenette",
        de: "Offene Garderobe neben der Küchenzeile",
        es: "Armario abierto junto a la cocina",
        nl: "Open kledingkast naast het keukenblok",
        sv: "Öppen garderob intill pentryt"
      }
    },
    {
      role: 'gallery',
      id: 'photo-16',
      src: '/images/amara-maha/43-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha – The indoor kitchen with hob and sink",
        de: "AMARA Maha – Die Küchenzeile mit Kochfeld und Spüle",
        es: "AMARA Maha – La cocina interior con placa y fregadero",
        nl: "AMARA Maha – De binnenkeuken met kookplaat en spoelbak",
        sv: "AMARA Maha – Köket inomhus med spishäll och diskho"
      },
      caption: {
        en: "The indoor kitchen with hob and sink",
        de: "Die Küchenzeile mit Kochfeld und Spüle",
        es: "La cocina interior con placa y fregadero",
        nl: "De binnenkeuken met kookplaat en spoelbak",
        sv: "Köket inomhus med spishäll och diskho"
      }
    },
    {
      role: 'gallery',
      id: 'photo-17',
      src: '/images/amara-maha/44-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: compact seating area with cushions",
        de: "AMARA Maha: kompakter Sitzbereich mit Kissen",
        es: "AMARA Maha: zona de estar compacta con cojines",
        nl: "AMARA Maha: compacte zithoek met kussens",
        sv: "AMARA Maha: kompakt sittgrupp med kuddar"
      },
      caption: {
        en: "The gallery wall above the bench",
        de: "Die Bilderwand über der Sitzbank",
        es: "Los cuadros sobre el banco",
        nl: "De fotowand boven de bank",
        sv: "Tavelväggen ovanför bänken"
      }
    },
    {
      role: 'gallery',
      id: 'photo-18',
      src: '/images/amara-maha/45-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: fully equipped kitchen",
        de: "AMARA Maha: voll ausgestattete Küche",
        es: "AMARA Maha: cocina completamente equipada",
        nl: "AMARA Maha: volledig uitgeruste keuken",
        sv: "AMARA Maha: fullt utrustat kök"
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
      id: 'photo-19',
      src: '/images/amara-maha/46-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: interior stairs between the apartment levels",
        de: "AMARA Maha: Innentreppe zwischen den Ebenen des Apartments",
        es: "AMARA Maha: escalera interior entre los niveles del apartamento",
        nl: "AMARA Maha: binnentrap tussen de verdiepingen van het appartement",
        sv: "AMARA Maha: inomhustrappa mellan lägenhetens våningsplan"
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
      id: 'photo-20',
      src: '/images/amara-maha/88-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: hammock on the private terrace",
        de: "AMARA Maha: Hängematte auf der privaten Terrasse",
        es: "AMARA Maha: hamaca en la terraza privada",
        nl: "AMARA Maha: hangmat op het privéterras",
        sv: "AMARA Maha: hängmatta på den privata terrassen"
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
      id: 'photo-21',
      src: '/images/amara-maha/109-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: entrance from the apartment onto the private terrace",
        de: "AMARA Maha: Ausgang vom Apartment auf die private Terrasse",
        es: "AMARA Maha: salida del apartamento a la terraza privada",
        nl: "AMARA Maha: uitgang van het appartement naar het privéterras",
        sv: "AMARA Maha: utgång från lägenheten till den privata terrassen"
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
      id: 'photo-22',
      src: '/images/amara-maha/111-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: historic wooden entrance door",
        de: "AMARA Maha: historische Eingangstür aus Holz",
        es: "AMARA Maha: puerta de entrada histórica de madera",
        nl: "AMARA Maha: historische houten voordeur",
        sv: "AMARA Maha: historisk entrédörr i trä"
      },
      caption: {
        en: "Historic wooden entrance door",
        de: "Historische Eingangstür aus Holz",
        es: "Puerta de entrada histórica de madera",
        nl: "Historische houten voordeur",
        sv: "Historisk entrédörr i trä"
      }
    },
    {
      role: 'gallery',
      id: 'photo-23',
      src: '/images/amara-maha/112-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Maha: sink and worktop in the outdoor kitchen",
        de: "AMARA Maha: Spüle und Arbeitsfläche der Außenküche",
        es: "AMARA Maha: fregadero y encimera de la cocina exterior",
        nl: "AMARA Maha: spoelbak en werkblad van de buitenkeuken",
        sv: "AMARA Maha: diskho och arbetsbänk i uteköket"
      },
      caption: {
        en: "Sink and worktop in the outdoor kitchen",
        de: "Spüle und Arbeitsfläche der Außenküche",
        es: "Fregadero y encimera de la cocina exterior",
        nl: "Spoelbak en werkblad van de buitenkeuken",
        sv: "Diskho och arbetsbänk i uteköket"
      }
    },
    {
      role: 'gallery',
      id: 'photo-24',
      src: '/images/amara-insta-facebook/casa-amara-frigiliana-maha-chimenea.jpg',
      alt: {
        en: "AMARA Maha: pellet stove and flue in the apartment",
        de: "AMARA Maha: Pelletofen mit Rauchrohr im Apartment",
        es: "AMARA Maha: estufa de pellets y conducto en el apartamento",
        nl: "AMARA Maha: pelletkachel met rookkanaal in het appartement",
        sv: "AMARA Maha: pelletskamin med rökrör i lägenheten"
      },
      caption: {
        en: "Pellet stove and flue in the apartment",
        de: "Pelletofen mit Rauchrohr im Apartment",
        es: "Estufa de pellets y conducto en el apartamento",
        nl: "Pelletkachel met rookkanaal in het appartement",
        sv: "Pelletskamin med rökrör i lägenheten"
      }
    }
  ]
});
