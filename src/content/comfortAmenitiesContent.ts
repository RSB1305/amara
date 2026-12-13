import type { LocalizedText } from '../types/content';
import type { LinkToken } from '../lib/linkResolver';
import type { AmaraAuthoringSeo, AmaraLanguage } from '../types/seo';
import { buildPublicRoutePath } from '../lib/publicRouteManifest.mjs';
import { trustLabels } from './trustLabels';
import {
  formatVacationRentalPriceRange,
  vacationRentalEntities,
  type VacationRentalAmenityFeature,
  type VacationRentalBed,
  type VacationRentalEntity
} from './vacationRentalEntities';

const languages: AmaraLanguage[] = ['en', 'de', 'es', 'nl', 'sv'];
type NavEntry = { token: LinkToken; label: string };
type PropertySpecs = {
  license: string;
  maxOccupancy: LocalizedText;
  bed?: string;
  beds?: LocalizedText;
  interiorArea?: string;
  exteriorArea?: string;
  price: LocalizedText;
  accessNote: LocalizedText;
  parking?: LocalizedText;
  pets: LocalizedText;
  pool?: LocalizedText;
  view: LocalizedText;
  outdoor?: LocalizedText;
  sunLoungers?: LocalizedText;
  hammock?: LocalizedText;
  outdoorShower?: LocalizedText;
  kitchen: LocalizedText;
  washingMachine?: LocalizedText;
  pelletStove?: LocalizedText;
  fireplace?: LocalizedText;
  shower?: LocalizedText;
  bathroomUnderfloorHeating?: LocalizedText;
  airCon: LocalizedText;
};
type PropertyEntry = {
  id: string;
  name: string;
  href: string;
  specs: PropertySpecs;
};

export const comfortAmenitiesNav: {
  brandLabel: LocalizedText;
  ctaLabel: LocalizedText;
} = {
  brandLabel: {
    en: 'Guest Guide',
    de: 'Gästeguide',
    es: 'Guía para huéspedes',
    nl: 'Gastgids',
    sv: 'Gästguide'
  },
  ctaLabel: trustLabels.book
};

