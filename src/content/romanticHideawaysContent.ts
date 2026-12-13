import type { VacationRentalToken } from './vacationRentalEntities';
import type { LocalizedText, LocalizedTextList } from '../types/content';

export const romanticHideawaysCopy = {
  heroEyebrow: {
    en: 'Six hideaways · Three destinations',
    de: 'Sechs Hideaways · Drei Reiseziele',
    es: 'Seis hideaways · Tres destinos',
    nl: 'Zes hideaways · Drie bestemmingen',
    sv: 'Sex hideaways · Tre resmål'
  },
  heroTitle: {
    en: 'AMARA stays in Andalusia',
    de: 'AMARA-Unterkünfte in Andalusien',
    es: 'Alojamientos AMARA en Andalucía',
    nl: 'AMARA-verblijven in Andalusië',
    sv: 'AMARA-boenden i Andalusien'
  },
  heroSubtitle: {
    en: 'Where would you love to spend time together?',
    de: 'Welcher Ort ist euer Lieblingsplatz für zwei?',
    es: '¿Cuál sería vuestro rincón favorito para dos?',
    nl: 'Waar zouden jullie het liefst samen verblijven?',
    sv: 'Vilken blir er favoritplats för två?'
  },
  heroIntro: {
    en: [
      'A cosy suite in the old town, an apartment with centuries-old walls, a private terrace overlooking the Mediterranean or sunset over the Atlantic.',
      'Our six stays in Frigiliana, Nerja and Tarifa each have a character of their own. Five are made for two, and Family & Surf has room for a small family too.'
    ],
    de: [
      'Eine gemütliche Suite mitten in der Altstadt, ein Apartment zwischen jahrhundertealten Mauern, eine private Terrasse mit Blick bis zum Mittelmeer oder ein Sonnenuntergang über dem Atlantik.',
      'Unsere sechs Unterkünfte in Frigiliana, Nerja und Tarifa haben ihren ganz eigenen Charakter. Fünf bieten Platz für euch zwei, Family & Surf auch für eine kleine Familie.'
    ],
    es: [
      'Una suite acogedora en pleno casco antiguo, un apartamento entre muros centenarios, una terraza privada con vistas hasta el Mediterráneo o un atardecer sobre el Atlántico.',
      'Nuestros seis alojamientos en Frigiliana, Nerja y Tarifa tienen personalidad propia. Cinco tienen espacio para vosotros dos y en Family & Surf también cabe una familia pequeña.'
    ],
    nl: [
      'Een knusse suite midden in de oude stad, een appartement tussen eeuwenoude muren, een privéterras met uitzicht tot aan de Middellandse Zee of een zonsondergang boven de Atlantische Oceaan.',
      'Onze zes verblijven in Frigiliana, Nerja en Tarifa hebben elk hun eigen karakter. Vijf bieden ruimte voor jullie twee. Bij Family & Surf is ook plek voor een klein gezin.'
    ],
    sv: [
      'En mysig svit mitt i gamla stan, en lägenhet mellan flera hundra år gamla murar, en egen terrass med utsikt ända till Medelhavet eller en solnedgång över Atlanten.',
      'Våra sex boenden i Frigiliana, Nerja och Tarifa har alla sin egen karaktär. Fem har plats för er två och Family & Surf rymmer även en liten familj.'
    ]
  },
  collectionTitle: {
    en: 'Our six Romantic Hideaways',
    de: 'Unsere sechs Romantic Hideaways',
    es: 'Nuestros seis Romantic Hideaways',
    nl: 'Onze zes Romantic Hideaways',
    sv: 'Våra sex Romantic Hideaways'
  },
  qualitiesLabel: {
    en: 'What makes it special',
    de: 'Besonders schön',
    es: 'Lo más especial',
    nl: 'Bijzonder fijn',
    sv: 'Extra fint'
  },
  practicalLabel: {
    en: 'Good to know',
    de: 'Gut zu wissen',
    es: 'Conviene saber',
    nl: 'Goed om te weten',
    sv: 'Bra att veta'
  },
  selectionTitle: {
    en: 'What makes your time away together special?',
    de: 'Was macht eure gemeinsame Auszeit besonders?',
    es: '¿Qué haría especial vuestra escapada en pareja?',
    nl: 'Wat maakt jullie tijd samen bijzonder?',
    sv: 'Vad gör er ledighet tillsammans extra fin?'
  },
  wishColumn: {
    en: 'What you’re looking forward to',
    de: 'Darauf freut ihr euch',
    es: 'Lo que os apetece',
    nl: 'Waar jullie naar uitkijken',
    sv: 'Det ni ser fram emot'
  },
  staysColumn: {
    en: 'Our hideaways to match',
    de: 'Unsere passenden Hideaways',
    es: 'Nuestros hideaways que encajan',
    nl: 'Onze hideaways die daarbij passen',
    sv: 'Våra hideaways som passar'
  },
  lounisAlt: {
    en: 'Old brick arch and exposed masonry inside AMARA Lounis in Frigiliana',
    de: 'Alter Backsteinbogen und freigelegtes Mauerwerk in AMARA Lounis in Frigiliana',
    es: 'Arco antiguo de ladrillo y mampostería vista en AMARA Lounis, Frigiliana',
    nl: 'Oude bakstenen boog en vrijgelegd metselwerk in AMARA Lounis in Frigiliana',
    sv: 'Gammalt tegelvalv och frilagt murverk i AMARA Lounis i Frigiliana'
  },
  sunsetAlt: {
    en: 'Sunset over the Atlantic from the private balcony at AMARA Family & Surf in Tarifa',
    de: 'Sonnenuntergang über dem Atlantik vom privaten Balkon von AMARA Family & Surf in Tarifa',
    es: 'Puesta de sol sobre el Atlántico desde el balcón privado de AMARA Family & Surf en Tarifa',
    nl: 'Zonsondergang boven de Atlantische Oceaan vanaf het privébalkon van AMARA Family & Surf in Tarifa',
    sv: 'Solnedgång över Atlanten från den privata balkongen på AMARA Family & Surf i Tarifa'
  }
} satisfies Record<string, LocalizedText | LocalizedTextList>;

