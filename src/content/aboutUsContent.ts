import type { LocalizedText, LocalizedTextList } from '../types/content';
import type { LinkToken } from '../lib/linkResolver';
import type { AmaraAuthoringSeo, AmaraLanguage } from '../types/seo';
import { airbnbRatingLabel, airbnbReviewEvidence } from './reviewEvidence';
import { trustLabels } from './trustLabels';


interface AboutUsSection {
  title?: LocalizedText;
  imageAlt?: LocalizedText;
  subtitle?: LocalizedText;
  lead?: LocalizedText;
  note?: LocalizedText;
  paragraphs?: LocalizedTextList;
  items?: {
    title: LocalizedText;
    copy: LocalizedText;
  }[];
  locations?: {
    name: string;
    copy: LocalizedText;
  }[];
  stats?: {
    id: string;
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
    contact: LocalizedText;
    rating: LocalizedText;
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
        description: 'Six places to stay in Frigiliana, Nerja and Tarifa. Meet the people who look after your stay and find out how AMARA began.',
        robots: 'index, follow',
        canonical: 'auto'
      },
      de: {
        title: 'Über AMARA: Romantic Hideaways in Andalusien',
        description: 'Sechs Unterkünfte in Frigiliana, Nerja und Tarifa. Lernt die Geschichte von AMARA und die Menschen kennen, die euch während eures Aufenthalts betreuen.',
        robots: 'index, follow',
        canonical: 'auto'
      },
      es: {
        title: 'Sobre AMARA: refugios románticos en Andalucía',
        description: 'Seis alojamientos en Frigiliana, Nerja y Tarifa. Conoced la historia de AMARA y a quienes os atienden durante vuestra estancia.',
        robots: 'index, follow',
        canonical: 'auto'
      },
      nl: {
        title: 'Over AMARA: Romantic Hideaways in Andalusië',
        description: 'Zes accommodaties in Frigiliana, Nerja en Tarifa. Lees hoe AMARA is ontstaan en maak kennis met de mensen die jullie verblijf verzorgen.',
        robots: 'index, follow',
        canonical: 'auto'
      },
      sv: {
        title: 'Om AMARA: Romantic Hideaways i Andalusien',
        description: 'Sex boenden i Frigiliana, Nerja och Tarifa. Läs hur AMARA började och lär känna dem som tar hand om er under vistelsen.',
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
    subtitle: {
      en: 'Romantic Hideaways in Andalusia',
      de: 'Romantic Hideaways in Andalusien',
      es: 'Escapadas en pareja en Andalucía',
      nl: 'Romantic Hideaways in Andalusië',
      sv: 'Romantic Hideaways i Andalusien'
    },
    titleHtml: {
      en: 'About AMARA',
      de: 'Über AMARA',
      es: 'Sobre AMARA',
      nl: 'Over AMARA',
      sv: 'Om AMARA'
    },
    lead: {
      en: 'The little courtyard at Lounis is part of the house in Frigiliana where AMARA began. Today that house has three apartments and a compact suite called Farah. Our other two places are Playa, near the beach in Nerja, and Family & Surf, overlooking the Atlantic in Tarifa. We look after all six with our local team, ready for your time away together.',
      de: 'Der kleine Innenhof von Lounis gehört zu dem Haus in Frigiliana, in dem für uns alles anfing. Heute gibt es dort drei Apartments und die kleine Suite Farah. Hinzu kommen Playa in Nerja am Meer und Family & Surf in Tarifa mit Blick auf den Atlantik. Gemeinsam mit unserem Team vor Ort kümmern wir uns um alle sechs Unterkünfte für eure Zeit zu zweit.',
      es: 'El patio de Lounis forma parte de la casa de Frigiliana donde empezó nuestra historia. Hoy la casa alberga tres apartamentos y una pequeña suite, Farah. También os recibimos en Playa, junto al mar en Nerja, y en Family & Surf, con vistas al Atlántico en Tarifa. Junto con nuestro equipo local cuidamos de los seis alojamientos pensando en vuestros días en pareja.',
      nl: 'De patio van Lounis hoort bij het huis in Frigiliana waar het voor ons allemaal begon. Nu zijn er in dat huis drie appartementen en een kleine suite, Farah. Playa ligt in Nerja vlak bij zee en vanuit Family & Surf in Tarifa kijken jullie uit over de Atlantische Oceaan. Samen met ons team ter plaatse zorgen we op alle zes plekken voor een fijne tijd met z’n tweeën.',
      sv: 'Den lilla innergården på Lounis hör till huset i Frigiliana där allt började för oss. I dag rymmer huset tre lägenheter och den lilla sviten Farah. Playa ligger nära havet i Nerja och från Family & Surf i Tarifa ser ni ut över Atlanten. Tillsammans med vårt team på plats tar vi hand om alla sex boenden så att ni kan rå om varandra.'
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
      en: 'Why AMARA?',
      de: 'Warum AMARA?',
      es: '¿Por qué AMARA?',
      nl: 'Waarom AMARA?',
      sv: 'Varför AMARA?'
    },
    imageAlt: {
      en: 'Colourful AMARA artwork with two painted hearts',
      de: 'Farbenfrohes AMARA-Gemälde mit zwei Herzen',
      es: 'Cuadro de AMARA con dos corazones de colores',
      nl: 'Kleurrijk schilderij van AMARA met twee harten',
      sv: 'Färgstark AMARA-målning med två hjärtan'
    },
    lead: {
      en: 'The name AMARA reminds us of the Spanish word “amar”, meaning “to love”.',
      de: 'AMARA erinnert uns an das spanische Wort „amar“. Es bedeutet „lieben“.',
      es: 'Nos gusta que al decir AMARA se oiga la palabra «amar».',
      nl: 'AMARA doet ons denken aan het Spaanse woord amar. Het betekent ‘liefhebben’.',
      sv: 'AMARA får oss att tänka på det spanska ordet amar, att älska.'
    },
    paragraphs: {
      en: [
        'Sometimes it’s as simple as lingering over breakfast on your terrace at Zaid. At Maha you can cook dinner together in the outdoor kitchen. At Family & Surf in Tarifa you can watch the sun set over the Atlantic from the balcony. In winter you can come inside and light the fire. The apartment has two bedrooms and sleeps up to four, so there’s room for little ones too.',
        'Between work trips and holidays, we’ve learnt what makes us feel at home when we’re away. We start with a comfortable bed, a hot shower, fast Wi-Fi and a spotlessly clean space. Your feedback helps us see what else would make a difference.',
        'A private terrace might be just what you want for a honeymoon or an anniversary. If you’re coming for a wedding in Frigiliana, the walk home through the old town matters too. Before you book, you can see how to reach your door and where you’ll encounter steps.'
      ],
      de: [
        'Manchmal heißt das für uns, nach dem Frühstück auf der Terrasse von Zaid einfach noch eine Stunde sitzen zu bleiben. Bei Maha könnt ihr in der Außenküche zusammen kochen. Vom Balkon von Family & Surf in Tarifa seht ihr die Sonne im Atlantik versinken. Im Winter könnt ihr danach drinnen den Kamin anmachen. Mit zwei Schlafzimmern und Platz für bis zu vier Personen eignet sich die Wohnung auch für Paare mit kleinen Kindern.',
        'Auf unseren Reisen, beruflich wie privat, merken wir schnell, was uns unterwegs fehlt. Deshalb gehören ein bequemes Bett, eine heiße Dusche, schnelles WLAN und eine gründlich gereinigte Unterkunft für uns dazu. Was euren Aufenthalt noch schöner macht, erfahren wir aus euren Rückmeldungen.',
        'Für die Flitterwochen oder zum Hochzeitstag wünscht ihr euch vielleicht eine Terrasse für euch allein. Seid ihr zu einer Hochzeit in Frigiliana eingeladen, interessiert euch auch der Heimweg durch die Altstadt. Wie ihr zu eurer Unterkunft kommt und welche Stufen euch erwarten, lest ihr schon vor der Buchung.'
      ],
      es: [
        'A veces basta con alargar el desayuno una hora más en la terraza de Zaid. En Maha podéis preparar juntos la cena en la cocina al aire libre. Y en Tarifa, desde el balcón de Family & Surf, podéis ver cómo se pone el sol sobre el Atlántico. En invierno, al entrar, podéis encender la chimenea. Con dos dormitorios y espacio para cuatro personas, también es una buena opción si viajáis con niños pequeños.',
        'Viajando por trabajo y por placer hemos aprendido qué echamos de menos fuera de casa. Por eso cuidamos tanto la limpieza, elegimos camas cómodas y nos aseguramos de que tengáis una buena ducha de agua caliente y wifi rápido. Vuestros comentarios nos ayudan a seguir mejorando.',
        'Quizá os apetezca una terraza para vosotros solos en vuestra luna de miel o para celebrar un aniversario. Si venís a una boda en Frigiliana, también importa cómo volveréis a casa por las calles del casco antiguo. Antes de reservar podéis consultar cómo se accede a cada alojamiento y qué tramos de escaleras hay.'
      ],
      nl: [
        'Voor ons is dat soms gewoon na het ontbijt nog een uur op het terras van Zaid blijven zitten. Bij Maha kunnen jullie samen koken in de buitenkeuken. In Tarifa zien jullie vanaf het balkon van Family & Surf de zon in de Atlantische Oceaan zakken. ’s Winters kunnen jullie daarna binnen de haard aansteken. Met twee slaapkamers en plaats voor vier personen is het appartement ook geschikt voor stellen met kleine kinderen.',
        'Op zakenreis en op vakantie merken we wat we van thuis missen. Daarom zorgen we voor een goed bed, een warme douche, snelle wifi en een brandschoon verblijf. Uit jullie reacties leren we wat er nog beter kan.',
        'Voor jullie huwelijksreis of trouwdag willen jullie misschien graag een terras voor jullie alleen. Komen jullie naar Frigiliana voor een bruiloft, dan is het ook fijn om te weten hoe de wandeling terug door de oude dorpskern eruitziet. Bij elk verblijf beschrijven we de toegang en de trappen, zodat jullie dat al vóór het boeken weten.'
      ],
      sv: [
        'För oss kan det vara så enkelt som att sitta kvar en timme till efter frukosten på terrassen på Zaid. På Maha kan ni laga middag tillsammans i uteköket. Från balkongen på Family & Surf i Tarifa ser ni solen gå ner över Atlanten. På vintern kan ni sedan gå in och tända en brasa. Med två sovrum och plats för fyra passar lägenheten också för er som reser med små barn.',
        'När vi reser i jobbet eller på semestern märker vi vad vi saknar hemifrån. Därför ser vi till att ni kommer till ett välstädat boende med en skön säng, en varm dusch och snabbt wifi. Era synpunkter hjälper oss att förstå vad vi kan göra bättre.',
        'På bröllopsresan eller bröllopsdagen vill ni kanske ha en terrass för er själva. Ska ni på bröllop i Frigiliana spelar också promenaden hem genom gamla stan roll. I beskrivningen av varje boende ser ni redan före bokningen hur ni tar er dit och vilka trappor som finns på vägen.'
      ]
    },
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
          nl: 'Jullie huwelijksverjaardag vieren in Andalusië',
          sv: 'Fira årsdagen av ert bröllop i Andalusien'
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
    title: { en: 'Hi, I’m Robert', de: 'Hallo, ich bin Robert', es: 'Hola, soy Robert', nl: 'Hoi, ik ben Robert', sv: 'Hej, jag heter Robert' },
    role: { en: 'Robert Sebastian Böhmer · Your host at AMARA', de: 'Robert Sebastian Böhmer · Euer Gastgeber bei AMARA', es: 'Robert Sebastian Böhmer · Vuestro anfitrión en AMARA', nl: 'Robert Sebastian Böhmer · Jullie gastheer bij AMARA', sv: 'Robert Sebastian Böhmer · Er värd på AMARA' },
    imageAlt: { en: 'Robert, your host at AMARA', de: 'Robert, euer Gastgeber bei AMARA', es: 'Robert, vuestro anfitrión en AMARA', nl: 'Robert, jullie gastheer bij AMARA', sv: 'Robert, er värd på AMARA' },
    contactLabel: { en: 'Write to me', de: 'Schreibt mir', es: 'Escribidme', nl: 'Mail me gerust', sv: 'Skriv till mig' },
    contact: {
      en: 'You can write to me in English, German or Spanish. If you book directly with us, I answer your messages myself, usually within an hour.',
      de: 'Ihr könnt mir auf Deutsch, Englisch oder Spanisch schreiben. Wenn ihr direkt bei uns bucht, antworte ich euch persönlich, meist innerhalb einer Stunde.',
      es: 'Podéis escribirme en español, alemán o inglés. Si reserváis directamente con nosotros, os contesto yo mismo, por lo general en menos de una hora.',
      nl: 'Jullie kunnen me in het Duits, Engels of Spaans schrijven. Als jullie rechtstreeks bij ons boeken, antwoord ik zelf, meestal binnen een uur.',
      sv: 'Ni kan skriva till mig på tyska, engelska eller spanska. Bokar ni direkt hos oss svarar jag själv, oftast inom en timme.'
    },
    paragraphs: {
      en: [
        'In 2020, my girlfriend at the time and I were driving to Tarifa. We wanted to see some of Andalusia’s white villages along the way. Frigiliana was meant to be a quick stop.',
        'I fell in love with the way the whitewashed houses climb the hillside, one above the other, with narrow flights of steps winding between them. It’s hard to put into words how beautiful it all looks in the evening light, or how much at peace I feel there.',
        'That very week, a house in the old quarter came up for sale. I bought it before we left. We started restoring the house in the middle of the pandemic and finished in 2022. In the oldest part of the house we uncovered Moorish stonework and the original floor tiles. We kept both, and you can still see them in Lounis.',
        'While the work was going on, we often stayed in an apartment in Nerja. When I found out it was for sale too, I bought it. In May 2021, while the house in Frigiliana was still a building site, we welcomed our very first guests in Nerja. One of my favourite things about Nerja is sitting down at a bar in the evening, ordering a beer and seeing which tapa comes with it.',
        'And Tarifa? To me, it’s still the most beautiful place in the world. There’s nowhere I’d rather go kitesurfing. My friend Mark founded Tarifa Surf Club, and we can put you in touch with him for lessons or equipment.',
        'I also work as a freelance management consultant and divide my time between Munich, Garmisch-Partenkirchen and Andalusia. I’m there regularly to make sure everything is ready for you.'
      ],
      de: [
        '2020 war ich mit meiner damaligen Freundin auf dem Weg nach Tarifa. Wir wollten unterwegs ein paar der weißen Dörfer Andalusiens sehen. Frigiliana war eigentlich nur als kurzer Zwischenstopp gedacht.',
        'Ich habe mich auf Anhieb in die Architektur des Ortes verliebt. Die weißen Häuser schmiegen sich an den Hang, eines über dem anderen. Dazwischen winden sich schmale Treppengassen. Wie schön das alles im Abendlicht ist und wie viel Ruhe und Frieden ich dort empfinde, kann ich kaum in Worte fassen.',
        'Genau in dieser Woche stand ein Haus in der Altstadt zum Verkauf. Noch bevor wir weiterfuhren, hatte ich es gekauft. Das war mitten in der Pandemie. Die Restaurierung dauerte bis 2022. Im ältesten Teil des Hauses haben wir maurisches Mauerwerk und die ursprünglichen Bodenfliesen freigelegt und erhalten. Beides könnt ihr heute in Lounis sehen.',
        'Während der Bauarbeiten haben wir oft in einer Wohnung in Nerja übernachtet. Als ich erfuhr, dass auch sie zum Verkauf stand, habe ich sie gekauft. So kam es, dass wir im Mai 2021 unsere ersten Gäste in Nerja begrüßt haben. Am liebsten setze ich mich dort abends in eine Bar, bestelle ein Bier und lasse mich überraschen, welche Tapa es dazu gibt.',
        'Und Tarifa? Für mich bis heute der schönste Ort der Welt. Nirgendwo gehe ich lieber kitesurfen. Mein Freund Mark hat den Tarifa Surf Club gegründet. Wenn ihr einen Kurs machen oder Material ausleihen möchtet, stellen wir gerne den Kontakt her.',
        'Neben AMARA arbeite ich als selbstständiger Unternehmensberater und pendle zwischen München, Garmisch-Partenkirchen und Andalusien. Ich bin regelmäßig in den Unterkünften und kümmere mich persönlich darum, dass dort alles stimmt.'
      ],
      es: [
        'En 2020 iba en coche a Tarifa con mi pareja de entonces. Queríamos conocer algunos de los pueblos blancos de Andalucía y en Frigiliana pensábamos parar solo un rato.',
        'Me enamoré de esas casas encaladas que van trepando por la ladera, una encima de otra, y de las estrechas escaleras que serpentean entre ellas. Me cuesta explicar lo bonito que es el pueblo a la luz del atardecer y la paz que siento allí a esa hora.',
        'Justo esa semana se vendía una casa en el casco antiguo. La compré antes de irnos, en plena pandemia. La restauración duró hasta 2022. En la parte más antigua de la casa sacamos a la luz los muros de mampostería morisca y el suelo de baldosas originales. Los conservamos y hoy podéis verlos en Lounis.',
        'Mientras duraron las obras solíamos alojarnos en un apartamento en Nerja. Al enterarme de que también estaba en venta, lo compré. Y así fue como recibimos a nuestros primeros huéspedes en Nerja en mayo de 2021. Lo que más me gusta al caer la tarde es sentarme en un bar, pedir una caña y ver qué tapa me ponen.',
        '¿Y Tarifa? Para mí sigue siendo el lugar más bonito del mundo. En ningún sitio disfruto tanto del kitesurf como allí. Mi amigo Mark fundó Tarifa Surf Club. Si queréis dar clases o alquilar material, os ponemos en contacto con él.',
        'Además de ocuparme de AMARA, trabajo por cuenta propia como consultor de empresas. Reparto mi tiempo entre Múnich, Garmisch-Partenkirchen y Andalucía. Visito los alojamientos con frecuencia y me encargo personalmente de que todo esté a punto.'
      ],
      nl: [
        'In 2020 reed ik met mijn toenmalige vriendin naar Tarifa. Onderweg wilden we een paar van de witte dorpen van Andalusië zien. In Frigiliana zouden we maar even stoppen.',
        'Ik was meteen weg van de witgekalkte huizen die tegen de heuvel zijn gebouwd, het ene boven het andere, met smalle trappen die ertussendoor slingeren. Ik kan bijna niet beschrijven hoe mooi het dorp is in het avondlicht en hoe ik er dan helemaal tot rust kom.',
        'Uitgerekend die week stond er een huis te koop in de oude dorpskern. Nog voor we vertrokken, had ik het gekocht. Het was midden in de pandemie. De restauratie duurde tot 2022. In het oudste deel van het huis legden we Moors metselwerk en de originele vloertegels bloot. We hebben beide behouden en jullie kunnen ze nog altijd zien in Lounis.',
        'Tijdens de verbouwing logeerden we vaak in een appartement in Nerja. Toen dat ook te koop bleek te staan, heb ik het gekocht. Zo ontvingen we onze eerste gasten in mei 2021 in Nerja. Daar ga ik ’s avonds het liefst in een bar zitten. Ik bestel een biertje en laat me verrassen door de tapa die ik erbij krijg.',
        'En Tarifa? Voor mij nog altijd de mooiste plek ter wereld. Nergens ga ik liever kitesurfen. Mijn vriend Mark heeft Tarifa Surf Club opgericht. Als jullie les willen nemen of materiaal willen huren, brengen we jullie graag met hem in contact.',
        'Naast mijn werk voor AMARA ben ik zelfstandig organisatieadviseur. Ik verdeel mijn tijd tussen München, Garmisch-Partenkirchen en Andalusië. Ik kom er regelmatig en zorg er zelf voor dat alles in orde is.'
      ],
      sv: [
        'År 2020 var jag och min dåvarande flickvän på väg till Tarifa med bil. Vi ville se några av Andalusiens vita byar på vägen. I Frigiliana hade vi bara tänkt stanna en liten stund.',
        'Jag föll direkt för de vitkalkade husen som klättrar uppför sluttningen, det ena ovanför det andra, och de smala trapporna som slingrar sig fram mellan dem. Det är svårt att sätta ord på hur vacker byn är i kvällsljuset och vilket lugn jag känner där när dagen går mot sitt slut.',
        'Just den veckan var ett hus i gamla stan till salu. Jag köpte det innan vi åkte vidare, mitt under pandemin. Vi restaurerade huset fram till 2022. I den äldsta delen av huset tog vi fram moriskt murverk och de ursprungliga golvplattorna. Vi bevarade båda och än i dag kan ni se dem i Lounis.',
        'Medan arbetet pågick bodde vi ofta i en lägenhet i Nerja. När jag fick veta att den också var till salu köpte jag den. Så kom det sig att vi tog emot våra allra första gäster i Nerja i maj 2021. Där avslutar jag helst dagen med att slå mig ner på en bar, beställa en öl och se vilken tapa jag får till.',
        'Och Tarifa? För mig är det fortfarande världens vackraste plats. Jag kitesurfar allra helst där. Min vän Mark grundade Tarifa Surf Club. Vill ni ta lektioner eller hyra utrustning förmedlar vi gärna kontakten.',
        'Vid sidan av AMARA arbetar jag som fristående managementkonsult. Jag delar min tid mellan München, Garmisch-Partenkirchen och Andalusien. Jag besöker boendena regelbundet och ser själv till att allt är i ordning.'
      ]
    },
    links: [
      { token: 'location_frigiliana', label: { en: 'Discover Frigiliana', de: 'Frigiliana entdecken', es: 'Descubrir Frigiliana', nl: 'Ontdek Frigiliana', sv: 'Upptäck Frigiliana' } },
      { token: 'location_nerja', label: { en: 'Discover Nerja', de: 'Nerja entdecken', es: 'Descubrir Nerja', nl: 'Ontdek Nerja', sv: 'Upptäck Nerja' } },
      { token: 'location_tarifa', label: { en: 'Discover Tarifa', de: 'Tarifa entdecken', es: 'Descubrir Tarifa', nl: 'Ontdek Tarifa', sv: 'Upptäck Tarifa' } }
    ],
    stats: [
      {
        id: 'motto',
        label: { en: 'My motto', de: 'Mein Lebensmotto', es: 'Mi lema', nl: 'Mijn levensmotto', sv: 'Mitt motto' },
        value: { en: 'Be good to you.', de: 'Be good to you.', es: 'Be good to you.', nl: 'Be good to you.', sv: 'Be good to you.' }
      },
      {
        id: 'dream-trip',
        label: { en: 'My dream trip', de: 'Mein Reisetraum', es: 'Mi viaje soñado', nl: 'Mijn droomreis', sv: 'Min drömresa' },
        value: { en: 'Everest Base Camp', de: 'Zum Basislager am Mount Everest', es: 'Al campamento base del Everest', nl: 'Naar het basiskamp van de Mount Everest', sv: 'Till Mount Everests basläger' }
      },
      {
        id: 'interests',
        label: { en: 'In my spare time', de: 'In meiner Freizeit', es: 'En mi tiempo libre', nl: 'In mijn vrije tijd', sv: 'På fritiden' },
        value: { en: 'Cooking, cycling and skateboarding', de: 'Kochen, Radfahren und Skateboarden', es: 'Cocinar, ir en bici y montar en monopatín', nl: 'Koken, fietsen en skateboarden', sv: 'Laga mat, cykla och åka skateboard' }
      },
      {
        id: 'dogs',
        label: { en: 'I have a soft spot for', de: 'Mein Herz schlägt für', es: 'Mi debilidad', nl: 'Ik heb een zwak voor', sv: 'Jag är svag för' },
        value: { en: 'Large Münsterländer dogs', de: 'Große Münsterländer', es: 'Los perros de raza münsterländer grande', nl: 'Grote münsterlanders', sv: 'Grosser münsterländer' }
      }
    ],
    subtitle: {
      en: 'How we look after you',
      de: 'Wer kümmert sich vor Ort um euch?',
      es: '¿Quién os atiende durante la estancia?',
      nl: 'Wie staat er voor jullie klaar?',
      sv: 'Vilka finns där för er under vistelsen?'
    },
    teamItems: [
      {
        title: { en: 'Our local team', de: 'Unser Team vor Ort', es: 'Nuestro equipo local', nl: 'Ons team ter plaatse', sv: 'Vårt team på plats' },
        copy: {
          en: 'We’ve worked with the same local partners since our very first guests arrived. They know all six places inside out and take care of the cleaning, laundry and maintenance.',
          de: 'Schon als unsere ersten Gäste ankamen, war unser heutiges Team dabei. Unsere Partner vor Ort kennen jede Unterkunft bis ins Detail und kümmern sich um Reinigung, Wäsche und Instandhaltung.',
          es: 'Desde que recibimos a los primeros huéspedes trabajamos con el mismo equipo local. Conoce cada alojamiento al detalle y se ocupa de la limpieza, la colada y el mantenimiento.',
          nl: 'Al sinds onze eerste gasten werken we met dezelfde mensen ter plaatse. Zij kennen alle zes de plekken door en door en zorgen voor de schoonmaak, de was en het onderhoud.',
          sv: 'Vi har arbetat med samma personer på plats sedan våra första gäster kom. De känner varje boende utan och innan och sköter städning, tvätt och underhåll.'
        }
      },
      {
        title: { en: 'On arrival', de: 'Bei eurer Ankunft', es: 'A vuestra llegada', nl: 'Bij aankomst', sv: 'När ni kommer fram' },
        copy: {
          en: 'Your booking confirmation tells you when you can check in. From then on, you can let yourselves in whenever you arrive.',
          de: 'Ab der Check-in-Zeit in eurer Buchungsbestätigung könnt ihr selbstständig einchecken. So bleibt ihr bei der Anreise flexibel.',
          es: 'Podéis entrar por vuestra cuenta a partir de la hora indicada en la confirmación de reserva, sin quedar con nadie para recoger las llaves.',
          nl: 'Vanaf de inchecktijd in jullie boekingsbevestiging kunnen jullie zelf naar binnen. Jullie hoeven dus geen afspraak te maken om de sleutel op te halen.',
          sv: 'Från den incheckningstid som står i bokningsbekräftelsen kan ni checka in själva. Ni slipper passa en tid för att hämta nyckeln.'
        }
      },
      {
        title: { en: 'If you need a hand', de: 'Wenn ihr Hilfe braucht', es: 'Si necesitáis ayuda', nl: 'Als jullie hulp nodig hebben', sv: 'Om ni behöver hjälp' },
        copy: {
          en: 'Message us before you arrive or while you’re here. If something needs fixing, we’ll arrange for the right person to take care of it as soon as possible.',
          de: 'Schreibt uns gern schon vor der Anreise oder während eures Aufenthalts. Wenn etwas repariert werden muss, organisieren wir so schnell wie möglich Hilfe vor Ort.',
          es: 'Podéis escribirnos antes de llegar y durante la estancia. Si hace falta arreglar algo, nos encargamos de que vaya la persona adecuada cuanto antes.',
          nl: 'Stuur ons gerust een bericht voor of tijdens jullie verblijf. Moet er iets gerepareerd worden, dan regelen we zo snel mogelijk dat er iemand langskomt.',
          sv: 'Skriv gärna till oss före eller under vistelsen. Behöver något lagas ser vi till att rätt person kommer dit så snart som möjligt.'
        }
      }
    ],
    rating: {
      en: `${airbnbRatingLabel.en}/5 from ${airbnbReviewEvidence.reviewCountLabel} Airbnb reviews`,
      de: `${airbnbRatingLabel.de}/5 aus ${airbnbReviewEvidence.reviewCountLabel} Airbnb-Bewertungen`,
      es: `${airbnbRatingLabel.es}/5 en ${airbnbReviewEvidence.reviewCountLabel} evaluaciones de Airbnb`,
      nl: `${airbnbRatingLabel.nl}/5 uit ${airbnbReviewEvidence.reviewCountLabel} Airbnb-beoordelingen`,
      sv: `${airbnbRatingLabel.sv}/5 från ${airbnbReviewEvidence.reviewCountLabel} omdömen på Airbnb`
    }
  },
  sustainability: {
    title: {
      en: 'Water, energy and waste',
      de: 'Wasser, Energie und Abfall',
      es: 'Agua, energía y residuos',
      nl: 'Water, energie en afval',
      sv: 'Vatten, energi och avfall'
    },
    lead: {
      en: 'We choose fittings and appliances that use less water and electricity. In the bathroom we refill the dispensers to cut down on packaging.',
      de: 'Wir wählen Duschköpfe und Geräte, die wenig Wasser und Strom verbrauchen. Im Bad füllen wir die Spender wieder auf und sparen so Verpackungen.',
      es: 'Elegimos duchas y electrodomésticos de bajo consumo. En el baño rellenamos los dispensadores para reducir los residuos de envases.',
      nl: 'We kiezen voor waterbesparende douchekoppen en energiezuinige apparaten. In de badkamer vullen we de dispensers bij om verpakkingen te besparen.',
      sv: 'Vi väljer vattensnåla armaturer och energisnåla vitvaror. I badrummet fyller vi på behållarna för att minska mängden förpackningar.'
    },
    listColumns: [
      {
        label: { en: 'Energy', de: 'Energie', es: 'Energía', nl: 'Energie', sv: 'Energi' },
        items: [
          { en: 'LED lighting', de: 'LED-Beleuchtung', es: 'Iluminación LED', nl: 'LED-verlichting', sv: 'LED-belysning' },
          { en: 'Efficient appliances', de: 'Effiziente Geräte', es: 'Electrodomésticos eficientes', nl: 'Efficiënte apparaten', sv: 'Effektiva apparater' }
        ]
      },
      {
        label: { en: 'Water & Waste', de: 'Wasser & Abfall', es: 'Agua y residuos', nl: 'Water & afval', sv: 'Vatten & avfall' },
        items: [
          { en: 'Low-flow showers', de: 'Wassersparende Duschen', es: 'Duchas de bajo caudal', nl: 'Waterbesparende douches', sv: 'Snålspolande duschar' },
          { en: 'Recycling', de: 'Recycling', es: 'Reciclaje', nl: 'Recycling', sv: 'Återvinning' },
          { en: 'Toiletries in refillable containers', de: 'Nachfüllbare Pflegeprodukte', es: 'Productos de aseo en envases recargables', nl: 'Verzorgingsproducten in navulbare verpakkingen', sv: 'Hygienprodukter i påfyllningsbara behållare' },
        ]
      }
    ]
  },
  closingCta: {
    title: { en: 'A few days together', de: 'Ein paar Tage zu zweit', es: 'Unos días para dos', nl: 'Een paar dagen samen', sv: 'Några dagar på tu man hand' },
    paragraphs: {
      en: [
        'When the evening light falls on the whitewashed houses, take the long way home through Frigiliana’s old quarter. Back at Lounis, those two chairs in the courtyard are yours.'
      ],
      de: [
        'Wenn das Abendlicht auf die weißen Häuser fällt, lohnt sich auf dem Heimweg ein kleiner Umweg durch die Altstadt von Frigiliana. Zurück in Lounis gehören die beiden Stühle im Innenhof euch.'
      ],
      es: [
        'Cuando la luz del atardecer ilumina las casas blancas de Frigiliana, apetece alargar el paseo de vuelta por el casco antiguo. En el patio de Lounis os esperan esas dos sillas.'
      ],
      nl: [
        'Als het avondlicht op de witte huizen van Frigiliana valt, is het heerlijk om op de terugweg nog even door de oude straatjes te dwalen. Op de patio van Lounis staan die twee stoelen voor jullie klaar.'
      ],
      sv: [
        'När kvällsljuset faller över de vita husen i Frigiliana är det fint att ta en liten omväg hem genom gamla stan. På innergården på Lounis väntar de två stolarna på er.'
      ]
    },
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