export const comfortAmenitiesEditorial = {
  hero: {
    eyebrow: {
      en: 'Comfort for your time together',
      de: 'Komfort für eure gemeinsame Auszeit',
      es: 'Comodidad para vuestra escapada en pareja',
      nl: 'Comfort voor jullie tijd samen',
      sv: 'Komfort för er tid tillsammans'
    },
    title: {
      en: 'Comfort & amenities',
      de: 'Komfort & Ausstattung',
      es: 'Comodidad y equipamiento',
      nl: 'Comfort & voorzieningen',
      sv: 'Komfort och utrustning'
    },
    lead: {
      en: 'A big bed for a lie-in, a double shower with room for two, a private terrace with a hammock or an evening by the fire. Each of our stays has its own details. Find out what’s included at each AMARA hideaway.',
      de: 'Ein großes Bett zum Ausschlafen, eine Doppeldusche mit Platz für zwei, eine private Terrasse mit Hängematte oder ein gemütlicher Abend am Kamin. Unsere Unterkünfte haben ganz unterschiedliche Besonderheiten. Hier findet ihr die Ausstattung jedes einzelnen AMARA Hideaways.',
      es: 'Una cama grande para dormir un poco más, una ducha doble con espacio para dos, una terraza privada con hamaca o una velada junto a la chimenea. Cada alojamiento tiene sus propios detalles. Aquí podéis ver qué hay en cada refugio de AMARA.',
      nl: 'Een groot bed om uit te slapen, een dubbele douche voor twee, een privéterras met hangmat of een gezellige avond bij de haard. Elk verblijf heeft zijn eigen bijzonderheden. Hier vinden jullie de voorzieningen van elk AMARA-verblijf.',
      sv: 'En stor säng för sovmorgon, en dubbeldusch med plats för två, en egen terrass med hängmatta eller en kväll vid brasan. Våra boenden har alla sina egna detaljer. Här ser ni vad som finns på varje AMARA-boende.'
    }
  },
  highlightsTitle: {
    en: 'The little things that make a stay feel good',
    de: 'Die kleinen und großen Dinge, die euren Aufenthalt schön machen.',
    es: 'Los detalles que hacen agradable vuestra estancia',
    nl: 'Kleine en grote dingen die jullie verblijf fijn maken',
    sv: 'Små och stora detaljer som gör vistelsen fin'
  },
  inventoryTitle: {
    en: 'Amenities in all six stays',
    de: 'Die Ausstattung unserer sechs Unterkünfte im Detail',
    es: 'El equipamiento de nuestros seis alojamientos en detalle',
    nl: 'De voorzieningen van onze zes verblijven in detail',
    sv: 'Utrustningen i våra sex boenden i detalj'
  },
  inventoryLink: {
    en: 'See the amenities by stay',
    de: 'Ausstattung nach Unterkunft ansehen',
    es: 'Ver el equipamiento por alojamiento',
    nl: 'Bekijk de voorzieningen per verblijf',
    sv: 'Se utrustningen per boende'
  },
  highlights: [
    {
      id: 'beds',
      propertyName: 'AMARA Playa',
      title: {
        en: 'Time for a lie-in', de: 'Ausschlafen und wohlfühlen', es: 'Dormir sin prisas',
        nl: 'Uitslapen en ontspannen', sv: 'Sovmorgon och utrymme'
      },
      copy: {
        en: 'Enjoy a little more room for a lie-in in the 180 × 200 cm bed at Zaid or the spacious 200 × 200 cm bed at Playa.',
        de: 'Bei Zaid schlaft ihr in einem 180 × 200 cm großen Bett, bei Playa in einem besonders großzügigen 200 × 200 cm großen Bett. Da könnt ihr euch morgens noch einmal umdrehen.',
        es: 'En Zaid tenéis una cama de 180 × 200 cm y en Playa una aún más amplia, de 200 × 200 cm. Hay espacio de sobra para remolonear un rato más.',
        nl: 'Bij Zaid slapen jullie in een bed van 180 × 200 cm en bij Playa in een ruim bed van 200 × 200 cm. Genoeg plek om je ’s ochtends nog eens om te draaien.',
        sv: 'I Zaid väntar en säng på 180 × 200 cm och i Playa en extra rymlig säng på 200 × 200 cm. Gott om plats för att vända sig om och ligga kvar en stund.'
      }
    },
    {
      id: 'bathrooms',
      propertyName: 'AMARA Zaid',
      title: {
        en: 'Bathrooms with thoughtful details', de: 'Besondere Badezimmer', es: 'Baños con detalles especiales',
        nl: 'Bijzondere badkamers', sv: 'Badrum med omtänksamma detaljer'
      },
      copy: {
        en: 'Lounis and Zaid have double rain showers. In all four Casa AMARA stays, a rain shower and a warm bathroom floor make getting ready a pleasure.',
        de: 'Lounis und Zaid haben eine doppelte Regendusche. In allen vier Unterkünften von Casa AMARA erwarten euch Regenduschen und angenehm warme Badezimmerböden.',
        es: 'Lounis y Zaid tienen ducha doble de lluvia. En los cuatro alojamientos de Casa AMARA hay duchas de lluvia y suelo radiante en el baño.',
        nl: 'Lounis en Zaid hebben een dubbele regendouche. In alle vier de verblijven van Casa AMARA vinden jullie een regendouche en een aangenaam warme badkamervloer.',
        sv: 'Lounis och Zaid har dubbla regnduschar. I alla fyra boenden i Casa AMARA väntar regndusch och skön golvvärme i badrummet.'
      }
    },
    {
      id: 'terraces',
      propertyName: 'AMARA Maha',
      title: {
        en: 'Your own place outdoors', de: 'Euer Platz unter freiem Himmel', es: 'Vuestro rincón al aire libre',
        nl: 'Jullie plekje in de buitenlucht', sv: 'Er egen plats under bar himmel'
      },
      copy: {
        en: 'Lounis, Zaid and Maha each have a private terrace with a hammock, two sun loungers and an outdoor shower. At Maha you can cook together in the outdoor kitchen.',
        de: 'Lounis, Zaid und Maha haben jeweils eine private Terrasse mit Hängematte, zwei Liegen und Außendusche. Bei Maha könnt ihr in eurer Außenküche gemeinsam kochen.',
        es: 'Lounis, Zaid y Maha tienen cada uno una terraza privada con hamaca, dos tumbonas y ducha exterior. En Maha también podéis cocinar juntos en la cocina exterior.',
        nl: 'Lounis, Zaid en Maha hebben elk een privéterras met hangmat, twee ligbedden en een buitendouche. Bij Maha kunnen jullie samen koken in de buitenkeuken.',
        sv: 'Lounis, Zaid och Maha har varsin privat terrass med hängmatta, två solstolar och utedusch. I Maha kan ni dessutom laga mat tillsammans i uteköket.'
      }
    },
    {
      id: 'warm-evenings',
      propertyName: 'AMARA Maha',
      title: {
        en: 'Cosy evenings', de: 'Gemütliche Abende', es: 'Veladas acogedoras',
        nl: 'Gezellige avonden', sv: 'Mysiga kvällar'
      },
      copy: {
        en: 'In the cooler months, settle in by the pellet stove at Lounis, Zaid or Maha. At Family & Surf, you have a fireplace and a view of the Atlantic.',
        de: 'In der kühleren Jahreszeit könnt ihr euch in Lounis, Zaid und Maha am Pelletofen gemütlich machen. Bei Family & Surf erwarten euch ein Kamin und der Blick zum Atlantik.',
        es: 'Cuando refresca, podéis poneros cómodos junto a la estufa de pellets en Lounis, Zaid o Maha. En Family & Surf os esperan una chimenea y vistas al Atlántico.',
        nl: 'In de koelere maanden maken jullie het gezellig bij de pelletkachel in Lounis, Zaid of Maha. Bij Family & Surf hebben jullie een open haard en uitzicht op de Atlantische Oceaan.',
        sv: 'Under de svalare månaderna kan ni mysa vid pelletskaminen i Lounis, Zaid och Maha. I Family & Surf väntar en öppen spis och utsikt mot Atlanten.'
      }
    }
  ]
} satisfies {
  hero: { eyebrow: LocalizedText; title: LocalizedText; lead: LocalizedText };
  highlightsTitle: LocalizedText;
  inventoryTitle: LocalizedText;
  inventoryLink: LocalizedText;
  highlights: { id: string; propertyName: string; title: LocalizedText; copy: LocalizedText }[];
};

