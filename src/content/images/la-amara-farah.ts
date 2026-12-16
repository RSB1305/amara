import { defineRouteImages } from '../../lib/images/routeImageContract';

/**
 * AMARA Farah: the card photograph that identifies the stay everywhere, then the gallery in listing order.
 * The first eight gallery entries are the visible listing set and the VacationRental JSON-LD image set;
 * they must include at least one bedroom, one bathroom and one common-area photograph.
 */
export const laAmaraFarahImages = defineRouteImages({
  routeKey: 'la-amara-farah',
  images: [
    {
      role: 'card',
      src: '/images/amara-farah/67-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Farah self-contained boutique suite in Frigiliana",
        de: "Abgeschlossene Boutique-Suite AMARA Farah in Frigiliana",
        es: "Suite boutique independiente AMARA Farah en Frigiliana",
        nl: "Zelfstandige boutique-suite AMARA Farah in Frigiliana",
        sv: "Självständig boutique-svit AMARA Farah i Frigiliana"
      }
    },
    {
      role: 'gallery',
      id: 'photo-01',
      src: '/images/amara-farah/67-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Farah: bright double bedroom",
        de: "AMARA Farah: helles Doppelzimmer",
        es: "AMARA Farah: dormitorio doble luminoso",
        nl: "AMARA Farah: lichte tweepersoonsslaapkamer",
        sv: "AMARA Farah: ljust dubbelrum"
      },
      caption: {
        en: "Double bed and gallery wall in the suite",
        de: "Doppelbett und Bilderwand in der Suite",
        es: "Cama doble y pared de cuadros en la suite",
        nl: "Tweepersoonsbed en fotowand in de suite",
        sv: "Dubbelsäng och tavelvägg i sviten"
      }
    },
    {
      role: 'gallery',
      id: 'photo-02',
      src: '/images/amara-farah/65-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Farah: washbasin and mirror in the bathroom",
        de: "AMARA Farah: Waschbecken und Spiegel im Badezimmer",
        es: "AMARA Farah: lavabo y espejo en el baño",
        nl: "AMARA Farah: wastafel en spiegel in de badkamer",
        sv: "AMARA Farah: handfat och spegel i badrummet"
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
      id: 'photo-03',
      src: '/images/amara-farah/66-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Farah: bright double bedroom",
        de: "AMARA Farah: helles Doppelzimmer",
        es: "AMARA Farah: dormitorio doble luminoso",
        nl: "AMARA Farah: lichte tweepersoonsslaapkamer",
        sv: "AMARA Farah: ljust dubbelrum"
      },
      caption: {
        en: "The green door seen from the bed",
        de: "Blick vom Bett zur grünen Tür",
        es: "La puerta verde vista desde la cama",
        nl: "De groene deur gezien vanaf het bed",
        sv: "Den gröna dörren sedd från sängen"
      }
    },
    {
      role: 'gallery',
      id: 'photo-04',
      src: '/images/amara-farah/68-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Farah: bathroom with a walk-in shower",
        de: "AMARA Farah: Badezimmer mit bodengleicher Dusche",
        es: "AMARA Farah: baño con ducha a ras de suelo",
        nl: "AMARA Farah: badkamer met inloopdouche",
        sv: "AMARA Farah: badrum med dusch utan tröskel"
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
      id: 'photo-05',
      src: '/images/amara-farah/69-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Farah: tea kitchen with worktop, refrigerator and coffee maker",
        de: "AMARA Farah: Teeküche mit Arbeitsfläche, Kühlschrank und Kaffeemaschine",
        es: "AMARA Farah: zona de café y té con encimera, frigorífico y cafetera",
        nl: "AMARA Farah: kleine kitchenette met werkblad, koelkast en koffiezetapparaat",
        sv: "AMARA Farah: pentry med arbetsbänk, kylskåp och kaffebryggare"
      },
      caption: {
        en: "Tea kitchen with worktop, refrigerator and coffee maker",
        de: "Teeküche mit Arbeitsfläche, Kühlschrank und Kaffeemaschine",
        es: "Zona de café y té con encimera, frigorífico y cafetera",
        nl: "Kleine kitchenette met werkblad, koelkast en koffiezetapparaat",
        sv: "Pentry med arbetsbänk, kylskåp och kaffebryggare"
      }
    },
    {
      role: 'gallery',
      id: 'photo-06',
      src: '/images/amara-farah/72-amara-frigiliana.jpg',
      alt: {
        en: "AMARA Farah: bright double bedroom",
        de: "AMARA Farah: helles Doppelzimmer",
        es: "AMARA Farah: dormitorio doble luminoso",
        nl: "AMARA Farah: lichte tweepersoonsslaapkamer",
        sv: "AMARA Farah: ljust dubbelrum"
      },
      caption: {
        en: "The wooden door framed by exposed brick",
        de: "Die Holztür zwischen freigelegten Ziegeln",
        es: "La puerta de madera entre ladrillos vistos",
        nl: "De houten deur tussen de bakstenen muren",
        sv: "Trädörren mellan synliga tegelväggar"
      }
    },
    {
      role: 'gallery',
      id: 'photo-07',
      src: '/images/amara-entrada/casa-amara-frigiliana-entrada.jpg',
      alt: {
        en: "AMARA Farah: whitewashed entrance hall with exposed brick",
        de: "AMARA Farah: weiß getünchter Eingangsbereich mit freigelegtem Ziegel",
        es: "AMARA Farah: entrada encalada con ladrillo visto",
        nl: "AMARA Farah: witgekalkte entree met zichtbare baksteen",
        sv: "AMARA Farah: vitkalkad entré med synligt tegel"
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
      id: 'photo-08',
      src: '/images/amara-insta-facebook/casa-amara-frigiliana-bonita-purta-de-madeira-farah.jpg',
      alt: {
        en: "AMARA Farah: historic wooden entrance door",
        de: "AMARA Farah: historische Eingangstür aus Holz",
        es: "AMARA Farah: puerta de entrada histórica de madera",
        nl: "AMARA Farah: historische houten voordeur",
        sv: "AMARA Farah: historisk entrédörr i trä"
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
      id: 'photo-09',
      src: '/images/amara-entrada/casa-amara-frigiliana-entrada-ii.jpg',
      alt: {
        en: "AMARA Farah: whitewashed entrance hall with exposed brick",
        de: "AMARA Farah: weiß getünchter Eingangsbereich mit freigelegtem Ziegel",
        es: "AMARA Farah: entrada encalada con ladrillo visto",
        nl: "AMARA Farah: witgekalkte entree met zichtbare baksteen",
        sv: "AMARA Farah: vitkalkad entré med synligt tegel"
      },
      caption: {
        en: "From the entrance to the tiled steps",
        de: "Vom Eingang zur gefliesten Treppe",
        es: "Desde la entrada hacia la escalera de azulejos",
        nl: "Van de ingang naar de betegelde trap",
        sv: "Från entrén till den kaklade trappan"
      }
    },
    {
      role: 'gallery',
      id: 'photo-10',
      src: '/images/amara-entrada/casa-amara-frigiliana-entrada-iii.jpg',
      alt: {
        en: "AMARA Farah: whitewashed entrance hall with exposed brick",
        de: "AMARA Farah: weiß getünchter Eingangsbereich mit freigelegtem Ziegel",
        es: "AMARA Farah: entrada encalada con ladrillo visto",
        nl: "AMARA Farah: witgekalkte entree met zichtbare baksteen",
        sv: "AMARA Farah: vitkalkad entré med synligt tegel"
      },
      caption: {
        en: "The lit alcove in the entrance hall",
        de: "Die beleuchtete Nische im Eingangsbereich",
        es: "La hornacina iluminada de la entrada",
        nl: "De verlichte nis in de hal",
        sv: "Den upplysta nischen i entrén"
      }
    },
    {
      role: 'gallery',
      id: 'photo-11',
      src: '/images/amara-entrada/casa-amara-frigiliana-fuerra-ii.jpg',
      alt: {
        en: "AMARA Farah: whitewashed Casa AMARA facade in Frigiliana old town",
        de: "AMARA Farah: weiß getünchte Fassade der Casa AMARA in Frigilianas Altstadt",
        es: "AMARA Farah: fachada encalada de Casa AMARA en el casco antiguo de Frigiliana",
        nl: "AMARA Farah: witgekalkte gevel van Casa AMARA in de oude kern van Frigiliana",
        sv: "AMARA Farah: vitkalkad fasad på Casa AMARA i Frigilianas gamla stad"
      },
      caption: {
        en: "Whitewashed Casa AMARA facade in Frigiliana old town",
        de: "Weiß getünchte Fassade der Casa AMARA in Frigilianas Altstadt",
        es: "Fachada encalada de Casa AMARA en el casco antiguo de Frigiliana",
        nl: "Witgekalkte gevel van Casa AMARA in de oude kern van Frigiliana",
        sv: "Vitkalkad fasad på Casa AMARA i Frigilianas gamla stad"
      }
    },
    {
      role: 'gallery',
      id: 'photo-12',
      src: '/images/amara-entrada/casa-amara-frigiliana-fuerra.jpg',
      alt: {
        en: "AMARA Farah: Casa AMARA on a whitewashed old-town street",
        de: "AMARA Farah: Casa AMARA in einer weiß getünchten Altstadtgasse",
        es: "AMARA Farah: Casa AMARA en una calle encalada del casco antiguo",
        nl: "AMARA Farah: Casa AMARA in een witgekalkt straatje in de oude kern",
        sv: "AMARA Farah: Casa AMARA på en vitkalkad gata i gamla stan"
      },
      caption: {
        en: "Casa AMARA on a whitewashed old-town street",
        de: "Casa AMARA in einer weiß getünchten Altstadtgasse",
        es: "Casa AMARA en una calle encalada del casco antiguo",
        nl: "Casa AMARA in een witgekalkt straatje in de oude kern",
        sv: "Casa AMARA på en vitkalkad gata i gamla stan"
      }
    },
    {
      role: 'gallery',
      id: 'photo-13',
      src: '/images/amara-entrada/casa-amara-frigiliana-guia-de-claves-ii.jpg',
      alt: {
        en: "AMARA Farah: key safe for self check-in",
        de: "AMARA Farah: Schlüsseltresor für den Self Check-in",
        es: "AMARA Farah: caja de llaves para la entrada autónoma",
        nl: "AMARA Farah: sleutelkluis voor zelf inchecken",
        sv: "AMARA Farah: nyckelbox för självincheckning"
      },
      caption: {
        en: "Key safe for self check-in",
        de: "Schlüsseltresor für den Self Check-in",
        es: "Caja de llaves para la entrada autónoma",
        nl: "Sleutelkluis voor zelf inchecken",
        sv: "Nyckelbox för självincheckning"
      }
    },
    {
      role: 'gallery',
      id: 'photo-14',
      src: '/images/amara-entrada/casa-amara-frigiliana-guia-de-claves.jpg',
      alt: {
        en: "AMARA Farah: self check-in instructions beside the key safe",
        de: "AMARA Farah: Self-Check-in-Anleitung neben dem Schlüsseltresor",
        es: "AMARA Farah: instrucciones de entrada autónoma junto a la caja de llaves",
        nl: "AMARA Farah: instructies voor zelf inchecken naast de sleutelkluis",
        sv: "AMARA Farah: instruktioner för självincheckning intill nyckelboxen"
      },
      caption: {
        en: "Self check-in instructions beside the key safe",
        de: "Self-Check-in-Anleitung neben dem Schlüsseltresor",
        es: "Instrucciones de entrada autónoma junto a la caja de llaves",
        nl: "Instructies voor zelf inchecken naast de sleutelkluis",
        sv: "Instruktioner för självincheckning intill nyckelboxen"
      }
    }
  ]
});
