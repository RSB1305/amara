import type { LocalizedText } from '../types/content';
import type { LinkToken } from '../lib/linkResolver';
import type { AmaraAuthoringSeo, AmaraLanguage } from '../types/seo';
import { trustLabels } from './trustLabels';


interface AboutUsSection {
  title?: LocalizedText;
  imageAlt?: LocalizedText;
  subtitle?: LocalizedText;
  lead?: LocalizedText;
  note?: LocalizedText;
  paragraphs?: LocalizedText[];
  items?: {
    title: LocalizedText;
    copy: LocalizedText;
  }[];
  locations?: {
    name: string;
    copy: LocalizedText;
  }[];
  stats?: {
    label: LocalizedText;
    value: LocalizedText;
  }[];
  teamItems?: {
    title: LocalizedText;
    copy: LocalizedText;
  }[];
  listColumns?: {
    label: LocalizedText;
    items: LocalizedText[];
  }[];
  /**
   * Contextual routes out of a prose section. Anchor labels are reused from the
   * existing site vocabulary so one destination keeps one anchor text.
   */
  links?: {
    token: LinkToken;
    label: LocalizedText;
  }[];
}

interface AboutUsContent {
  seo: AmaraAuthoringSeo;
  navigation: {
    brandLabel: LocalizedText;
    links: {
      token: LinkToken;
      label: LocalizedText;
    }[];
    ctaLabel: LocalizedText;
  };
  footerHighlights: {
    token: LinkToken;
    label: LocalizedText;
  }[];
  hero: {
    subtitle: LocalizedText;
    titleHtml: LocalizedText;
    lead: LocalizedText;
    ctaLinks: {
      token: LinkToken;
      label: LocalizedText;
    }[];
  };
  philosophy: AboutUsSection;
  quote: LocalizedText;
  principles: AboutUsSection;
  quality: AboutUsSection & {
    cards: {
      title: LocalizedText;
      subline?: LocalizedText;
      copy: LocalizedText;
    }[];
  };
  locations: AboutUsSection;
  host: AboutUsSection & {
    imageAlt: LocalizedText;
    role: LocalizedText;
    contactLabel: LocalizedText;
  };
  sustainability: AboutUsSection;
  closingCta: AboutUsSection & {
    links: {
      token: LinkToken;
      label: LocalizedText;
    }[];
  };
}