export const comfortAmenitiesCopy: Record<
  AmaraLanguage,
  {
    trustLinks: NavEntry[];
    hero: {
      ctaAbout: string;
      ctaReviews: string;
    };
    sections: {
      inventoryAria: string;
    };
    inventory: {
      directBooking: string;
      labels: {
        license: string;
        maxOccupancy: string;
        bed: string;
        beds: string;
        interiorArea: string;
        interiorExteriorArea: string;
        price: string;
        accessNote: string;
        parking: string;
        pets: string;
        view: string;
        outdoor: string;
        sunLoungers: string;
        hammock: string;
        outdoorShower: string;
        kitchen: string;
        washingMachine: string;
        pelletStove: string;
        fireplace: string;
        shower: string;
        bathroomUnderfloorHeating: string;
        pool: string;
        airCon: string;
      };
    };
    noteTitle: string;
    noteText: string;
  }
> = {
  en: {
    trustLinks: [
      { token: 'about', label: trustLabels.about.en },
      { token: 'reviews_hub', label: trustLabels.reviews_hub.en },
      { token: 'direct_booking_benefits', label: trustLabels.direct_booking_benefits.en }
    ],
    hero: {
      ctaAbout: trustLabels.about.en,
      ctaReviews: trustLabels.reviews_hub.en
    },
    sections: {
      inventoryAria: 'Inventory list'
    },
    inventory: {
      directBooking: trustLabels.book.en,
      labels: {
        license: 'Tourist Registration Number',
        maxOccupancy: 'Max occupancy',
        bed: 'Bed',
        beds: 'Beds',
        interiorArea: 'Interior space',
        interiorExteriorArea: 'Interior / outdoor space',
        price: 'Price per night',
        accessNote: 'Access note',
        parking: 'Parking',
        pets: 'Pets',
        view: 'View',
        outdoor: 'Outdoor',
        sunLoungers: 'Sun Loungers',
        hammock: 'Hammock',
        outdoorShower: 'Outdoor Shower',
        kitchen: 'Kitchen',
        washingMachine: 'Washing Machine',
        pelletStove: 'Pellet Stove',
        fireplace: 'Fireplace',
        shower: 'Shower',
        bathroomUnderfloorHeating: 'Bathroom underfloor heating',
        pool: 'Pool',
        airCon: 'Air Con'
      }
    },
    noteTitle: 'Note:',
    noteText: 'Seasonal price ranges are indicative. The final price and minimum stay are shown when you book.'
  },
  de: {
    trustLinks: [
      { token: 'about', label: trustLabels.about.de },
      { token: 'reviews_hub', label: trustLabels.reviews_hub.de },
      { token: 'direct_booking_benefits', label: trustLabels.direct_booking_benefits.de }
    ],
    hero: {
      ctaAbout: trustLabels.about.de,
      ctaReviews: trustLabels.reviews_hub.de
    },
    sections: {
      inventoryAria: 'Inventarliste'
    },
    inventory: {
      directBooking: trustLabels.book.de,
      labels: {
        license: 'Touristische Registrierungsnummer',
        maxOccupancy: 'Maximale Belegung',
        bed: 'Bett',
        beds: 'Betten',
        interiorArea: 'Innenfläche',
        interiorExteriorArea: 'Innenfläche / Außenfläche',
        price: 'Preis pro Nacht',
        accessNote: 'Zugang',
        parking: 'Parken',
        pets: 'Haustiere',
        view: 'Ausblick',
        outdoor: 'Außenbereich',
        sunLoungers: 'Sonnenliegen',
        hammock: 'Hängematte',
        outdoorShower: 'Außendusche',
        kitchen: 'Küche',
        washingMachine: 'Waschmaschine',
        pelletStove: 'Pelletofen',
        fireplace: 'Kamin',
        shower: 'Dusche',
        bathroomUnderfloorHeating: 'Fußbodenheizung im Bad',
        pool: 'Pool',
        airCon: 'Klimaanlage'
      }
    },
    noteTitle: 'Hinweis:',
    noteText: 'Die saisonalen Preisspannen dienen zur Orientierung. Den endgültigen Preis und Mindestaufenthalt seht ihr bei der Buchung.'
  },
  es: {
    trustLinks: [
      { token: 'about', label: trustLabels.about.es },
      { token: 'reviews_hub', label: trustLabels.reviews_hub.es },
      { token: 'direct_booking_benefits', label: trustLabels.direct_booking_benefits.es }
    ],
    hero: {
      ctaAbout: trustLabels.about.es,
      ctaReviews: trustLabels.reviews_hub.es
    },
    sections: {
      inventoryAria: 'Lista de inventario'
    },
    inventory: {
      directBooking: trustLabels.book.es,
      labels: {
        license: 'Número de Registro Turístico',
        maxOccupancy: 'Ocupación máxima',
        bed: 'Cama',
        beds: 'Camas',
        interiorArea: 'Superficie interior',
        interiorExteriorArea: 'Superficie interior / exterior',
        price: 'Precio por noche',
        accessNote: 'Acceso',
        parking: 'Aparcamiento',
        pets: 'Mascotas',
        view: 'Vistas',
        outdoor: 'Exterior',
        sunLoungers: 'Tumbonas',
        hammock: 'Hamaca',
        outdoorShower: 'Ducha exterior',
        kitchen: 'Cocina',
        washingMachine: 'Lavadora',
        pelletStove: 'Estufa de pellets',
        fireplace: 'Chimenea',
        shower: 'Ducha',
        bathroomUnderfloorHeating: 'Suelo radiante en el baño',
        pool: 'Piscina',
        airCon: 'Aire acondicionado'
      }
    },
    noteTitle: 'Nota:',
    noteText: 'Los precios por temporada son orientativos. El precio final y la estancia mínima se muestran al reservar.'
  },
  nl: {
    trustLinks: [
      { token: 'about', label: trustLabels.about.nl },
      { token: 'reviews_hub', label: trustLabels.reviews_hub.nl },
      { token: 'direct_booking_benefits', label: trustLabels.direct_booking_benefits.nl }
    ],
    hero: {
      ctaAbout: trustLabels.about.nl,
      ctaReviews: trustLabels.reviews_hub.nl
    },
    sections: {
      inventoryAria: 'Inventarislijst'
    },
    inventory: {
      directBooking: trustLabels.book.nl,
      labels: {
        license: 'Toeristisch registratienummer',
        maxOccupancy: 'Maximale bezetting',
        bed: 'Bed',
        beds: 'Bedden',
        interiorArea: 'Binnenoppervlakte',
        interiorExteriorArea: 'Binnenoppervlakte / buitenoppervlakte',
        price: 'Prijs per nacht',
        accessNote: 'Toegang',
        parking: 'Parkeren',
        pets: 'Huisdieren',
        view: 'Uitzicht',
        outdoor: 'Buitenruimte',
        sunLoungers: 'Ligbedden',
        hammock: 'Hangmat',
        outdoorShower: 'Buitendouche',
        kitchen: 'Keuken',
        washingMachine: 'Wasmachine',
        pelletStove: 'Pelletkachel',
        fireplace: 'Open haard',
        shower: 'Douche',
        bathroomUnderfloorHeating: 'Vloerverwarming in de badkamer',
        pool: 'Zwembad',
        airCon: 'Airconditioning'
      }
    },
    noteTitle: 'Let op:',
    noteText: 'De seizoensprijzen zijn indicatief. De definitieve prijs en minimale verblijfsduur zien jullie tijdens het boeken.'
  },
  sv: {
    trustLinks: [
      { token: 'about', label: trustLabels.about.sv },
      { token: 'reviews_hub', label: trustLabels.reviews_hub.sv },
      { token: 'direct_booking_benefits', label: trustLabels.direct_booking_benefits.sv }
    ],
    hero: {
      ctaAbout: trustLabels.about.sv,
      ctaReviews: trustLabels.reviews_hub.sv
    },
    sections: {
      inventoryAria: 'Inventarielista'
    },
    inventory: {
      directBooking: trustLabels.book.sv,
      labels: {
        license: 'Registreringsnummer för turistboende',
        maxOccupancy: 'Max antal gäster',
        bed: 'Säng',
        beds: 'Sängar',
        interiorArea: 'Inomhusyta',
        interiorExteriorArea: 'Inomhusyta / utomhusyta',
        price: 'Pris per natt',
        accessNote: 'Åtkomst',
        parking: 'Parkering',
        pets: 'Husdjur',
        view: 'Utsikt',
        outdoor: 'Utomhus',
        sunLoungers: 'Solstolar',
        hammock: 'Hängmatta',
        outdoorShower: 'Utomhusdusch',
        kitchen: 'Kök',
        washingMachine: 'Tvättmaskin',
        pelletStove: 'Pelletskamin',
        fireplace: 'Eldstad',
        shower: 'Dusch',
        bathroomUnderfloorHeating: 'Golvvärme i badrummet',
        pool: 'Pool',
        airCon: 'Luftkonditionering'
      }
    },
    noteTitle: 'Observera:',
    noteText: 'Säsongspriserna är vägledande. Slutpriset och minsta antal nätter visas vid bokning.'
  }
};