export const romanticHideawayCards = {
  farah: {
    character: {
      en: 'Small, cosy and full of charm.',
      de: 'Klein, gemütlich und voller Charme.',
      es: 'Pequeña, acogedora y llena de encanto.',
      nl: 'Klein, knus en vol charme.',
      sv: 'Litet, mysigt och fullt av charm.'
    },
    description: {
      en: 'Our cosy suite sits in the heart of Frigiliana’s old town. After dinner out together, come back to a separate bedroom with a queen-size bed and a bathroom with a rain shower and underfloor heating.',
      de: 'Unsere gemütliche Suite mitten in Frigilianas Altstadt. Nach einem gemeinsamen Restaurantabend erwartet euch ein separates Schlafzimmer mit Queensize-Bett und ein Badezimmer mit Regendusche und Fußbodenheizung.',
      es: 'Nuestra suite acogedora está en pleno casco antiguo de Frigiliana. Después de cenar juntos fuera, os esperan un dormitorio independiente con cama queen size y un baño con ducha de lluvia y suelo radiante.',
      nl: 'Onze knusse suite ligt midden in de oude stad van Frigiliana. Na een avond samen uit eten hebben jullie hier een aparte slaapkamer met een queensize bed en een badkamer met regendouche en vloerverwarming.',
      sv: 'Vår mysiga svit ligger mitt i gamla stan i Frigiliana. Efter en middag ute tillsammans väntar ett separat sovrum med queen size-säng och ett badrum med regndusch och golvvärme.'
    },
    qualities: {
      en: 'A cosy feel, a historic old-town setting and a pleasantly warm bathroom floor.',
      de: 'Gemütlichkeit, historische Altstadtlage und ein angenehm warmer Badezimmerboden.',
      es: 'Ambiente acogedor, ubicación en el casco histórico y un suelo agradablemente cálido en el baño.',
      nl: 'Gezelligheid, een plek in de historische oude stad en een heerlijk warme badkamervloer.',
      sv: 'Mysig stämning, läget i historiska gamla stan och ett behagligt varmt badrumsgolv.'
    }
  },
  lounis: {
    character: {
      en: 'Stay within centuries-old walls.',
      de: 'Wohnen zwischen jahrhundertealten Mauern.',
      es: 'Entre muros centenarios.',
      nl: 'Logeren tussen eeuwenoude muren.',
      sv: 'Bo mellan flera hundra år gamla murar.'
    },
    description: {
      en: 'Historic masonry and original tiles give Lounis its distinctive character. With 70 m² indoors, a double shower and a private terrace with a hammock, there’s plenty of room for the two of you.',
      de: 'Historische Bausubstanz und erhaltene Originalfliesen geben Lounis seinen unverwechselbaren Charakter. Mit 70 m² Wohnfläche, einer Doppeldusche und einer privaten Terrasse mit Hängematte habt ihr viel Platz für euch zwei.',
      es: 'La estructura histórica y los azulejos originales que hemos conservado le dan a Lounis su carácter. Con 70 m² de interior, ducha doble y terraza privada con hamaca, tenéis espacio de sobra para los dos.',
      nl: 'Historisch metselwerk en bewaard gebleven originele tegels geven Lounis zijn eigen karakter. Met 70 m² binnenruimte, een dubbele douche en een privéterras met hangmat hebben jullie alle ruimte voor twee.',
      sv: 'Gammalt murverk och bevarat originalkakel ger Lounis sin egen karaktär. Med 70 m² boyta, en dubbeldusch och en privat terrass med hängmatta har ni gott om plats för två.'
    },
    qualities: {
      en: 'Andalusian tradition, historic architecture and room to spread out.',
      de: 'Andalusische Tradition, historische Architektur und großzügiges Wohnen.',
      es: 'Tradición andaluza, arquitectura histórica y mucho espacio.',
      nl: 'Andalusische traditie, historische architectuur en royaal wonen.',
      sv: 'Andalusisk tradition, historisk arkitektur och gott om utrymme.'
    }
  },
  zaid: {
    character: {
      en: 'Your own hideaway with a wonderful view.',
      de: 'Euer Rückzugsort mit traumhafter Aussicht.',
      es: 'Vuestro refugio con vistas de ensueño.',
      nl: 'Jullie eigen plekje met prachtig uitzicht.',
      sv: 'Ert eget krypin med härlig utsikt.'
    },
    description: {
      en: 'Settle into the hammock on your private terrace and look across the mango and avocado groves to the Mediterranean. Inside you’ll find a 180 cm-wide king-size bed and a double shower.',
      de: 'Entspannt in der Hängematte auf eurer privaten Terrasse und schaut über die Mango- und Avocadoplantagen bis zum Mittelmeer. Drinnen erwarten euch ein 180 cm breites Kingsize-Bett und eine Doppeldusche.',
      es: 'Relajaos en la hamaca de vuestra terraza privada y mirad más allá de los cultivos de mango y aguacate, hasta el Mediterráneo. Dentro os esperan una cama king size de 180 cm de ancho y una ducha doble.',
      nl: 'Kom tot rust in de hangmat op jullie privéterras en kijk over de mango- en avocadoplantages uit tot aan de Middellandse Zee. Binnen wacht een kingsize bed van 180 cm breed en een dubbele douche.',
      sv: 'Koppla av i hängmattan på er privata terrass och blicka ut över mango- och avokadoodlingarna ända till Medelhavet. Inne väntar en 180 cm bred king size-säng och en dubbeldusch.'
    },
    qualities: {
      en: 'A private terrace, a hammock, sea views and comfort for two.',
      de: 'Private Terrasse, Hängematte, Meerblick und Komfort für zwei.',
      es: 'Terraza privada, hamaca, vistas al mar y comodidad para dos.',
      nl: 'Een privéterras, een hangmat, uitzicht op zee en comfort voor twee.',
      sv: 'Privat terrass, hängmatta, havsutsikt och bekvämlighet för två.'
    }
  },
  maha: {
    character: {
      en: 'Life together in the open air.',
      de: 'Gemeinsam unter freiem Himmel leben.',
      es: 'Vivir juntos al aire libre.',
      nl: 'Samen buiten leven.',
      sv: 'Njut av livet tillsammans under bar himmel.'
    },
    description: {
      en: 'Linger over breakfast, cook together in the outdoor kitchen and spend long evenings outside. From your 64 m² private roof terrace you have the widest view at Casa AMARA.',
      de: 'Ausgiebig frühstücken, in der Außenküche gemeinsam kochen und lange Abende draußen verbringen. Auf eurer 64 m² großen privaten Dachterrasse genießt ihr den weitesten Ausblick in Casa AMARA.',
      es: 'Desayunad sin prisas, cocinad juntos en la cocina exterior y alargad las veladas fuera. Desde vuestra azotea privada de 64 m² tenéis las vistas más amplias de Casa AMARA.',
      nl: 'Uitgebreid ontbijten, samen koken in de buitenkeuken en lange avonden buiten doorbrengen. Vanaf jullie privé-dakterras van 64 m² hebben jullie het weidste uitzicht van Casa AMARA.',
      sv: 'Ät en lång frukost, laga mat tillsammans i uteköket och njut av långa kvällar ute. Från er privata takterrass på 64 m² har ni Casa AMARAs vidaste utsikt.'
    },
    qualities: {
      en: 'An outdoor kitchen, a hammock and a generous roof terrace.',
      de: 'Außenküche, Hängematte und großzügige Dachterrasse.',
      es: 'Cocina exterior, hamaca y una azotea espaciosa.',
      nl: 'Een buitenkeuken, een hangmat en een ruim dakterras.',
      sv: 'Utekök, hängmatta och en rymlig takterrass.'
    }
  },
  playa: {
    character: {
      en: 'Easy days by the Mediterranean.',
      de: 'Entspannte Tage am Mittelmeer.',
      es: 'Días tranquilos junto al Mediterráneo.',
      nl: 'Ontspannen dagen aan de Middellandse Zee.',
      sv: 'Sköna dagar vid Medelhavet.'
    },
    description: {
      en: 'Sleep in on a two-metre-wide king-size bed, have coffee on the balcony with its side sea view and stroll about 200 metres to Torrecilla beach. Our apartment is in the centre of Nerja, facing the quiet inner courtyard.',
      de: 'Im zwei Meter breiten Kingsize-Bett ausschlafen, auf dem Balkon mit seitlichem Meerblick Kaffee trinken und anschließend rund 200 Meter zum Strand Torrecilla gehen. Unser Apartment liegt zentral in Nerja und ruhig zum Innenhof.',
      es: 'Dormid hasta tarde en una cama king size de dos metros de ancho, tomad un café en el balcón con vistas laterales al mar y luego pasead unos 200 metros hasta la playa de Torrecilla. Nuestro apartamento está en el centro de Nerja y da a un patio interior tranquilo.',
      nl: 'Slaap uit in het kingsize bed van twee meter breed, drink koffie op het balkon met zijdelings zeezicht en wandel daarna zo’n 200 meter naar het Torrecilla-strand. Ons appartement ligt midden in Nerja, rustig aan de binnenplaats.',
      sv: 'Sov ut i den två meter breda king size-sängen, drick kaffe på balkongen med havsutsikt åt sidan och promenera sedan cirka 200 meter till Torrecillastranden. Vår lägenhet ligger centralt i Nerja och vetter mot en lugn innergård.'
    },
    qualities: {
      en: 'A generous bed, a quiet setting and the beach just a short walk away.',
      de: 'Großzügiges Bett, Ruhe und unmittelbare Strandnähe.',
      es: 'Una cama amplia, tranquilidad y la playa a un paso.',
      nl: 'Een royaal bed, rust en het strand op loopafstand.',
      sv: 'En stor säng, lugn och nära till stranden.'
    }
  },
  tarifa: {
    character: {
      en: 'Sunsets over the Atlantic.',
      de: 'Sonnenuntergänge über dem Atlantik.',
      es: 'Atardeceres sobre el Atlántico.',
      nl: 'Zonsondergangen boven de Atlantische Oceaan.',
      sv: 'Solnedgångar över Atlanten.'
    },
    description: {
      en: 'Explore Tarifa’s wide beaches together, watch the sun go down from your private balcony and cosy up by the fireplace in winter. There’s room across two floors for a holiday as a couple or with your small family.',
      de: 'Gemeinsam die weiten Strände Tarifas entdecken, den Sonnenuntergang auf eurem privaten Balkon genießen und es euch im Winter am Kamin gemütlich machen. Auf zwei Etagen habt ihr viel Platz für einen Urlaub zu zweit oder mit eurer kleinen Familie.',
      es: 'Descubrid juntos las playas amplias de Tarifa, disfrutad del atardecer desde vuestro balcón privado y poneos cómodos junto a la chimenea en invierno. En dos plantas tenéis espacio para unas vacaciones en pareja o con vuestra pequeña familia.',
      nl: 'Ontdek samen de weidse stranden van Tarifa, geniet van de zonsondergang vanaf jullie privébalkon en maak het ’s winters gezellig bij de haard. Twee verdiepingen geven jullie alle ruimte voor vakantie met z’n tweeën of met jullie kleine gezin.',
      sv: 'Upptäck Tarifas vidsträckta stränder tillsammans, njut av solnedgången från er privata balkong och gör det mysigt vid brasan på vintern. På två plan finns gott om plats för semester på tu man hand eller med er lilla familj.'
    },
    qualities: {
      en: 'Atlantic views, sunsets and cosy evenings by the fire.',
      de: 'Atlantikblick, Sonnenuntergänge und gemütliche Kaminabende.',
      es: 'Vistas al Atlántico, puestas de sol y veladas junto a la chimenea.',
      nl: 'Uitzicht op de Atlantische Oceaan, zonsondergangen en gezellige avonden bij de haard.',
      sv: 'Atlantutsikt, solnedgångar och mysiga kvällar framför brasan.'
    }
  }
} satisfies Record<VacationRentalToken, {
  character: LocalizedText;
  description: LocalizedText;
  qualities: LocalizedText;
}>;