export const aboutUsContent: AboutUsContent = {
  seo: {
    version: '2026-08-25-amara-brand-about',
    pageType: 'C',
    entityKey: 'amara-brand',
    ogImage: '/images/robert-amara-host.jpg',
    languages: {
      en: {
        title: 'About AMARA: Romantic Hideaways in Andalusia',
        description: 'Discover AMARA — special places for shared time as a couple, shaped by clear standards and people who take responsibility.',
        robots: 'index, follow',
        canonical: 'auto'
      },
      de: {
        title: 'Über AMARA: Romantic Hideaways in Andalusien',
        description: 'Entdeckt AMARA — besondere Orte für gemeinsame Zeit zu zweit, geprägt von klaren Standards und Menschen, die Verantwortung übernehmen.',
        robots: 'index, follow',
        canonical: 'auto'
      },
      es: {
        title: 'Sobre AMARA: refugios románticos en Andalucía',
        description: 'Descubrid AMARA: lugares especiales para compartir tiempo en pareja, con estándares claros y personas que asumen la responsabilidad.',
        robots: 'index, follow',
        canonical: 'auto'
      },
      nl: {
        title: 'Over AMARA: Romantic Hideaways in Andalusië',
        description: 'Ontdek AMARA: bijzondere plekken voor tijd samen, gevormd door duidelijke standaarden en mensen die verantwoordelijkheid nemen.',
        robots: 'index, follow',
        canonical: 'auto'
      },
      sv: {
        title: 'Om AMARA: Romantic Hideaways i Andalusien',
        description: 'Upptäck AMARA: särskilda platser för gemensam tid som par, formade av tydliga standarder och människor som tar ansvar.',
        robots: 'index, follow',
        canonical: 'auto'
      }
    }
  },
  navigation: {
    brandLabel: {
      en: 'Guest Guide',
      de: 'Gästeguide',
      es: 'Guía huésped',
      nl: 'Gastgids',
      sv: 'Gästguide'
    },
    links: [
      {
        token: 'about',
        label: trustLabels.about
      },
      {
        token: 'reviews_hub',
        label: trustLabels.reviews_hub
      },
      {
        token: 'direct_booking_benefits',
        label: trustLabels.direct_booking_benefits
      }
    ],
    ctaLabel: trustLabels.book
  },
  footerHighlights: [
    {
      token: 'amenities',
      label: trustLabels.amenities
    },
    {
      token: 'faq_general',
      label: trustLabels.faq_general
    },
    {
      token: 'instagram',
      label: { en: 'Instagram', de: 'Instagram', es: 'Instagram', nl: 'Instagram', sv: 'Instagram' }
    }
  ],
  hero: {
    subtitle: { en: 'Special places for shared time as a couple.', de: 'Besondere Orte für gemeinsame Zeit zu zweit.', es: 'Lugares especiales para compartir tiempo en pareja.', nl: 'Bijzondere plekken voor waardevolle tijd samen.', sv: 'Särskilda platser för gemensam tid som par.' },
    titleHtml: {
      en: 'AMARA, Romantic Hideaways',
      de: 'AMARA, Romantic Hideaways',
      es: 'AMARA, Romantic Hideaways',
      nl: 'AMARA, Romantic Hideaways',
      sv: 'AMARA, Romantic Hideaways'
    },
    lead: {
      en: 'Six apartments in Frigiliana, Nerja and Tarifa, made for two and looked after by us ourselves.',
      de: 'Sechs Wohnungen in Frigiliana, Nerja und Tarifa, für zwei gemacht und von uns selbst betreut.',
      es: 'Seis apartamentos en Frigiliana, Nerja y Tarifa, hechos para dos y atendidos por nosotros mismos.',
      nl: 'Zes appartementen in Frigiliana, Nerja en Tarifa, gemaakt voor twee en door onszelf verzorgd.',
      sv: 'Sex lägenheter i Frigiliana, Nerja och Tarifa, gjorda för två och skötta av oss själva.'
    },
    ctaLinks: [
      {
        token: 'reviews_hub',
        label: trustLabels.reviews_hub
      },
      {
        token: 'direct_booking_benefits',
        label: trustLabels.direct_booking_benefits
      }
    ]
  },
  philosophy: {
    title: {
      en: 'Places we love spending time in ourselves',
      de: 'Orte, an denen wir selbst gerne Zeit verbringen.',
      es: 'Lugares donde nosotros también disfrutamos pasando el tiempo',
      nl: 'Plekken waar we zelf graag tijd doorbrengen',
      sv: 'Platser där vi själva gärna tillbringar tid'
    },
    imageAlt: {
      en: 'Colourful AMARA artwork with two painted hearts',
      de: 'Farbenfrohes AMARA-Gemälde mit zwei gemalten Herzen',
      es: 'Cuadro colorido de AMARA con dos corazones pintados',
      nl: 'Kleurrijk AMARA-schilderij met twee geschilderde harten',
      sv: 'Färgstark AMARA-målning med två målade hjärtan'
    },
    lead: {
      en: 'A good break starts somewhere you feel at home.',
      de: 'Eine schöne Auszeit beginnt für uns an einem Ort, an dem ihr euch gerne aufhaltet.',
      es: 'Para nosotros, una buena escapada empieza en un lugar donde os apetece quedaros.',
      nl: 'Een fijne vakantie begint voor ons op een plek waar jullie graag zijn.',
      sv: 'För oss börjar en fin semester på en plats där ni gärna stannar en stund.'
    },
    paragraphs: [
      {
        en: 'That might be breakfast on your own terrace at Zaid, dinner cooked outside at Maha, or watching the sun go down over the Atlantic from the balcony at Family & Surf. In winter, there’s a fireplace there to come in to.',
        de: 'Vielleicht ist es das Frühstück auf eurer Terrasse bei Zaid, ein gemeinsames Abendessen aus der Außenküche bei Maha oder der Sonnenuntergang über dem Atlantik bei Family & Surf. Im Winter könnt ihr es euch dort drinnen am Kamin gemütlich machen.',
        es: 'Puede ser un desayuno en vuestra terraza de Zaid, una cena preparada juntos en la cocina exterior de Maha o la puesta de sol sobre el Atlántico en Family & Surf. En invierno os espera allí la chimenea.',
        nl: 'Misschien is het een ontbijt op jullie terras bij Zaid, samen buiten koken bij Maha of de zon zien ondergaan boven de Atlantische Oceaan bij Family & Surf. ’s Winters kunnen jullie daar binnen bij de haard zitten.',
        sv: 'Det kan vara frukost på er terrass i Zaid, middag som ni lagar tillsammans i uteköket i Maha eller solnedgång över Atlanten från Family & Surf. På vintern kan ni gå in och sätta er vid brasan där.'
      },
      {
        en: 'Every stay has a character of its own. We furnish each one the way we would like to live on holiday ourselves, with a good bed, a hot shower, fast Wi-Fi and a clean space to come home to. You’ll find the access details, steps and practical limits in the description before you book. Robert answers your questions personally, usually within an hour.',
        de: 'Jede Unterkunft hat ihren eigenen Charakter. Wir richten sie so ein, wie wir selbst gerne Urlaub machen würden. Dazu gehören für uns ein gutes Bett, eine heiße Dusche, schnelles WLAN und eine saubere Wohnung. Zugang, Stufen und praktische Einschränkungen stehen vor der Buchung in der Beschreibung. Robert beantwortet eure Fragen persönlich, meist innerhalb einer Stunde.',
        es: 'Cada alojamiento tiene su carácter. Lo preparamos como nos gustaría encontrarlo en vacaciones, con una buena cama, agua caliente en la ducha, wifi rápido y todo limpio. Antes de reservar, en la descripción podéis consultar el acceso, los escalones y las limitaciones prácticas. Robert responde personalmente, normalmente en el plazo de una hora.',
        nl: 'Elk verblijf heeft zijn eigen karakter. We richten het in zoals we zelf graag vakantie vieren, met een goed bed, een warme douche, snelle wifi en een schoon appartement. In de beschrijving vinden jullie vóór het boeken de toegang, eventuele treden en praktische beperkingen. Robert beantwoordt jullie vragen persoonlijk, meestal binnen een uur.',
        sv: 'Varje boende har sin egen karaktär. Vi inreder det som vi själva vill ha det på semestern, med en bra säng, varm dusch, snabbt wifi och en ren lägenhet. I beskrivningen finns information om tillträde, trappsteg och praktiska begränsningar innan ni bokar. Robert svarar personligen, oftast inom en timme.'
      }
    ],
    subtitle: { en: 'AMARA means love', de: 'AMARA bedeutet Liebe', es: 'AMARA significa amor', nl: 'AMARA betekent liefde', sv: 'AMARA betyder kärlek' },
    items: [
      {
        title: { en: '', de: '', es: '', nl: '', sv: '' },
        copy: {
          en: '**Guests ask us about the name more often than about anything else.** Frigiliana was shaped by three cultures — Christian, Jewish and Muslim — and the Muslims here spoke Andalusi Arabic. So the name lives in both languages: Spanish gives **amar, to love**, and the Andalusi Arabic root means to inhabit a place and make it flourish.',
          de: '**Gäste fragen uns häufiger nach dem Namen als nach allem anderen.** Frigiliana ist von drei Kulturen geprägt – christlich, jüdisch und muslimisch –, und die Muslime sprachen hier andalusisches Arabisch. Der Name lebt deshalb in beiden Sprachen: Aus dem Spanischen kommt **amar, lieben**, und die andalusisch-arabische Wurzel bedeutet, einen Ort zu bewohnen und aufblühen zu lassen.',
          es: '**Los huéspedes nos preguntan por el nombre más que por ninguna otra cosa.** A Frigiliana la formaron tres culturas — cristiana, judía y musulmana — y los musulmanes hablaban aquí árabe andalusí. Por eso el nombre vive en los dos idiomas: del español viene **amar**, y la raíz árabe andalusí significa habitar un lugar y hacerlo florecer.',
          nl: '**Gasten vragen ons vaker naar de naam dan naar iets anders.** Frigiliana is gevormd door drie culturen — christelijk, joods en islamitisch — en de moslims spraken hier Andalusisch Arabisch. Daarom leeft de naam in beide talen: uit het Spaans komt **amar, liefhebben**, en de Andalusisch-Arabische stam betekent een plek bewonen en tot bloei brengen.',
          sv: '**Gäster frågar oss om namnet oftare än om något annat.** Frigiliana har formats av tre kulturer — kristen, judisk och muslimsk — och muslimerna talade här andalusisk arabiska. Därför lever namnet i båda språken: från spanskan kommer **amar, att älska**, och den andalusisk-arabiska roten betyder att bebo en plats och få den att blomstra.'
        }
      },
      {
        title: { en: '', de: '', es: '', nl: '', sv: '' },
        copy: {
          en: '**That care is part of the name.** Robert takes personal responsibility for the standard of our stays. Our long-standing local partners prepare the apartments and look after them on site.',
          de: '**Diese Sorgfalt steckt für uns auch im Namen.** Robert trägt persönlich die Verantwortung für die Qualität der Unterkünfte. Unsere festen Partner bereiten die Wohnungen vor und betreuen sie vor Ort.',
          es: '**Ese cuidado también está en el nombre.** Robert asume personalmente la responsabilidad por la calidad de los alojamientos. Nuestros colaboradores de confianza preparan y atienden los apartamentos allí mismo.',
          nl: '**Die zorg zit voor ons ook in de naam.** Robert is persoonlijk verantwoordelijk voor de kwaliteit van de verblijven. Onze vaste lokale partners bereiden de appartementen voor en zorgen er ter plaatse voor.',
          sv: '**Den omsorgen ligger också i namnet.** Robert tar personligt ansvar för boendenas kvalitet. Våra fasta lokala samarbetspartner gör i ordning lägenheterna och tar hand om dem på plats.'
        }
      },
      {
        title: { en: '', de: '', es: '', nl: '', sv: '' },
        copy: {
          en: 'Good information before you arrive and a place you’re happy to come back to give you more time together. That matters on a honeymoon, on an anniversary, around a wedding in Frigiliana or on a weekend away.',
          de: 'Mit klaren Informationen vor der Anreise und einer Unterkunft, in die ihr gerne zurückkommt, bleibt mehr Zeit füreinander. Das ist bei einer Hochzeitsreise, zum Hochzeitstag und rund um eine Hochzeit in Frigiliana genauso schön wie an einem freien Wochenende.',
          es: 'Con información clara antes de llegar y un lugar al que os apetece volver, tenéis más tiempo para vosotros. Eso se agradece en una luna de miel, en un aniversario, durante los días de una boda en Frigiliana o en un fin de semana libre.',
          nl: 'Met duidelijke informatie vóór aankomst en een plek waar jullie graag thuiskomen, blijft er meer tijd voor elkaar. Dat is fijn tijdens een huwelijksreis, op jullie huwelijksverjaardag, rond een bruiloft in Frigiliana of gewoon in een vrij weekend.',
          sv: 'Med tydlig information inför ankomsten och ett boende ni gärna kommer tillbaka till får ni mer tid för varandra. Det är fint på bröllopsresan, på årsdagen, under dagarna runt ett bröllop i Frigiliana eller under en ledig helg.'
        }
      }
    ],
    links: [
      {
        token: 'honeymoon',
        label: {
          en: 'Honeymoon in Andalusia',
          de: 'Flitterwochen in Andalusien',
          es: 'Luna de miel en Andalucía',
          nl: 'Huwelijksreis in Andalusië',
          sv: 'Smekmånad i Andalusien'
        }
      },
      {
        token: 'wedding_anniversary',
        label: {
          en: 'Wedding anniversary in Andalusia',
          de: 'Hochzeitstag in Andalusien',
          es: 'Aniversario de boda en Andalucía',
          nl: 'Huwelijksverjaardag in Andalusië',
          sv: 'Bröllopsdag i Andalusien'
        }
      },
      {
        token: 'frigiliana_weddings',
        label: {
          en: 'Getting married in Frigiliana',
          de: 'Heiraten in Frigiliana',
          es: 'Casarse en Frigiliana',
          nl: 'Trouwen in Frigiliana',
          sv: 'Gifta sig i Frigiliana'
        }
      }
    ]
  },
  quote: {
    en: 'Everything was exactly as described, even better when we arrived.',
    de: 'Alles war genau wie beschrieben, bei der Ankunft sogar noch besser.',
    es: 'Todo era exactamente como se describía, incluso mejor al llegar.',
    nl: 'Alles was precies zoals beschreven, en bij aankomst zelfs nog beter.',
    sv: 'Allt var precis som beskrivet, och ännu bättre när vi kom fram.'
  },
  principles: {
    title: { en: 'What good hospitality means to us', de: 'Was gute Gastfreundschaft für uns bedeutet', es: 'Lo que significa para nosotros una buena hospitalidad', nl: 'Wat goede gastvrijheid voor ons betekent', sv: 'Vad bra värdskap betyder för oss' },
    note: {
      en: 'Four principles guide how we turn our purpose into the experience of a real stay.',
      de: 'Vier Grundsätze bestimmen, wie aus unserem Anspruch ein wirklich guter Aufenthalt wird.',
      es: 'Cuatro principios guían la forma en que llevamos esta idea a cada estancia.',
      nl: 'Vier uitgangspunten bepalen hoe we die gedachte in ieder verblijf tot leven brengen.',
      sv: 'Fyra principer styr hur vi gör den tanken till en verklig vistelse.'
    },
    items: [
      {
        title: { en: 'Prepared for real stays', de: 'Für echte Aufenthalte gemacht', es: 'Pensado para estancias reales', nl: 'Gemaakt voor echte verblijven', sv: 'Skapat för riktiga vistelser' },
        copy: {
          en: 'A place should work beautifully in everyday use, not only in photographs. Comfort, practicality and ease come before decoration for its own sake.',
          de: 'Eine Unterkunft muss sich im Alltag genauso gut bewähren, wie sie auf Bildern aussieht. Komfort, Funktion und Einfachheit sind uns wichtiger als Dekoration um ihrer selbst willen.',
          es: 'Un alojamiento debe funcionar tan bien en el día a día como se ve en las fotos. La comodidad, la utilidad y la facilidad están por encima de la decoración por sí misma.',
          nl: 'Een verblijf moet in het dagelijks gebruik net zo goed werken als het eruitziet op foto’s. Comfort, gebruiksgemak en eenvoud gaan voor decoratie om de decoratie.',
          sv: 'Ett boende ska fungera lika bra i vardagen som det ser ut på bilder. Komfort, funktion och enkelhet är viktigare än dekoration för dekorationens egen skull.'
        }
      },
      {
        title: { en: 'Consistency over promises', de: 'Verlässlichkeit statt großer Versprechen', es: 'Coherencia antes que promesas', nl: 'Betrouwbaarheid boven beloften', sv: 'Pålitlighet framför löften' },
        copy: {
          en: 'Trust is built when reality matches expectation. What you see should be what you find — every season, every stay.',
          de: 'Vertrauen entsteht, wenn Erwartung und Wirklichkeit zusammenpassen. Was ihr seht, sollt ihr auch vorfinden – unabhängig von Saison oder Aufenthalt.',
          es: 'La confianza nace cuando la realidad coincide con las expectativas. Lo que veis es lo que debéis encontrar, en cualquier temporada y en cada estancia.',
          nl: 'Vertrouwen ontstaat wanneer verwachting en werkelijkheid overeenkomen. Wat jullie zien, moeten jullie ook aantreffen — ieder seizoen en bij ieder verblijf.',
          sv: 'Förtroende byggs när verkligheten motsvarar förväntningarna. Det ni ser ska också vara det ni möter — varje säsong och vid varje vistelse.'
        }
      },
      {
        title: { en: 'Calm by design', de: 'Ruhe als Teil des Designs', es: 'Diseñado para la calma', nl: 'Rust als onderdeel van het ontwerp', sv: 'Lugn som en del av designen' },
        copy: {
          en: 'A stay should create space, not noise. Design at AMARA is there to support rest, comfort and a sense of ease — not to compete for attention.',
          de: 'Eine Unterkunft sollte Raum geben, nicht neue Reize schaffen. Gestaltung soll bei AMARA Erholung, Komfort und Leichtigkeit unterstützen – nicht um Aufmerksamkeit konkurrieren.',
          es: 'Un alojamiento debería dar espacio, no añadir ruido. En AMARA, el diseño está al servicio del descanso, la comodidad y la sensación de facilidad, no de llamar la atención.',
          nl: 'Een verblijf moet ruimte geven, geen nieuwe prikkels toevoegen. Design is bij AMARA bedoeld om rust, comfort en gemak te ondersteunen, niet om de aandacht op zichzelf te vestigen.',
          sv: 'Ett boende ska ge utrymme, inte skapa mer brus. På AMARA ska designen stödja vila, komfort och enkelhet, inte konkurrera om uppmärksamheten.'
        }
      },
      {
        title: { en: 'Clarity before arrival', de: 'Klarheit vor der Anreise', es: 'Claridad antes de llegar', nl: 'Duidelijkheid vóór aankomst', sv: 'Tydlighet före ankomst' },
        copy: {
          en: 'Steps, access, equipment and limitations belong in the description, not among the surprises after arrival.',
          de: 'Stufen, Zugang, Ausstattung und Einschränkungen gehören in die Beschreibung – nicht zu den Überraschungen nach der Ankunft.',
          es: 'Los escalones, el acceso, el equipamiento y las limitaciones deben aparecer en la descripción, no convertirse en sorpresas al llegar.',
          nl: 'Treden, toegang, voorzieningen en beperkingen horen in de beschrijving thuis, niet bij de verrassingen na aankomst.',
          sv: 'Trappsteg, tillgänglighet, utrustning och begränsningar hör hemma i beskrivningen, inte bland överraskningarna vid ankomsten.'
        }
      },
      {
        title: { en: '', de: '', es: '', nl: '', sv: '' },
        copy: {
          en: '',
          de: '',
          es: '',
          nl: '',
          sv: ''
        }
      }
    ]
  },
  quality: {
    title: { en: 'The details that shape a stay', de: 'Die Details, die einen Aufenthalt ausmachen', es: 'Los detalles que definen una estancia', nl: 'De details die bepalen hoe een verblijf voelt', sv: 'Detaljerna som formar en vistelse' },
    cards: [
      {
        title: { en: 'Deep sleep', de: 'Gut schlafen', es: 'Dormir bien', nl: 'Goed slapen', sv: 'Sov gott' },
        copy: { en: 'Rest is fundamental. We choose good mattresses, quality bed linen and sleeping environments designed around comfort and calm. A beautiful space is worth little if you do not sleep well in it.', de: 'Erholung ist keine Nebensache. Deshalb achten wir auf gute Matratzen, hochwertige Bettwäsche und eine Umgebung, in der Ruhe und Komfort im Mittelpunkt stehen. Eine schöne Unterkunft ist wenig wert, wenn man darin nicht gut schläft.', es: 'Descansar es fundamental. Elegimos buenos colchones, ropa de cama de calidad y espacios pensados para el confort y la calma. Un alojamiento bonito sirve de poco si no se duerme bien.', nl: 'Goed uitrusten is essentieel. Daarom kiezen we voor goede matrassen, kwalitatief beddengoed en een slaapomgeving waarin comfort en rust centraal staan. Een mooie plek is weinig waard als je er niet goed slaapt.', sv: 'God sömn är grundläggande. Därför väljer vi bra madrasser, sängkläder av hög kvalitet och sovmiljöer där komfort och lugn står i centrum. Ett vackert boende är inte mycket värt om man inte sover bra där.' }
      },
      {
        title: { en: 'Cleanliness', de: 'Sauberkeit', es: 'Limpieza', nl: 'Netheid', sv: 'Renlighet' },
        subline: { en: '(non-negotiable)', de: '(nicht verhandelbar)', es: '(innegociable)', nl: '(niet onderhandelbaar)', sv: '(inte förhandlingsbart)' },
        copy: { en: 'Cleanliness is not a feature. It is a basic standard. Every stay should feel properly prepared, never rushed and never merely “good enough”.', de: 'Sauberkeit ist für uns kein Extra, sondern Grundvoraussetzung. Jede Unterkunft soll sorgfältig vorbereitet sein – niemals hastig und niemals nur „gut genug“.', es: 'La limpieza no es un extra, sino una condición básica. Cada alojamiento debe estar preparado con cuidado, nunca con prisas y nunca simplemente “lo bastante bien”.', nl: 'Netheid is geen extraatje, maar een basisvoorwaarde. Elk verblijf moet zorgvuldig zijn voorbereid — nooit gehaast en nooit gewoon “goed genoeg”.', sv: 'Renlighet är inte en extra förmån utan en grundstandard. Varje boende ska vara noggrant förberett — aldrig stressat och aldrig bara “tillräckligt bra”.' }
      },
      {
        title: { en: 'Things that work', de: 'Dinge, die einfach funktionieren', es: 'Cosas que simplemente funcionan', nl: 'Dingen die gewoon werken', sv: 'Saker som bara fungerar' },
        copy: { en: 'Equipment should be reliable, intuitive and appropriate for real everyday use. We prefer things that quietly make the stay easier over features designed mainly to impress.', de: 'Ausstattung soll zuverlässig, verständlich und im Alltag wirklich nützlich sein. Wir bevorzugen Dinge, die einen Aufenthalt unauffällig leichter machen, statt Features, die vor allem Eindruck machen sollen.', es: 'El equipamiento debe ser fiable, intuitivo y realmente útil en el día a día. Preferimos lo que hace la estancia más fácil de forma discreta a lo que existe principalmente para impresionar.', nl: 'Voorzieningen moeten betrouwbaar, logisch en echt bruikbaar zijn in het dagelijks leven. We kiezen liever voor dingen die het verblijf stilletjes makkelijker maken dan voor functies die vooral indruk moeten maken.', sv: 'Utrustning ska vara pålitlig, enkel att förstå och verkligen användbar i vardagen. Vi föredrar sådant som diskret gör vistelsen enklare framför funktioner som främst finns för att imponera.' }
      },
      {
        title: { en: 'Quality that lasts', de: 'Qualität, die bleibt', es: 'Calidad que perdura', nl: 'Kwaliteit die meegaat', sv: 'Kvalitet som håller' },
        copy: { en: 'We prefer durable choices over quick fixes. Materials, furniture and equipment are maintained and replaced when they no longer meet the standard we expect for our guests.', de: 'Wir setzen lieber auf langlebige Lösungen als auf schnelle Reparaturen. Materialien, Möbel und Ausstattung werden gepflegt und ersetzt, wenn sie unserem Anspruch nicht mehr entsprechen.', es: 'Preferimos soluciones duraderas a arreglos rápidos. Mantenemos y sustituimos materiales, muebles y equipamiento cuando dejan de estar a la altura del estándar que queremos para nuestros huéspedes.', nl: 'We kiezen liever voor duurzame oplossingen dan voor snelle reparaties. Materialen, meubels en apparatuur worden onderhouden en vervangen wanneer ze niet meer voldoen aan de standaard die we voor onze gasten willen.', sv: 'Vi väljer hellre hållbara lösningar än snabba lagningar. Material, möbler och utrustning underhålls och byts ut när de inte längre motsvarar den standard vi vill erbjuda våra gäster.' }
      }
    ],
    note: {
      en: 'Individually, these are small decisions. Together, they determine how a stay actually feels.',
      de: 'Für sich genommen sind das kleine Entscheidungen. Zusammengenommen bestimmen sie, wie sich ein Aufenthalt tatsächlich anfühlt.',
      es: 'Por separado son pequeñas decisiones. Juntas determinan cómo se siente realmente una estancia.',
      nl: 'Op zichzelf zijn het kleine beslissingen. Samen bepalen ze hoe een verblijf werkelijk aanvoelt.',
      sv: 'Var för sig är det små beslut. Tillsammans avgör de hur en vistelse faktiskt känns.'
    },
  },
  locations: {
    title: { en: 'Our locations in Andalusia', de: 'Unsere Standorte in Andalusien', es: 'Nuestras ubicaciones en Andalucía', nl: 'Onze locaties in Andalusië', sv: 'Våra platser i Andalusien' },
    lead: {
      en: 'The six stays are spread across three places, and each location changes what everyday holiday life looks like.',
      de: 'Unsere sechs Unterkünfte verteilen sich auf drei Orte, die im Urlaubsalltag ganz unterschiedliche Möglichkeiten bieten.',
      es: 'Los seis alojamientos se reparten entre tres lugares, cada uno con una forma distinta de vivir el día a día de las vacaciones.',
      nl: 'De zes verblijven liggen verspreid over drie plaatsen, elk met een heel andere vakantiedag.',
      sv: 'De sex boendena finns på tre platser som ger helt olika semesterdagar.'
    },
    locations: [
      {
        name: 'Frigiliana',
        copy: {
          en: 'Four individual stays in one historic house in the old town. Lounis, Zaid and Maha have private terraces where you can take your time over breakfast or a book.',
          de: 'Vier individuelle Unterkünfte in einem historischen Haus in der Altstadt. Bei Lounis, Zaid und Maha könnt ihr auf eurer privaten Terrasse in Ruhe frühstücken oder noch ein Kapitel lesen.',
          es: 'Cuatro alojamientos distintos en una casa histórica del casco antiguo. En Lounis, Zaid y Maha podéis desayunar sin prisas o leer un capítulo más en vuestra terraza privada.',
          nl: 'Vier verschillende verblijven in één historisch huis in de oude dorpskern. Bij Lounis, Zaid en Maha kunnen jullie rustig ontbijten of nog een hoofdstuk lezen op jullie privéterras.',
          sv: 'Fyra olika boenden i ett historiskt hus i gamla stan. I Lounis, Zaid och Maha kan ni äta långfrukost eller läsa ett kapitel till på er privata terrass.'
        }
      },
      {
        name: 'Nerja',
        copy: {
          en: 'Playa is on the fifth floor, with a lift. Torrecilla beach is 200 metres away and the Balcón de Europa is 500 metres away. Walk down to the sea whenever you feel like it and stay out for tapas in the evening.',
          de: 'Playa liegt im fünften Stock mit Aufzug. Zum Strand Torrecilla sind es rund 200 Meter, zum Balcón de Europa rund 500 Meter. So könnt ihr zwischendurch ans Meer und abends zu Fuß auf Tapas ausgehen.',
          es: 'Playa está en una quinta planta con ascensor, a unos 200 metros de la playa de Torrecilla y a 500 del Balcón de Europa. Podéis bajar al mar cuando os apetezca y salir de tapas a pie por la noche.',
          nl: 'Playa ligt op de vijfde verdieping met lift. Het strand van Torrecilla ligt op zo’n 200 meter en het Balcón de Europa op zo’n 500 meter. Jullie kunnen tussendoor naar zee en ’s avonds te voet tapas gaan eten.',
          sv: 'Playa ligger på femte våningen med hiss. Det är omkring 200 meter till Torrecillastranden och 500 meter till Balcón de Europa. Ni kan gå ner till havet när det passar och promenera ut på tapas på kvällen.'
        }
      },
      {
        name: 'Tarifa',
        copy: {
          en: 'Family & Surf is a two-floor penthouse with two bedrooms for up to four guests. After a day out in Tarifa, you can watch the light change over the Atlantic from your own balcony.',
          de: 'Family & Surf ist ein Penthouse über zwei Etagen mit zwei Schlafzimmern für bis zu vier Gäste. Nach einem Tag in Tarifa könnt ihr von eurem Balkon aus zuschauen, wie sich das Licht über dem Atlantik verändert.',
          es: 'Family & Surf es un ático de dos plantas, con dos dormitorios y espacio para hasta cuatro huéspedes. Tras un día en Tarifa, podéis ver desde vuestro balcón cómo cambia la luz sobre el Atlántico.',
          nl: 'Family & Surf is een penthouse over twee verdiepingen met twee slaapkamers voor maximaal vier gasten. Na een dag in Tarifa zien jullie vanaf jullie balkon hoe het licht boven de oceaan verandert.',
          sv: 'Family & Surf är ett penthouse i två våningar med två sovrum för upp till fyra gäster. Efter en dag i Tarifa kan ni se ljuset skifta över Atlanten från er balkong.'
        }
      }
    ]
  },
  host: {
    title: { en: 'Who is behind AMARA', de: 'Wer hinter AMARA steht', es: 'Quién está detrás de AMARA', nl: 'Wie achter AMARA staat', sv: 'Vem som står bakom AMARA' },
    role: { en: 'Robert Sebastian Böhmer — Host at AMARA', de: 'Robert Sebastian Böhmer — Gastgeber bei AMARA', es: 'Robert Sebastian Böhmer — Anfitrión de AMARA', nl: 'Robert Sebastian Böhmer — Host bij AMARA', sv: 'Robert Sebastian Böhmer — Värd på AMARA' },
    imageAlt: { en: 'Robert, host at AMARA', de: 'Robert, Gastgeber bei AMARA', es: 'Robert, anfitrión de AMARA', nl: 'Robert, host bij AMARA', sv: 'Robert, värd på AMARA' },
    contactLabel: { en: 'Contact Robert directly', de: 'Robert direkt erreichen', es: 'Contactar directamente con Robert', nl: 'Robert rechtstreeks bereiken', sv: 'Kontakta Robert direkt' },
    // First-person account: how AMARA started, and where the host actually is.
    paragraphs: [
      {
        en: 'Frigiliana was only meant to be a stop along the way. I was driving to Tarifa with my girlfriend at the time and wanted to see the famous white villages en route. I got out in Frigiliana and never quite drove on again — **it was the quiet**. As it happened, a house in the old town was for sale that very week, and I bought it during that same stay. That was 2020, in the middle of the pandemic: not an obvious moment for courage, but a good one for decisions. What I had was a restoration project.',
        de: 'Frigiliana war eigentlich nur eine Zwischenstation. Ich war mit meiner damaligen Freundin auf dem Weg nach Tarifa und wollte unterwegs die berühmten weißen Dörfer sehen. In Frigiliana bin ich ausgestiegen und nicht mehr richtig weitergefahren – **es war die Ruhe**. Zufällig stand genau in dieser Zeit ein Haus in der Altstadt zum Verkauf, und ich habe es noch während dieses Aufenthalts gekauft. Das war 2020, mitten in Corona: keine naheliegende Zeit für Mut, aber eine gute für Entscheidungen. Was ich hatte, war ein Renovierungsprojekt.',
        es: 'Frigiliana iba a ser solo una parada en el camino. Viajaba hacia Tarifa con mi pareja de entonces y quería ver de paso los famosos pueblos blancos. Me bajé en Frigiliana y ya no seguí del todo: **fue la calma**. Justo esos días había una casa en venta en el casco antiguo y la compré durante aquella misma estancia. Era 2020, en plena pandemia: no era el momento evidente para ser valiente, pero sí uno bueno para decidir. Lo que tenía era un proyecto de restauración.',
        nl: 'Frigiliana was eigenlijk maar een tussenstop. Ik was met mijn toenmalige vriendin op weg naar Tarifa en wilde onderweg de beroemde witte dorpen zien. In Frigiliana stapte ik uit en ben eigenlijk nooit meer echt verder gereden — **het was de rust**. Toevallig stond juist in die dagen een huis in de oude kern te koop, en ik heb het tijdens datzelfde verblijf gekocht. Dat was in 2020, midden in de coronatijd: geen voor de hand liggend moment voor lef, maar wel een goed moment om te beslissen. Wat ik had, was een restauratieproject.',
        sv: 'Frigiliana var egentligen bara ett stopp på vägen. Jag var på väg till Tarifa med min dåvarande flickvän och ville se de berömda vita byarna på vägen. I Frigiliana klev jag av och åkte aldrig riktigt vidare — **det var lugnet**. Av en slump låg ett hus i gamla stan ute till försäljning just då, och jag köpte det under samma vistelse. Det var 2020, mitt under pandemin: ingen självklar tid för mod, men en bra tid för beslut. Det jag hade var ett renoveringsprojekt.'
      },
      {
        en: 'During the restoration from 2020 to 2022, we uncovered and preserved Moorish masonry and original floor tiles in the oldest part of the house. You can still see them in Lounis today.',
        de: 'Bei der Restaurierung von 2020 bis 2022 haben wir im ältesten Teil des Hauses maurisches Mauerwerk und Originalfliesen freigelegt und erhalten. Beides könnt ihr heute in Lounis sehen.',
        es: 'Durante la restauración, entre 2020 y 2022, sacamos a la luz y conservamos la mampostería morisca y las baldosas originales de la parte más antigua de la casa. Hoy podéis ver ambas en Lounis.',
        nl: 'Tijdens de restauratie van 2020 tot 2022 legden we in het oudste deel van het huis Moors metselwerk en originele vloertegels bloot. We hebben beide behouden en jullie kunnen ze vandaag in Lounis zien.',
        sv: 'Under restaureringen 2020–2022 tog vi fram och bevarade moriskt murverk och ursprungliga golvplattor i husets äldsta del. Ni kan fortfarande se båda i Lounis.'
      },
      {
        en: 'While the building work was going on, we kept coming back to the area and used to stay in Nerja. That apartment turned out to be for sale too, so it became the second — and because Frigiliana was still a building site, it was the one that welcomed **the first guests, in May 2021**. I became a Superhost that same year. Nerja, to me, is the uncomplicated, honest Spain: sitting down in a tapas bar in the evening, ordering a beer and getting the small tapa with it, free.',
        de: 'Während der Umbau lief, sind wir immer wieder in die Gegend gefahren und haben in Nerja übernachtet. Auch diese Wohnung stand zum Verkauf – so kam die zweite dazu, und weil Frigiliana noch Baustelle war, hat sie **im Mai 2021 die ersten Gäste empfangen**. Im selben Jahr wurde ich Superhost. Nerja ist für mich das unkomplizierte, ehrliche Spanien: sich abends in eine Tapas-Bar setzen, ein Bier bestellen und die kleine Tapa gratis dazubekommen.',
        es: 'Mientras avanzaban las obras, volvíamos una y otra vez a la zona y nos alojábamos en Nerja. Aquel apartamento también estaba en venta, así que se convirtió en el segundo; y como Frigiliana seguía siendo una obra, fue el que recibió **a los primeros huéspedes, en mayo de 2021**. Ese mismo año me convertí en Superanfitrión. Nerja es para mí la España sencilla y honesta: sentarse por la noche en un bar de tapas, pedir una caña y que llegue la tapa incluida.',
        nl: 'Terwijl de verbouwing liep, kwamen we steeds terug naar de streek en overnachtten we in Nerja. Dat appartement bleek ook te koop, en zo kwam de tweede erbij — en omdat Frigiliana nog een bouwplaats was, ontving dat appartement **in mei 2021 de eerste gasten**. In datzelfde jaar werd ik Superhost. Nerja is voor mij het ongecompliceerde, eerlijke Spanje: ’s avonds in een tapasbar gaan zitten, een biertje bestellen en de kleine tapa er gratis bij krijgen.',
        sv: 'Medan ombyggnaden pågick åkte vi tillbaka till trakten gång på gång och bodde i Nerja. Den lägenheten visade sig också vara till salu, så den blev nummer två — och eftersom Frigiliana fortfarande var en byggarbetsplats var det den som tog emot **de första gästerna i maj 2021**. Samma år blev jag Superhost. Nerja är för mig det okomplicerade, ärliga Spanien: att sätta sig på en tapasbar på kvällen, beställa en öl och få den lilla tapasen gratis till.'
      },
      {
        en: 'Tarifa is still the most beautiful place on this planet as far as I am concerned, and **kitesurfing there is what I burn for**. My friendship with Mark, who founded Tarifa Surf Club, dates from that time — which is why kite lessons and equipment are so straightforward to arrange for our guests in Tarifa.',
        de: 'Tarifa ist für mich bis heute der schönste Ort auf diesem Planeten, und **Kitesurfen dort ist das, wofür ich brenne**. Aus dieser Zeit stammt auch meine Freundschaft mit Mark, der den Tarifa Surf Club gegründet hat – deshalb lassen sich Kitekurse und Material für unsere Gäste in Tarifa so unkompliziert organisieren.',
        es: 'Tarifa sigue siendo para mí el lugar más bonito de este planeta, y **el kitesurf allí es lo que de verdad me apasiona**. De aquella época viene también mi amistad con Mark, fundador del Tarifa Surf Club, y por eso resulta tan sencillo organizar clases y material para nuestros huéspedes en Tarifa.',
        nl: 'Tarifa is voor mij nog altijd de mooiste plek op deze planeet, en **kitesurfen daar is waar mijn hart ligt**. Uit die tijd stamt ook mijn vriendschap met Mark, die Tarifa Surf Club heeft opgericht — daarom zijn kitelessen en materiaal voor onze gasten in Tarifa zo eenvoudig te regelen.',
        sv: 'Tarifa är fortfarande den vackraste platsen på den här planeten för mig, och **att kitesurfa där är det jag brinner för**. Från den tiden kommer också min vänskap med Mark, som grundade Tarifa Surf Club — därför är kitelektioner och utrustning så enkla att ordna för våra gäster i Tarifa.'
      },
      {
        en: 'What is in the houses **comes from our own travelling**, for work and privately. That set the standard high from the start: we take every piece of guest feedback seriously, but there has rarely been anything fundamental to change.',
        de: 'Was in den Häusern steht, **kommt aus dem eigenen Reisen** – beruflich wie privat. Das hat den Standard von Anfang an hoch angesetzt: Wir nehmen jede Rückmeldung ernst, aber grundlegend ändern mussten wir bisher wenig.',
        es: 'Lo que hay en las casas **viene de nuestros propios viajes**, por trabajo y por placer. Eso puso el listón alto desde el principio: nos tomamos en serio cada comentario de los huéspedes, pero pocas veces ha habido algo de fondo que cambiar.',
        nl: 'Wat er in de huizen staat, **komt voort uit ons eigen reizen**, zakelijk en privé. Dat legde de lat vanaf het begin hoog: we nemen elke reactie van gasten serieus, maar er viel zelden iets wezenlijks te veranderen.',
        sv: 'Det som finns i husen **kommer ur vårt eget resande**, i jobbet och privat. Det satte ribban högt från början: vi tar varje gästkommentar på allvar, men det har sällan funnits något grundläggande att ändra.'
      },
      {
        en: '**I do not live on site permanently.** I travel between Munich, Garmisch-Partenkirchen and Andalusia, am in the stays regularly, and work alongside this as a freelance management consultant. Frigiliana is where I come to rest. Tarifa is where I get in the water.',
        de: '**Ich wohne nicht dauerhaft vor Ort.** Ich pendle zwischen München, Garmisch-Partenkirchen und Andalusien, bin regelmäßig in den Unterkünften und arbeite parallel freiberuflich als Unternehmensberater. Frigiliana ist für mich der Ort, an dem ich zur Ruhe komme. Tarifa der, an dem ich ins Wasser gehe.',
        es: '**No vivo allí de forma permanente.** Me muevo entre Múnich, Garmisch-Partenkirchen y Andalucía, estoy con regularidad en los alojamientos y trabajo además como consultor de empresas autónomo. Frigiliana es el lugar donde encuentro la calma. Tarifa, donde me meto en el agua.',
        nl: '**Ik woon er niet permanent.** Ik pendel tussen München, Garmisch-Partenkirchen en Andalusië, ben regelmatig in de verblijven en werk daarnaast als zelfstandig organisatieadviseur. Frigiliana is de plek waar ik tot rust kom. Tarifa die waar ik het water in ga.',
        sv: '**Jag bor inte där permanent.** Jag pendlar mellan München, Garmisch-Partenkirchen och Andalusien, är regelbundet i boendena och arbetar vid sidan av som frilansande managementkonsult. Frigiliana är platsen där jag kommer till ro. Tarifa den där jag går i vattnet.'
      }
    ],
    links: [
      { token: 'location_frigiliana', label: { en: 'Discover Frigiliana', de: 'Frigiliana entdecken', es: 'Descubrir Frigiliana', nl: 'Ontdek Frigiliana', sv: 'Upptäck Frigiliana' } },
      { token: 'location_nerja', label: { en: 'Discover Nerja', de: 'Nerja entdecken', es: 'Descubrir Nerja', nl: 'Ontdek Nerja', sv: 'Upptäck Nerja' } },
      { token: 'location_tarifa', label: { en: 'Discover Tarifa', de: 'Tarifa entdecken', es: 'Descubrir Tarifa', nl: 'Ontdek Tarifa', sv: 'Upptäck Tarifa' } }
    ],
    stats: [
      { label: { en: 'Hosting since 2021', de: 'Gastgeber seit 2021', es: 'Anfitrión desde 2021', nl: 'Host sinds 2021', sv: 'Värd sedan 2021' }, value: { en: 'First guest in Nerja in May 2021, Superhost the same year. Today six stays across Frigiliana, Nerja and Tarifa.', de: 'Erster Gast im Mai 2021 in Nerja, im selben Jahr Superhost. Heute sechs Unterkünfte in Frigiliana, Nerja und Tarifa.', es: 'Primer huésped en Nerja en mayo de 2021 y Superanfitrión ese mismo año. Hoy, seis alojamientos en Frigiliana, Nerja y Tarifa.', nl: 'Eerste gast in Nerja in mei 2021, in datzelfde jaar Superhost. Vandaag zes verblijven in Frigiliana, Nerja en Tarifa.', sv: 'Första gästen i Nerja i maj 2021, Superhost samma år. I dag sex boenden i Frigiliana, Nerja och Tarifa.' } },
      { label: { en: 'More than 2,000 stays', de: 'Über 2.000 Gästewechsel', es: 'Más de 2.000 estancias', nl: 'Meer dan 2.000 verblijven', sv: 'Fler än 2 000 vistelser' }, value: { en: '4.94 out of 5 from more than 600 Airbnb reviews, and five Traveller Review Awards in 2026.', de: '4,94 von 5 aus über 600 Airbnb-Bewertungen und fünf Traveller Review Awards 2026.', es: '4,94 sobre 5 a partir de más de 600 reseñas en Airbnb y cinco Traveller Review Awards en 2026.', nl: '4,94 van 5 uit meer dan 600 Airbnb-beoordelingen en vijf Traveller Review Awards in 2026.', sv: '4,94 av 5 från fler än 600 Airbnb-omdömen och fem Traveller Review Awards 2026.' } },
      { label: { en: 'Response time', de: 'Antwortzeit', es: 'Tiempo de respuesta', nl: 'Reactietijd', sv: 'Svarstid' }, value: { en: 'Usually within the hour. Direct bookings I answer myself.', de: 'Meist innerhalb einer Stunde. Direktbuchungen beantworte ich selbst.', es: 'Normalmente en menos de una hora. Las reservas directas las respondo yo.', nl: 'Meestal binnen een uur. Directe boekingen beantwoord ik zelf.', sv: 'Oftast inom en timme. Direktbokningar svarar jag på själv.' } },
      { label: { en: 'Languages', de: 'Sprachen', es: 'Idiomas', nl: 'Talen', sv: 'Språk' }, value: { en: 'DE · EN · ES', de: 'DE · EN · ES', es: 'DE · EN · ES', nl: 'DE · EN · ES', sv: 'DE · EN · ES' } }
    ],
    subtitle: { en: 'The same partners since the first guest.', de: 'Feste Partner, seit dem ersten Gast.', es: 'Los mismos colaboradores desde el primer huésped.', nl: 'Dezelfde partners sinds de eerste gast.', sv: 'Samma partner sedan första gästen.' },
    teamItems: [
      { title: { en: 'The same people since 2021', de: 'Dieselben Menschen seit 2021', es: 'Las mismas personas desde 2021', nl: 'Dezelfde mensen sinds 2021', sv: 'Samma människor sedan 2021' }, copy: { en: 'Cleaning, maintenance, laundry and guest support are handled by established local partners — the same ones since the first guest. People who have known the houses for years notice things before a guest has to report them.', de: 'Reinigung, Instandhaltung, Wäsche und Gästebetreuung liegen bei festen Dienstleistern vor Ort – denselben seit dem ersten Gast. Wer die Häuser über Jahre kennt, sieht Dinge, bevor ein Gast sie melden muss.', es: 'La limpieza, el mantenimiento, la lavandería y la atención a los huéspedes están en manos de colaboradores locales fijos, los mismos desde el primer huésped. Quien conoce las casas desde hace años detecta las cosas antes de que un huésped tenga que avisar.', nl: 'Schoonmaak, onderhoud, was en gastenservice liggen bij vaste lokale partners — dezelfde sinds de eerste gast. Wie de huizen al jaren kent, ziet dingen voordat een gast ze hoeft te melden.', sv: 'Städning, underhåll, tvätt och gästservice sköts av fasta lokala partner — desamma sedan första gästen. Den som känt husen i flera år ser saker innan en gäst behöver säga till.' } },
      { title: { en: 'Self check-in, still a direct line', de: 'Selbst einchecken, persönlich betreut', es: 'Entrada autónoma y contacto directo', nl: 'Zelf inchecken, toch direct contact', sv: 'Självincheckning, ändå direktkontakt' }, copy: { en: 'We introduced self check-in in 2020 and kept it because it works: you arrive when you arrive, with no handover appointment. If you book directly with AMARA, you are still writing to me before and during the stay.', de: 'Mit unserem Self Check-in könnt ihr ohne festen Übergabetermin anreisen. Vor und während eures Aufenthalts erreicht ihr uns direkt.', es: 'Introdujimos la entrada autónoma en 2020 y la mantuvimos porque funciona: llegáis cuando llegáis, sin cita para la entrega de llaves. Si reserváis directamente con AMARA, seguís escribiéndome a mí antes y durante la estancia.', nl: 'Zelf inchecken hebben we in 2020 ingevoerd en gehouden omdat het werkt: jullie komen aan wanneer jullie aankomen, zonder overdrachtsafspraak. Wie rechtstreeks bij AMARA boekt, schrijft voor en tijdens het verblijf nog steeds met mij.', sv: 'Vi införde självincheckning 2020 och behöll den för att den fungerar: ni kommer när ni kommer, utan överlämningstid. Bokar ni direkt hos AMARA skriver ni fortfarande med mig före och under vistelsen.' } },
      { title: { en: 'Practical solutions', de: 'Praktische Lösungen', es: 'Soluciones prácticas', nl: 'Praktische oplossingen', sv: 'Praktiska lösningar' }, copy: { en: 'If something is not right, it is not passed around. The person who can resolve it takes it on as quickly as possible.', de: 'Wenn etwas nicht stimmt, wird es nicht weitergereicht. Die Person, die es lösen kann, kümmert sich so schnell wie möglich darum.', es: 'Si algo no está bien, no se deriva de una persona a otra. Quien puede resolverlo se ocupa de ello lo antes posible.', nl: 'Als iets niet in orde is, wordt het niet doorgeschoven. Degene die het kan oplossen, pakt het zo snel mogelijk op.', sv: 'Om något inte stämmer skickas det inte vidare. Den som kan lösa det tar hand om det så snabbt som möjligt.' } }
    ]
  },
  sustainability: {
    title: { en: 'Responsible by design', de: 'Verantwortung gehört dazu', es: 'Responsabilidad en cada decisión', nl: 'Verant\u00ADwoordelijkheid hoort erbij', sv: 'Ansvar är en självklar del' },
    subtitle: { en: 'Sustainable by choice.', de: 'Nachhaltig aus Überzeugung.', es: 'Sostenible por convicción.', nl: 'Duurzaam uit overtuiging.', sv: 'Hållbart av övertygelse.' },
    lead: {
      en: 'When choosing what goes into our apartments, we look for ways to save energy and water and reduce packaging waste.',
      de: 'Bei der Ausstattung achten wir darauf, im Alltag Energie und Wasser zu sparen und Verpackungsmüll zu vermeiden.',
      es: 'Al equipar nuestros alojamientos, buscamos ahorrar energía y agua y generar menos residuos de envases.',
      nl: 'Bij de inrichting van onze verblijven letten we op het verbruik van energie en water en proberen we verpakkingsafval te beperken.',
      sv: 'Vi utrustar våra boenden så att det går åt mindre energi och vatten och blir mindre förpackningsavfall.'
    },
    listColumns: [
      {
        label: { en: 'Energy', de: 'Energie', es: 'Energía', nl: 'Energie', sv: 'Energi' },
        items: [
          { en: 'Solar hot water', de: 'Solar erwärmtes Warmwasser', es: 'Agua caliente solar', nl: 'Zonneverwarmd warm water', sv: 'Soluppvärmt varmvatten' },
          { en: 'Renewable electricity', de: 'Erneuerbarer Strom', es: 'Electricidad renovable', nl: 'Hernieuwbare elektriciteit', sv: 'Förnybar el' },
          { en: 'LED lighting', de: 'LED-Beleuchtung', es: 'Iluminación LED', nl: 'LED-verlichting', sv: 'LED-belysning' },
          { en: 'Efficient appliances', de: 'Effiziente Geräte', es: 'Electrodomésticos eficientes', nl: 'Efficiënte apparaten', sv: 'Effektiva apparater' }
        ]
      },
      {
        label: { en: 'Water & Waste', de: 'Wasser & Abfall', es: 'Agua y residuos', nl: 'Water & afval', sv: 'Vatten & avfall' },
        items: [
          { en: 'Low-flow showers', de: 'Wassersparende Duschen', es: 'Duchas de bajo caudal', nl: 'Waterbesparende douches', sv: 'Snålspolande duschar' },
          { en: 'Recycling', de: 'Recycling', es: 'Reciclaje', nl: 'Recycling', sv: 'Återvinning' },
          { en: 'Refillable amenities', de: 'Nachfüllbare Pflegeprodukte', es: 'Amenities recargables', nl: 'Navulbare voorzieningen', sv: 'Påfyllningsbara produkter' },
          { en: 'Coffee without capsules', de: 'Kaffee ohne Kapseln', es: 'Café sin cápsulas', nl: 'Koffie zonder capsules', sv: 'Kaffe utan kapslar' }
        ]
      }
    ]
  },
  closingCta: {
    title: { en: 'Made for two', de: 'Für zwei gemacht', es: 'Hecho para dos', nl: 'Gemaakt voor twee', sv: 'Gjort för två' },
    paragraphs: [
      {
        en: 'AMARA is made for two: a honeymoon, an anniversary, a few days off.',
        de: 'AMARA ist für zwei gemacht: Flitterwochen, ein Hochzeitstag, ein paar freie Tage.',
        es: 'AMARA está hecho para dos: una luna de miel, un aniversario, unos días libres.',
        nl: 'AMARA is gemaakt voor twee: een huwelijksreis, een trouwdag, een paar vrije dagen.',
        sv: 'AMARA är gjort för två: en smekmånad, en bröllopsdag, några lediga dagar.'
      },
      {
        en: 'The exception is Tarifa, where two adults with small children also fit.',
        de: 'Die Ausnahme ist Tarifa, wo auch zwei Erwachsene mit kleinen Kindern Platz haben.',
        es: 'La excepción es Tarifa, donde también caben dos adultos con niños pequeños.',
        nl: 'De uitzondering is Tarifa, waar ook twee volwassenen met kleine kinderen plek hebben.',
        sv: 'Undantaget är Tarifa, där även två vuxna med små barn får plats.'
      },
      {
        en: 'If you value a bed you sleep well in, a terrace you sit on longer than planned, and someone who answers when you ask, you are in the right place.',
        de: 'Wenn ihr Wert legt auf ein Bett, in dem ihr gut schlaft, eine Terrasse, auf der ihr länger sitzt als geplant, und jemanden, der antwortet, wenn ihr fragt, seid ihr hier richtig.',
        es: 'Si valoráis una cama en la que se duerme bien, una terraza en la que os quedáis más de lo previsto y alguien que responde cuando preguntáis, estáis en el sitio correcto.',
        nl: 'Als jullie waarde hechten aan een bed waarin je goed slaapt, een terras waarop je langer blijft zitten dan gepland, en iemand die antwoordt als je iets vraagt, zijn jullie hier goed.',
        sv: 'Om ni värdesätter en säng ni sover gott i, en terrass ni sitter på längre än planerat och någon som svarar när ni frågar, har ni hamnat rätt.'
      }
    ],
    note: {
      en: 'See you soon in Andalusia.',
      de: 'Bis bald in Andalusien.',
      es: 'Hasta pronto en Andalucía.',
      nl: 'Tot snel in Andalusië.',
      sv: 'Vi ses snart i Andalusien.'
    },
    links: [
      { token: 'book', label: trustLabels.book },
      { token: 'reviews_hub', label: trustLabels.reviews_hub },
      { token: 'direct_booking_benefits', label: trustLabels.direct_booking_benefits }
    ]
  }
};

export function getAboutUsPageData(lang: AmaraLanguage) {
  return {
    seo: aboutUsContent.seo,
    brandLabel: aboutUsContent.navigation.brandLabel[lang],
    navigationLinks: aboutUsContent.navigation.links.map((link) => ({ token: link.token, label: link.label[lang] })),
    navCtaLabel: aboutUsContent.navigation.ctaLabel[lang],
    footerHighlights: aboutUsContent.footerHighlights.map((link) => ({ token: link.token, label: link.label[lang] })),
    hero: {
      subtitle: aboutUsContent.hero.subtitle[lang],
      titleHtml: aboutUsContent.hero.titleHtml[lang],
      lead: aboutUsContent.hero.lead[lang],
      ctaLinks: aboutUsContent.hero.ctaLinks.map((link) => ({ token: link.token, label: link.label[lang] }))
    },
    content: aboutUsContent,
    lang
  };
}