export const comfortAmenitiesSeo: AmaraAuthoringSeo = {
  version: '2026-03-25-amara-comfort-amenities-restored',
  pageType: 'C',
  entityKey: 'amara-brand',
  languages: {
    en: {
      title: 'Amenities & Stay Details',
      description:
        'Compare amenities, occupancy, access, seasonal price ranges and key stay details for AMARA accommodations in Frigiliana, Nerja and Tarifa.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    de: {
      title: 'Ausstattung & Aufenthaltsdetails',
      description:
        'Vergleicht Ausstattung, Belegung, Zugang, saisonale Preisspannen und wichtige Details der AMARA-Unterkünfte in Frigiliana, Nerja und Tarifa.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    es: {
      title: 'Equipamiento y detalles de la estancia',
      description:
        'Comparad equipamiento, ocupación, acceso, precios orientativos y datos clave de los alojamientos AMARA en Frigiliana, Nerja y Tarifa.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    nl: {
      title: 'Voorzieningen & verblijfsdetails',
      description:
        'Vergelijk voorzieningen, bezetting, toegang, seizoensprijzen en belangrijke verblijfsdetails voor AMARA in Frigiliana, Nerja en Tarifa.',
      robots: 'index, follow',
      canonical: 'auto'
    },
    sv: {
      title: 'Bekvämligheter & boendedetaljer',
      description:
        'Jämför bekvämligheter, antal gäster, tillgänglighet, säsongspriser och viktiga boendedetaljer för AMARA i Frigiliana, Nerja och Tarifa.',
      robots: 'index, follow',
      canonical: 'auto'
    }
  },
  ogImage: '/images/hero-frigiliana.jpg'
};

