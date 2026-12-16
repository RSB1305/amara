import { defineRouteImages } from '../../lib/images/routeImageContract';

/**
 * AMARA Lounis: the card photograph that identifies the stay everywhere, then the gallery in listing order.
 * The first eight gallery entries are the visible listing set and the VacationRental JSON-LD image set;
 * they must include at least one bedroom, one bathroom and one common-area photograph.
 */
export const laAmaraLounisImages = defineRouteImages({
  routeKey: 'la-amara-lounis',
  images: [
    {
      role: 'card',
      src: '/images/amara-lounis/15-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis historic apartment in Frigiliana",
        de: "AMARA Lounis historisches Apartment in Frigiliana",
        es: "Apartamento histórico AMARA Lounis en Frigiliana",
        nl: "AMARA Lounis historisch appartement in Frigiliana",
        sv: "AMARA Lounis historisk lägenhet i Frigiliana"
      }
    },
    {
      role: 'gallery',
      id: 'photo-01',
      src: '/images/amara-lounis/104-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: chairs in the sheltered historic patio",
        de: "AMARA Lounis: Sitzplätze im geschützten historischen Patio",
        es: "AMARA Lounis: sillas en el patio histórico resguardado",
        nl: "AMARA Lounis: stoelen op de beschutte historische patio",
        sv: "AMARA Lounis: stolar på den skyddade historiska uteplatsen"
      },
      caption: {
        en: "A seat by the green patio door",
        de: "Der Sitzplatz neben der grünen Patiotür",
        es: "Un asiento junto a la puerta verde del patio",
        nl: "Een zitplek bij de groene patiodeur",
        sv: "En sittplats vid den gröna dörren till innergården"
      }
    },
    {
      role: 'gallery',
      id: 'photo-02',
      src: '/images/amara-lounis/09-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: bathroom with a spacious glass shower",
        de: "AMARA Lounis: Badezimmer mit großzügiger Glasdusche",
        es: "AMARA Lounis: baño con amplia ducha acristalada",
        nl: "AMARA Lounis: badkamer met ruime glazen douche",
        sv: "AMARA Lounis: badrum med rymlig glasdusch"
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
      id: 'photo-03',
      src: '/images/amara-lounis/15-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: outdoor dining table on the private terrace",
        de: "AMARA Lounis: Esstisch im Freien auf der privaten Terrasse",
        es: "AMARA Lounis: mesa de comedor al aire libre en la terraza privada",
        nl: "AMARA Lounis: eettafel buiten op het privéterras",
        sv: "AMARA Lounis: matbord utomhus på den privata terrassen"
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
      id: 'photo-04',
      src: '/images/amara-lounis/17-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: chairs in the sheltered historic patio",
        de: "AMARA Lounis: Sitzplätze im geschützten historischen Patio",
        es: "AMARA Lounis: sillas en el patio histórico resguardado",
        nl: "AMARA Lounis: stoelen op de beschutte historische patio",
        sv: "AMARA Lounis: stolar på den skyddade historiska uteplatsen"
      },
      caption: {
        en: "Chairs in the sheltered historic patio",
        de: "Sitzplätze im geschützten historischen Patio",
        es: "Sillas en el patio histórico resguardado",
        nl: "Stoelen op de beschutte historische patio",
        sv: "Stolar på den skyddade historiska uteplatsen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-05',
      src: '/images/amara-lounis/18-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: whitewashed entrance hall with exposed brick",
        de: "AMARA Lounis: weiß getünchter Eingangsbereich mit freigelegtem Ziegel",
        es: "AMARA Lounis: entrada encalada con ladrillo visto",
        nl: "AMARA Lounis: witgekalkte entree met zichtbare baksteen",
        sv: "AMARA Lounis: vitkalkad entré med synligt tegel"
      },
      caption: {
        en: "Whitewashed entrance hall with exposed brick",
        de: "Weiß getünchter Eingangsbereich mit freigelegtem Ziegel",
        es: "Entrada encalada con ladrillo visto",
        nl: "Witgekalkte entree met zichtbare baksteen",
        sv: "Vitkalkad entré med synligt tegel"
      }
    },
    {
      role: 'gallery',
      id: 'photo-06',
      src: '/images/amara-lounis/20-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: built-in bench with cushions",
        de: "AMARA Lounis: eingebaute Sitzbank mit Kissen",
        es: "AMARA Lounis: banco de obra con cojines",
        nl: "AMARA Lounis: ingebouwde zitbank met kussens",
        sv: "AMARA Lounis: inbyggd sittbänk med kuddar"
      },
      caption: {
        en: "Built-in bench with cushions",
        de: "Eingebaute Sitzbank mit Kissen",
        es: "Banco de obra con cojines",
        nl: "Ingebouwde zitbank met kussens",
        sv: "Inbyggd sittbänk med kuddar"
      }
    },
    {
      role: 'gallery',
      id: 'photo-07',
      src: '/images/amara-lounis/21-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis – Sleeping area with a TV and a small desk",
        de: "AMARA Lounis – Schlafbereich mit Fernseher und kleinem Schreibtisch",
        es: "AMARA Lounis – Zona de descanso con televisor y escritorio",
        nl: "AMARA Lounis – Slaapgedeelte met tv en een klein bureau",
        sv: "AMARA Lounis – Sovdel med tv och ett litet skrivbord"
      },
      caption: {
        en: "Sleeping area with a TV and a small desk",
        de: "Schlafbereich mit Fernseher und kleinem Schreibtisch",
        es: "Zona de descanso con televisor y escritorio",
        nl: "Slaapgedeelte met tv en een klein bureau",
        sv: "Sovdel med tv och ett litet skrivbord"
      }
    },
    {
      role: 'gallery',
      id: 'photo-08',
      src: '/images/amara-lounis/28-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: private terrace overlooking the countryside",
        de: "AMARA Lounis: private Terrasse mit Blick über die Landschaft",
        es: "AMARA Lounis: terraza privada con vistas al campo",
        nl: "AMARA Lounis: privéterras met uitzicht over het landschap",
        sv: "AMARA Lounis: privat terrass med utsikt över landskapet"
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
      id: 'photo-09',
      src: '/images/amara-lounis/01-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis – The double bed beneath two framed prints",
        de: "AMARA Lounis – Das Doppelbett unter zwei gerahmten Bildern",
        es: "AMARA Lounis – La cama doble bajo dos cuadros",
        nl: "AMARA Lounis – Het tweepersoonsbed met twee ingelijste prenten erboven",
        sv: "AMARA Lounis – Dubbelsängen under två inramade tavlor"
      },
      caption: {
        en: "The double bed beneath two framed prints",
        de: "Das Doppelbett unter zwei gerahmten Bildern",
        es: "La cama doble bajo dos cuadros",
        nl: "Het tweepersoonsbed met twee ingelijste prenten erboven",
        sv: "Dubbelsängen under två inramade tavlor"
      }
    },
    {
      role: 'gallery',
      id: 'photo-10',
      src: '/images/amara-lounis/04-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: washbasin and mirror in the bathroom",
        de: "AMARA Lounis: Waschbecken und Spiegel im Badezimmer",
        es: "AMARA Lounis: lavabo y espejo en el baño",
        nl: "AMARA Lounis: wastafel en spiegel in de badkamer",
        sv: "AMARA Lounis: handfat och spegel i badrummet"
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
      id: 'photo-11',
      src: '/images/amara-lounis/05-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis – Through the open door to the patio table",
        de: "AMARA Lounis – Durch die offene Tür zum Tisch im Patio",
        es: "AMARA Lounis – La mesa del patio a través de la puerta abierta",
        nl: "AMARA Lounis – De tafel op de patio door de open deur",
        sv: "AMARA Lounis – Bordet på innergården genom den öppna dörren"
      },
      caption: {
        en: "Through the open door to the patio table",
        de: "Durch die offene Tür zum Tisch im Patio",
        es: "La mesa del patio a través de la puerta abierta",
        nl: "De tafel op de patio door de open deur",
        sv: "Bordet på innergården genom den öppna dörren"
      }
    },
    {
      role: 'gallery',
      id: 'photo-12',
      src: '/images/amara-lounis/10-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: fully equipped kitchen",
        de: "AMARA Lounis: voll ausgestattete Küche",
        es: "AMARA Lounis: cocina completamente equipada",
        nl: "AMARA Lounis: volledig uitgeruste keuken",
        sv: "AMARA Lounis: fullt utrustat kök"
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
      src: '/images/amara-lounis/11-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: dining table in the sheltered patio",
        de: "AMARA Lounis: Esstisch im geschützten Patio",
        es: "AMARA Lounis: mesa de comedor en el patio resguardado",
        nl: "AMARA Lounis: eettafel op de beschutte patio",
        sv: "AMARA Lounis: matbord på den skyddade uteplatsen"
      },
      caption: {
        en: "The table set in the courtyard",
        de: "Der gedeckte Tisch im Patio",
        es: "La mesa puesta en el patio",
        nl: "De gedekte tafel op de patio",
        sv: "Det dukade bordet på innergården"
      }
    },
    {
      role: 'gallery',
      id: 'photo-14',
      src: '/images/amara-lounis/12-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: private terrace with views towards the sea",
        de: "AMARA Lounis: private Terrasse mit Blick in Richtung Meer",
        es: "AMARA Lounis: terraza privada con vistas hacia el mar",
        nl: "AMARA Lounis: privéterras met uitzicht richting zee",
        sv: "AMARA Lounis: privat terrass med utsikt mot havet"
      },
      caption: {
        en: "Private terrace with views towards the sea",
        de: "Private Terrasse mit Blick in Richtung Meer",
        es: "Terraza privada con vistas hacia el mar",
        nl: "Privéterras met uitzicht richting zee",
        sv: "Privat terrass med utsikt mot havet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-15',
      src: '/images/amara-lounis/13-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: dining area with table and chairs",
        de: "AMARA Lounis: Essbereich mit Tisch und Stühlen",
        es: "AMARA Lounis: comedor con mesa y sillas",
        nl: "AMARA Lounis: eethoek met tafel en stoelen",
        sv: "AMARA Lounis: matplats med bord och stolar"
      },
      caption: {
        en: "The table by the small wall fountain",
        de: "Der Tisch neben dem kleinen Wandbrunnen",
        es: "La mesa junto a la fuente de pared",
        nl: "De tafel bij de muurfontein",
        sv: "Bordet vid den lilla väggfontänen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-16',
      src: '/images/amara-lounis/14-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: fully equipped kitchen",
        de: "AMARA Lounis: voll ausgestattete Küche",
        es: "AMARA Lounis: cocina completamente equipada",
        nl: "AMARA Lounis: volledig uitgeruste keuken",
        sv: "AMARA Lounis: fullt utrustat kök"
      },
      caption: {
        en: "The kitchen beneath the brick arch",
        de: "Die Küchenzeile unter dem Ziegelbogen",
        es: "La cocina bajo el arco de ladrillo",
        nl: "Het keukenblok onder de bakstenen boog",
        sv: "Köket under tegelvalvet"
      }
    },
    {
      role: 'gallery',
      id: 'photo-17',
      src: '/images/amara-lounis/16-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: open kitchen with breakfast bar",
        de: "AMARA Lounis: offene Küche mit Frühstückstheke",
        es: "AMARA Lounis: cocina abierta con barra de desayuno",
        nl: "AMARA Lounis: open keuken met ontbijtbar",
        sv: "AMARA Lounis: öppet kök med frukostbar"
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
      id: 'photo-18',
      src: '/images/amara-lounis/19-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: shaded seating area on the private terrace",
        de: "AMARA Lounis: beschatteter Sitzbereich auf der privaten Terrasse",
        es: "AMARA Lounis: zona de estar con sombra en la terraza privada",
        nl: "AMARA Lounis: beschutte zithoek op het privéterras",
        sv: "AMARA Lounis: skuggad sittgrupp på den privata terrassen"
      },
      caption: {
        en: "Shaded seating area on the private terrace",
        de: "Beschatteter Sitzbereich auf der privaten Terrasse",
        es: "Zona de estar con sombra en la terraza privada",
        nl: "Beschutte zithoek op het privéterras",
        sv: "Skuggad sittgrupp på den privata terrassen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-19',
      src: '/images/amara-lounis/22-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: shaded seating area on the private terrace",
        de: "AMARA Lounis: beschatteter Sitzbereich auf der privaten Terrasse",
        es: "AMARA Lounis: zona de estar con sombra en la terraza privada",
        nl: "AMARA Lounis: beschutte zithoek op het privéterras",
        sv: "AMARA Lounis: skuggad sittgrupp på den privata terrassen"
      },
      caption: {
        en: "The round terrace table overlooking the palms",
        de: "Der runde Terrassentisch mit Blick auf die Palmen",
        es: "La mesa redonda de la terraza con vistas a las palmeras",
        nl: "De ronde terrastafel met uitzicht op de palmen",
        sv: "Det runda terrassbordet med utsikt mot palmerna"
      }
    },
    {
      role: 'gallery',
      id: 'photo-20',
      src: '/images/amara-lounis/23-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: private terrace overlooking the countryside",
        de: "AMARA Lounis: private Terrasse mit Blick über die Landschaft",
        es: "AMARA Lounis: terraza privada con vistas al campo",
        nl: "AMARA Lounis: privéterras met uitzicht over het landschap",
        sv: "AMARA Lounis: privat terrass med utsikt över landskapet"
      },
      caption: {
        en: "The hammock beneath the reed canopy",
        de: "Die Hängematte unter dem Schilfdach",
        es: "La hamaca bajo el cañizo",
        nl: "De hangmat onder het rieten afdak",
        sv: "Hängmattan under vasstaket"
      }
    },
    {
      role: 'gallery',
      id: 'photo-21',
      src: '/images/amara-lounis/25-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: bright double bedroom",
        de: "AMARA Lounis: helles Doppelzimmer",
        es: "AMARA Lounis: dormitorio doble luminoso",
        nl: "AMARA Lounis: lichte tweepersoonsslaapkamer",
        sv: "AMARA Lounis: ljust dubbelrum"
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
      id: 'photo-22',
      src: '/images/amara-lounis/26-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis: outdoor dining table on the private terrace",
        de: "AMARA Lounis: Esstisch im Freien auf der privaten Terrasse",
        es: "AMARA Lounis: mesa de comedor al aire libre en la terraza privada",
        nl: "AMARA Lounis: eettafel buiten op het privéterras",
        sv: "AMARA Lounis: matbord utomhus på den privata terrassen"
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
      id: 'photo-23',
      src: '/images/amara-lounis/110-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Lounis – An exposed brick arch inside the apartment",
        de: "AMARA Lounis – Ein freigelegter Ziegelbogen im Innenraum",
        es: "AMARA Lounis – Un arco de ladrillo visto en el interior",
        nl: "AMARA Lounis – Een zichtbare bakstenen boog in het appartement",
        sv: "AMARA Lounis – Ett frilagt tegelvalv i lägenheten"
      },
      caption: {
        en: "An exposed brick arch inside the apartment",
        de: "Ein freigelegter Ziegelbogen im Innenraum",
        es: "Un arco de ladrillo visto en el interior",
        nl: "Een zichtbare bakstenen boog in het appartement",
        sv: "Ett frilagt tegelvalv i lägenheten"
      }
    },
    {
      role: 'gallery',
      id: 'photo-24',
      src: '/images/amara-insta-facebook/casa-amara-frigiliana-lounis-ducha-exterior.jpg',
      alt: {
        en: "AMARA Lounis – The outdoor shower on the whitewashed terrace",
        de: "AMARA Lounis – Die Außendusche auf der weißen Terrasse",
        es: "AMARA Lounis – La ducha exterior en la terraza encalada",
        nl: "AMARA Lounis – De buitendouche op het witgekalkte terras",
        sv: "AMARA Lounis – Uteduschen på den vitkalkade terrassen"
      },
      caption: {
        en: "The outdoor shower on the whitewashed terrace",
        de: "Die Außendusche auf der weißen Terrasse",
        es: "La ducha exterior en la terraza encalada",
        nl: "De buitendouche op het witgekalkte terras",
        sv: "Uteduschen på den vitkalkade terrassen"
      }
    }
  ]
});