export const romanticHideawayWishes = {
  cosy: {
    en: 'A snug place for two',
    de: 'Gemütlichkeit auf kleinem Raum',
    es: 'Un rincón pequeño y acogedor',
    nl: 'Gezelligheid op een knusse plek',
    sv: 'Mysigt på liten yta'
  },
  historic: {
    en: 'Life within historic walls',
    de: 'Wohnen zwischen historischen Mauern',
    es: 'Alojaros entre muros históricos',
    nl: 'Logeren tussen historische muren',
    sv: 'Bo mellan historiska murar'
  },
  hammock: {
    en: 'A private terrace with a hammock',
    de: 'Eine private Terrasse mit Hängematte',
    es: 'Una terraza privada con hamaca',
    nl: 'Een privéterras met hangmat',
    sv: 'En privat terrass med hängmatta'
  },
  doubleShower: {
    en: 'A double shower with room for two',
    de: 'Eine Doppeldusche mit Platz für zwei',
    es: 'Una ducha doble con espacio para dos',
    nl: 'Een dubbele douche met ruimte voor twee',
    sv: 'En dubbeldusch med plats för två'
  },
  largeBed: {
    en: 'An extra-wide bed to sleep in',
    de: 'Ein besonders großes Bett zum Ausschlafen',
    es: 'Una cama especialmente amplia para dormir hasta tarde',
    nl: 'Een extra groot bed om uit te slapen',
    sv: 'En extra bred säng för sovmorgon'
  },
  outdoorCooking: {
    en: 'Cooking together outdoors',
    de: 'Gemeinsam draußen kochen',
    es: 'Cocinar juntos al aire libre',
    nl: 'Samen buiten koken',
    sv: 'Laga mat tillsammans ute'
  },
  mediterraneanView: {
    en: 'Views across groves to the Mediterranean',
    de: 'Aussicht über Plantagen bis zum Mittelmeer',
    es: 'Vistas a los cultivos con el Mediterráneo al fondo',
    nl: 'Uitzicht over plantages tot aan de Middellandse Zee',
    sv: 'Utsikt över odlingar ända till Medelhavet'
  },
  beachWalk: {
    en: 'Walking to the sea in the morning',
    de: 'Morgens zu Fuß ans Meer',
    es: 'Ir andando al mar por la mañana',
    nl: '’s Ochtends te voet naar zee',
    sv: 'Promenera till havet på morgonen'
  },
  sunsets: {
    en: 'Sunsets over the Atlantic',
    de: 'Sonnenuntergänge über dem Atlantik',
    es: 'Atardeceres sobre el Atlántico',
    nl: 'Zonsondergangen boven de Atlantische Oceaan',
    sv: 'Solnedgångar över Atlanten'
  },
  fireplace: {
    en: 'Cosy evenings by the pellet stove or fireplace',
    de: 'Gemütliche Abende am Pelletofen oder Kamin',
    es: 'Veladas junto a la estufa de pellets o la chimenea',
    nl: 'Gezellige avonden bij de pelletkachel of haard',
    sv: 'Mysiga kvällar vid pelletskaminen eller brasan'
  }
} satisfies Record<string, LocalizedText>;

export const romanticHideawayReviewFeatures = [
  {
    icon: 'cleanliness',
    label: {
      en: 'Cleanliness',
      de: 'Sauberkeit',
      es: 'Limpieza',
      nl: 'Schoonmaak',
      sv: 'Renlighet'
    }
  },
  {
    icon: 'quiet-nights',
    label: {
      en: 'Quiet nights',
      de: 'Ruhige Nächte',
      es: 'Noches tranquilas',
      nl: 'Rustige nachten',
      sv: 'Lugna nätter'
    }
  },
  {
    icon: 'good-sleep',
    label: {
      en: 'Good sleep',
      de: 'Guter Schlaf',
      es: 'Buen descanso',
      nl: 'Goed slapen',
      sv: 'God sömn'
    }
  },
  {
    icon: 'quick-replies',
    label: {
      en: 'Quick replies',
      de: 'Schnelle Antworten',
      es: 'Respuestas rápidas',
      nl: 'Snelle antwoorden',
      sv: 'Snabba svar'
    }
  }
] as const satisfies readonly {
  icon: 'cleanliness' | 'quiet-nights' | 'good-sleep' | 'quick-replies';
  label: LocalizedText;
}[];