export const comfortAmenitiesFooterLabels = {
  amenities: trustLabels.amenities,
  faq_general: trustLabels.faq_general,
  instagram: {
    en: 'Instagram',
    de: 'Instagram',
    es: 'Instagram',
    nl: 'Instagram',
    sv: 'Instagram'
  }
} as const;

const localizedYes: LocalizedText = {
  en: 'Yes',
  de: 'Ja',
  es: 'Sí',
  nl: 'Ja',
  sv: 'Ja'
};

const localizedSharedPool: LocalizedText = {
  en: 'Shared pool',
  de: 'Gemeinschaftspool',
  es: 'Piscina comunitaria',
  nl: 'Gedeeld zwembad',
  sv: 'Gemensam pool'
};

const localizedPrivatePatioAndTerrace: LocalizedText = {
  en: 'Private patio & private terrace',
  de: 'Privater Patio & private Terrasse',
  es: 'Patio privado y terraza privada',
  nl: 'Privépatio en privéterras',
  sv: 'Privat uteplats och privat terrass'
};

const localizedReservedParking: LocalizedText = {
  en: 'Reserved underground parking space included',
  de: 'Reservierter Tiefgaragenstellplatz inklusive',
  es: 'Plaza de aparcamiento subterránea reservada incluida',
  nl: 'Gereserveerde ondergrondse parkeerplaats inbegrepen',
  sv: 'Reserverad garageplats under mark ingår'
};

const localizedCoolingAndHeating: LocalizedText = {
  en: 'Cooling & heating',
  de: 'Kühlen & Heizen',
  es: 'Frío y calor',
  nl: 'Koelen & verwarmen',
  sv: 'Kyla & värme'
};

const localizedRainShower: LocalizedText = {
  en: 'Rain Shower',
  de: 'Regendusche',
  es: 'Ducha de lluvia',
  nl: 'Regendouche',
  sv: 'Regndusch'
};

const localizedDoubleRainShower: LocalizedText = {
  en: 'Double Shower / Rain Shower',
  de: 'Doppeldusche / Regendusche',
  es: 'Ducha doble / Ducha de lluvia',
  nl: 'Dubbele douche / Regendouche',
  sv: 'Dubbeldusch / Regndusch'
};

const bunkBedLabel: LocalizedText = {
  en: 'bunk bed',
  de: 'Etagenbett',
  es: 'litera',
  nl: 'stapelbed',
  sv: 'våningssäng'
};

function amenityValue(
  rental: VacationRentalEntity,
  name: string
): VacationRentalAmenityFeature['value'] | undefined {
  return rental.amenityFeatures.find((feature) => feature.name === name)?.value;
}

function hasAmenity(rental: VacationRentalEntity, name: string): boolean {
  return amenityValue(rental, name) === true;
}

function localizeGuestCount(count: number): LocalizedText {
  return {
    en: `${count} ${count === 1 ? 'guest' : 'guests'}`,
    de: `${count} ${count === 1 ? 'Gast' : 'Gäste'}`,
    es: `${count} ${count === 1 ? 'huésped' : 'huéspedes'}`,
    nl: `${count} ${count === 1 ? 'gast' : 'gasten'}`,
    sv: `${count} ${count === 1 ? 'gäst' : 'gäster'}`
  };
}

function normalizeBedSize(label: string): string {
  return label.replace(/\s+x\s+/i, '×');
}

function localizeBeds(beds: VacationRentalBed[]): LocalizedText {
  return Object.fromEntries(
    languages.map((lang) => [
      lang,
      beds.map((bed) => (
        bed.label === 'Bunk bed'
          ? bunkBedLabel[lang]
          : normalizeBedSize(bed.label)
      )).join(' + ')
    ])
  ) as LocalizedText;
}

function buildComfortProperty(rental: VacationRentalEntity): PropertyEntry {
  const bedSummary = localizeBeds(rental.bed);
  const privatePatioAndTerrace =
    hasAmenity(rental, 'privatePatio') && hasAmenity(rental, 'privateTerrace');
  const parking = amenityValue(rental, 'parkingType') === 'ReservedUndergroundIncluded'
    ? localizedReservedParking
    : undefined;
  const sunLoungers = amenityValue(rental, 'sunLoungers');
  const shower = hasAmenity(rental, 'doubleRainShower')
    ? localizedDoubleRainShower
    : hasAmenity(rental, 'rainShower')
      ? localizedRainShower
      : undefined;

  return {
    id: rental.propertyId,
    name: `${rental.name}, ${rental.city}`,
    href: buildPublicRoutePath(rental.slug, 'es'),
    specs: {
      license: rental.license,
      maxOccupancy: localizeGuestCount(rental.occupancy),
      ...(rental.bed.length === 1
        ? { bed: bedSummary.en }
        : { beds: bedSummary }),
      ...(rental.interiorAreaSqm ? { interiorArea: `${rental.interiorAreaSqm} m²` } : {}),
      ...(rental.exteriorAreaSqm ? { exteriorArea: `${rental.exteriorAreaSqm} m²` } : {}),
      price: Object.fromEntries(
        languages.map((lang) => [
          lang,
          formatVacationRentalPriceRange(rental.pricing, lang, 'symbol')
        ])
      ) as LocalizedText,
      accessNote: rental.accessNote,
      ...(parking ? { parking } : {}),
      pets: rental.petsNote,
      ...(hasAmenity(rental, 'pool') ? { pool: localizedSharedPool } : {}),
      view: rental.viewNote,
      outdoor: privatePatioAndTerrace
        ? localizedPrivatePatioAndTerrace
        : rental.outdoorNote,
      ...(typeof sunLoungers === 'string'
        ? { sunLoungers: Object.fromEntries(languages.map((lang) => [lang, sunLoungers])) as LocalizedText }
        : {}),
      ...(hasAmenity(rental, 'hammock') ? { hammock: localizedYes } : {}),
      ...(hasAmenity(rental, 'outdoorShower') ? { outdoorShower: localizedYes } : {}),
      kitchen: rental.kitchenNote,
      ...(hasAmenity(rental, 'washingMachine') ? { washingMachine: localizedYes } : {}),
      ...(hasAmenity(rental, 'pelletStove') ? { pelletStove: localizedYes } : {}),
      ...(hasAmenity(rental, 'fireplace') ? { fireplace: localizedYes } : {}),
      ...(shower ? { shower } : {}),
      ...(rental.bathroomUnderfloorHeating
        ? { bathroomUnderfloorHeating: localizedYes }
        : {}),
      airCon: localizedCoolingAndHeating
    }
  };
}

export const comfortAmenitiesProperties: PropertyEntry[] =
  vacationRentalEntities.map(buildComfortProperty);
