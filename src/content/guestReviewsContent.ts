import type { LocalizedText } from '../types/content';
import type { AmaraAuthoringSeo } from '../types/seo';
import {
  airbnbCheckedAtLabel,
  airbnbRatingLabel,
  airbnbReviewEvidence
} from './reviewEvidence';
import { trustLabels } from './trustLabels';
export const guestReviewsSeo: AmaraAuthoringSeo = {
  version: '2026-03-23-reviews-v1.0-C',
  pageType: 'C',
  entityKey: 'amara-brand',
  languages: {
    en: {
      title: `${airbnbReviewEvidence.reviewCountLabel} Guest Reviews – Frigiliana, Nerja, Tarifa`,
      description: `${airbnbReviewEvidence.reviewCountLabel} guest reviews for AMARA stays in Frigiliana, Nerja and Tarifa — read them on our public Airbnb profile, plus our Booking.com awards.`,
      robots: 'index, follow',
      canonical: 'auto'
    },
    de: {
      title: `${airbnbReviewEvidence.reviewCountLabel} Gästebewertungen – Frigiliana, Nerja, Tarifa`,
      description: `${airbnbReviewEvidence.reviewCountLabel} Gästebewertungen zu den AMARA-Unterkünften in Frigiliana, Nerja und Tarifa – im öffentlichen Airbnb-Profil nachzulesen, dazu die Auszeichnungen von Booking.com.`,
      robots: 'index, follow',
      canonical: 'auto'
    },
    es: {
      title: `${airbnbReviewEvidence.reviewCountLabel} reseñas – Frigiliana, Nerja, Tarifa`,
      description: `${airbnbReviewEvidence.reviewCountLabel} reseñas de los alojamientos AMARA en Frigiliana, Nerja y Tarifa: podéis leerlas en nuestro perfil público de Airbnb y consultar los premios de Booking.com.`,
      robots: 'index, follow',
      canonical: 'auto'
    },
    nl: {
      title: `${airbnbReviewEvidence.reviewCountLabel} gastbeoordelingen – Frigiliana, Nerja, Tarifa`,
      description: `${airbnbReviewEvidence.reviewCountLabel} gastbeoordelingen over de AMARA-verblijven in Frigiliana, Nerja en Tarifa — na te lezen op ons openbare Airbnb-profiel, plus onze Booking.com-awards.`,
      robots: 'index, follow',
      canonical: 'auto'
    },
    sv: {
      title: `${airbnbReviewEvidence.reviewCountLabel} gästrecensioner – Frigiliana, Nerja, Tarifa`,
      description: `${airbnbReviewEvidence.reviewCountLabel} gästrecensioner om AMARA-boenden i Frigiliana, Nerja och Tarifa — läs dem på vår offentliga Airbnb-profil och se våra utmärkelser från Booking.com.`,
      robots: 'index, follow',
      canonical: 'auto'
    }
  },
  ogImage: '/images/hero-frigiliana.jpg'
};

export const guestReviewsCopy = {
  hero: {
    subtitle: {
      en: 'What our guests enjoy at AMARA',
      de: 'Was unsere Gäste bei AMARA besonders genießen.',
      es: 'Lo que más disfrutan nuestros huéspedes en AMARA',
      nl: 'Waar onze gasten bij AMARA van genieten',
      sv: 'Vad våra gäster uppskattar hos AMARA'
    },
    title: {
      en: `${airbnbReviewEvidence.reviewCountLabel} Guest Reviews`,
      de: `${airbnbReviewEvidence.reviewCountLabel} Gäste&shy;bewertungen`,
      es: `${airbnbReviewEvidence.reviewCountLabel} reseñas de huéspedes`,
      nl: `${airbnbReviewEvidence.reviewCountLabel} gast&shy;beoordelingen`,
      sv: `${airbnbReviewEvidence.reviewCountLabel} gästrecensioner`
    },
    lead: {
      en: 'The people who have stayed with us know our places best. They write about the time they spent on the terrace, the feel of the rooms, a good night’s sleep and the care they received along the way.',
      de: 'Die schönsten Einblicke in unsere Unterkünfte geben euch die Menschen, die schon bei uns gewohnt haben. Sie erzählen von schönen Stunden auf der Terrasse, gemütlichen Räumen, gutem Schlaf und der persönlichen Betreuung während ihres Aufenthalts.',
      es: 'Quienes ya se han alojado con nosotros son quienes mejor conocen estos lugares. Nos hablan de las horas en la terraza, del ambiente de los espacios, de lo bien que durmieron y de la atención que recibieron durante la estancia.',
      nl: 'Wie al eens bij ons heeft gelogeerd, kan het best vertellen hoe het hier is. Onze gasten schrijven over fijne uren op het terras, de sfeer in de kamers, hoe goed ze sliepen en het persoonlijke contact tijdens hun verblijf.',
      sv: 'De som redan har bott hos oss berättar bäst hur det känns här. De skriver om stunderna på terrassen, ombonade rum, god sömn och det personliga bemötandet under vistelsen.'
    },
    supportText: {
      en: 'The reviews are available on our public Airbnb host profile, where you can read them directly.',
      de: 'Die Bewertungen findet ihr in unserem öffentlich zugänglichen Airbnb-Gastgeberprofil und könnt sie dort direkt nachlesen.',
      es: 'Las reseñas están disponibles en nuestro perfil público de anfitrión en Airbnb, donde podéis leerlas directamente.',
      nl: 'De beoordelingen staan op ons openbare Airbnb-hostprofiel, waar jullie ze rechtstreeks kunnen nalezen.',
      sv: 'Omdömena finns på vår offentliga värdprofil på Airbnb, där ni kan läsa dem direkt.'
    },
    ctaAbout: trustLabels.about,
    ctaBenefits: trustLabels.direct_booking_benefits
  },
  sections: {
    summaryTitle: {
      en: 'Reviews at a glance',
      de: 'Bewertungen auf einen Blick',
      es: 'Las reseñas de un vistazo',
      nl: 'Beoordelingen in één oogopslag',
      sv: 'Omdömen i korthet'
    },
    summaryLead: {
      en: `★ ${airbnbRatingLabel.en} / 5 • ${airbnbReviewEvidence.reviewCountLabel} guest reviews`,
      de: `★ ${airbnbRatingLabel.de} / 5 • ${airbnbReviewEvidence.reviewCountLabel} Gästebewertungen`,
      es: `★ ${airbnbRatingLabel.es} / 5 • ${airbnbReviewEvidence.reviewCountLabel} reseñas de huéspedes`,
      nl: `★ ${airbnbRatingLabel.nl} / 5 • ${airbnbReviewEvidence.reviewCountLabel} gastbeoordelingen`,
      sv: `★ ${airbnbRatingLabel.sv} / 5 • ${airbnbReviewEvidence.reviewCountLabel} gästrecensioner`
    },
    evidenceSource: {
      en: `Source: public Airbnb host profile · checked ${airbnbCheckedAtLabel.en}`,
      de: `Quelle: öffentliches Airbnb-Gastgeberprofil · geprüft am ${airbnbCheckedAtLabel.de}`,
      es: `Fuente: perfil público de anfitrión en Airbnb · consultado el ${airbnbCheckedAtLabel.es}`,
      nl: `Bron: openbaar Airbnb-hostprofiel · geraadpleegd op ${airbnbCheckedAtLabel.nl}`,
      sv: `Källa: offentlig värdprofil på Airbnb · kontrollerad ${airbnbCheckedAtLabel.sv}`
    },
    summaryBodyOne: {
      en: 'The figures give a quick overview. The individual guest experiences tell you more.',
      de: 'Die Zahlen geben einen schnellen Überblick. Mehr erzählen die persönlichen Erfahrungen der einzelnen Gäste.',
      es: 'Las cifras ofrecen una visión rápida. Las experiencias personales de cada huésped cuentan el resto.',
      nl: 'De cijfers geven een snel overzicht. De persoonlijke ervaringen van gasten vertellen meer.',
      sv: 'Siffrorna ger en snabb överblick. Gästernas personliga upplevelser berättar mer.'
    },
    reviewsTitle: {
      en: 'Three guests, in their own words',
      de: 'Drei Stimmen von Gästen',
      es: 'Tres huéspedes, en sus propias palabras',
      nl: 'Drie gasten aan het woord',
      sv: 'Tre gäster med egna ord'
    },
    reviewsNote: {
      en: 'Translated from the original.',
      de: 'Aus dem Original übersetzt.',
      es: 'Traducidas del original.',
      nl: 'Vertaald uit het origineel.',
      sv: 'Översatt från originalet.'
    },
    mentionsTitle: {
      en: 'What guests write about',
      de: 'Worüber unsere Gäste schreiben',
      es: 'De qué hablan nuestros huéspedes',
      nl: 'Waar onze gasten over schrijven',
      sv: 'Vad våra gäster skriver om'
    },
    awardsTitle: {
      en: 'Five awards — thanks to your reviews',
      de: 'Fünf Auszeichnungen – dank eurer Bewertungen',
      es: 'Cinco premios, gracias a vuestras reseñas',
      nl: 'Vijf awards — dankzij jullie beoordelingen',
      sv: 'Fem utmärkelser – tack vare era omdömen'
    },
    awardsBody: {
      en: 'In 2026, five AMARA stays received a Booking.com Traveller Review Award. The recognition is based on the experiences you shared after your stay. Thank you for sharing them with other couples and with us.',
      de: '2026 wurden fünf AMARA-Unterkünfte mit einem Booking.com Traveller Review Award ausgezeichnet. Diese Anerkennung beruht auf den Erfahrungen, die ihr nach eurem Aufenthalt geteilt habt. Danke, dass ihr sie mit anderen Paaren und mit uns teilt.',
      es: 'En 2026, cinco alojamientos AMARA recibieron un Traveller Review Award de Booking.com. Este reconocimiento se basa en las experiencias que compartisteis después de vuestra estancia. Gracias por compartirlas con otras parejas y con nosotros.',
      nl: 'In 2026 ontvingen vijf AMARA-verblijven een Booking.com Traveller Review Award. Deze erkenning is gebaseerd op de ervaringen die jullie na jullie verblijf deelden. Dank jullie wel dat jullie die met andere stellen en met ons delen.',
      sv: 'År 2026 fick fem AMARA-boenden en Booking.com Traveller Review Award. Utmärkelsen bygger på de erfarenheter ni delade efter er vistelse. Tack för att ni delar dem med andra par och med oss.'
    },
    awardsSource: {
      en: 'Evidence: official Booking.com Traveller Review Awards 2026 certificates for five AMARA stays.',
      de: 'Nachweis: offizielle Booking.com-Zertifikate der Traveller Review Awards 2026 für fünf AMARA-Unterkünfte.',
      es: 'Prueba: certificados oficiales de los Traveller Review Awards 2026 de Booking.com para cinco alojamientos AMARA.',
      nl: 'Bewijs: officiële Booking.com-certificaten van de Traveller Review Awards 2026 voor vijf AMARA-verblijven.',
      sv: 'Underlag: officiella Booking.com-certifikat för Traveller Review Awards 2026 för fem AMARA-boenden.'
    },
    awardImageAlt: {
      en: 'Booking.com Traveller Review Award 2026 for {stay}, rated {score} out of 10',
      de: 'Booking.com Traveller Review Award 2026 für {stay} mit {score} von 10 Punkten',
      es: 'Traveller Review Award 2026 de Booking.com para {stay}, con una puntuación de {score} sobre 10',
      nl: 'Booking.com Traveller Review Award 2026 voor {stay}, beoordeeld met {score} van 10',
      sv: 'Booking.com Traveller Review Award 2026 för {stay}, med betyget {score} av 10'
    },
    awardLinkLabel: {
      en: 'View {stay}',
      de: '{stay} ansehen',
      es: 'Ver {stay}',
      nl: 'Bekijk {stay}',
      sv: 'Se {stay}'
    },
    nextTitle: {
      en: 'Stays and availability',
      de: 'Unterkünfte und Verfügbarkeit',
      es: 'Alojamientos y disponibilidad',
      nl: 'Verblijven en beschikbaarheid',
      sv: 'Boenden och tillgänglighet'
    },
    nextLead: {
      en: 'Six stays in Frigiliana, Nerja and Tarifa, with current prices for your dates.',
      de: 'Sechs Unterkünfte in Frigiliana, Nerja und Tarifa – mit aktuellen Preisen für eure Reisedaten.',
      es: 'Seis alojamientos en Frigiliana, Nerja y Tarifa, con precios actuales para vuestras fechas.',
      nl: 'Zes verblijven in Frigiliana, Nerja en Tarifa, met actuele prijzen voor jullie reisdata.',
      sv: 'Sex boenden i Frigiliana, Nerja och Tarifa, med aktuella priser för era datum.'
    },
    ctaBook: trustLabels.book,
    ctaExplore: trustLabels.romantic_hideaways,
    ctaBenefits: trustLabels.direct_booking_benefits
  },
  reviews: [
    {
      id: 'lina',
      theme: {
        en: 'A terrace to remember',
        de: 'Eine Terrasse, die in Erinnerung bleibt',
        es: 'Una terraza para recordar',
        nl: 'Een terras dat je bijblijft',
        sv: 'En terrass att minnas'
      },
      meta: {
        en: 'Lina - Madrid, Spain',
        de: 'Lina - Madrid, Spanien',
        es: 'Lina - Madrid, España',
        nl: 'Lina - Madrid, Spanje',
        sv: 'Lina - Madrid, Spanien'
      },
      copy: {
        en: "Robert's place is one of the most amazing stays I've ever had! The home is magical, the cleanliness is impeccable, and Frigiliana is in the top three most beautiful villages I've ever visited. The apartment has the comfort of a 5-star stay and the terrace left us speechless. We had an unforgettable time - thank you, Robert! We can't wait to come back soon.",
        de: 'Roberts Unterkunft war einer der beeindruckendsten Aufenthalte, die ich je hatte. Das Zuhause ist magisch, die Sauberkeit makellos, und Frigiliana gehört zu den drei schönsten Dörfern, die ich je besucht habe. Das Apartment bietet den Komfort eines 5-Sterne-Aufenthalts, und die Terrasse hat uns sprachlos gemacht. Es war unvergesslich - danke, Robert! Wir kommen sehr gern bald zurück.',
        es: '¡El alojamiento de Robert ha sido una de las estancias más increíbles que hemos vivido! La casa es mágica, la limpieza impecable y Frigiliana está entre los tres pueblos más bonitos que he visitado. El apartamento tiene confort de cinco estrellas y la terraza nos dejó sin palabras. Fue inolvidable. ¡Gracias, Robert! Estamos deseando volver pronto.',
        nl: 'Roberts accommodatie behoort tot de bijzonderste plekken waar ik ooit heb verbleven. Het huis is magisch, alles is onberispelijk schoon en Frigiliana behoort tot de drie mooiste dorpen die ik ooit heb bezocht. Het appartement biedt het comfort van een vijfsterrenverblijf en het terras maakte ons sprakeloos. We hadden een onvergetelijke tijd - dank je, Robert! We kijken ernaar uit om snel terug te komen.',
        sv: 'Roberts boende är en av de mest fantastiska platser jag någonsin har bott på. Hemmet är magiskt, allt är oklanderligt rent och Frigiliana är en av de tre vackraste byar jag har besökt. Lägenheten har samma komfort som ett femstjärnigt boende och terrassen gjorde oss mållösa. Vi hade en oförglömlig tid - tack, Robert! Vi längtar efter att snart komma tillbaka.'
      }
    },
    {
      id: 'scott-michelle',
      theme: {
        en: 'Calm and time together',
        de: 'Ruhe und gemeinsame Zeit',
        es: 'Calma y tiempo juntos',
        nl: 'Rust en tijd samen',
        sv: 'Lugn och tid tillsammans'
      },
      meta: {
        en: 'Scott & Michelle - Vancouver, Canada',
        de: 'Scott & Michelle - Vancouver, Kanada',
        es: 'Scott y Michelle - Vancouver, Canadá',
        nl: 'Scott & Michelle - Vancouver, Canada',
        sv: 'Scott & Michelle - Vancouver, Kanada'
      },
      copy: {
        en: 'This is not just a place to stay - it is a refuge that invites calm, connection, and gratitude. We carry this experience in our hearts and know we will return one day. Truly, it felt like paradise.',
        de: 'Das ist nicht nur ein Ort zum Übernachten - es ist ein Rückzugsort, der Ruhe, Verbundenheit und Dankbarkeit entstehen lässt. Wir tragen diese Erfahrung im Herzen und wissen, dass wir eines Tages zurückkehren werden. Es fühlte sich wirklich wie im Paradies an.',
        es: 'Esto no es solo un lugar para alojarse: es un refugio que invita a la calma, la conexión y la gratitud. Nos llevamos esta experiencia en el corazón y sabemos que volveremos algún día. De verdad, fue como estar en el paraíso.',
        nl: 'Dit is niet zomaar een plek om te verblijven - het is een toevluchtsoord dat uitnodigt tot rust, verbondenheid en dankbaarheid. We dragen deze ervaring in ons hart en weten dat we ooit zullen terugkeren. Het voelde werkelijk als een paradijs.',
        sv: 'Det här är inte bara en plats att bo på - det är en fristad som inbjuder till lugn, samhörighet och tacksamhet. Vi bär med oss upplevelsen i hjärtat och vet att vi kommer tillbaka en dag. Det kändes verkligen som ett paradis.'
      }
    },
    {
      id: 'linda',
      theme: {
        en: 'Design and hospitality',
        de: 'Gestaltung und Gastfreundschaft',
        es: 'Diseño y hospitalidad',
        nl: 'Inrichting en gastvrijheid',
        sv: 'Inredning och gästfrihet'
      },
      meta: {
        en: 'Linda - Rosrath, Germany',
        de: 'Linda - Rösrath, Deutschland',
        es: 'Linda - Rösrath, Alemania',
        nl: 'Linda - Rösrath, Duitsland',
        sv: 'Linda - Rösrath, Tyskland'
      },
      copy: {
        en: "The special aesthetic and atmosphere of the apartment and terrace - combined with real functionality - made it feel like a true home away from home. Robert's communication was always immediate, proactive, and extremely friendly. We would love to come back!",
        de: 'Die besondere Ästhetik und Atmosphäre von Apartment und Terrasse - kombiniert mit echter Funktionalität - machten den Aufenthalt zu einem zweiten Zuhause. Roberts Kommunikation war jederzeit schnell, proaktiv und außergewöhnlich freundlich. Wir kommen sehr gern wieder.',
        es: 'La estética y la atmósfera especiales del apartamento y la terraza, combinadas con una funcionalidad real, hicieron que nos sintiéramos como en casa. La comunicación de Robert fue siempre inmediata, proactiva y muy amable. Nos encantaría volver.',
        nl: 'De bijzondere esthetiek en sfeer van het appartement en het terras, gecombineerd met echte functionaliteit, gaven ons het gevoel echt thuis te zijn. Robert communiceerde altijd direct, proactief en bijzonder vriendelijk. We komen heel graag terug.',
        sv: 'Den speciella estetiken och atmosfären i lägenheten och på terrassen, i kombination med att allt också fungerade i praktiken, fick det att kännas som hemma, fast långt hemifrån. Roberts kommunikation var alltid omedelbar, proaktiv och mycket vänlig. Vi kommer gärna tillbaka.'
      }
    }
  ],
  proofPoints: [
    {
      id: 'time-together',
      title: {
        en: 'Time together',
        de: 'Gemeinsame Zeit',
        es: 'Tiempo juntos',
        nl: 'Tijd samen',
        sv: 'Tid tillsammans'
      },
      copy: {
        en: 'Scott and Michelle remember the calm they found here and the feeling of being closer together.',
        de: 'Scott und Michelle erzählen von der Ruhe und Verbundenheit, die sie bei ihrem Aufenthalt gespürt haben.',
        es: 'Scott y Michelle recuerdan la calma y la cercanía que sintieron durante su estancia.',
        nl: 'Scott en Michelle vertellen over de rust en verbondenheid die ze tijdens hun verblijf voelden.',
        sv: 'Scott och Michelle berättar om lugnet och samhörigheten de kände under vistelsen.'
      }
    },
    {
      id: 'terraces',
      title: {
        en: 'Terraces',
        de: 'Terrassen',
        es: 'Terrazas',
        nl: 'Terrassen',
        sv: 'Terrasser'
      },
      copy: {
        en: 'Both Lina and Linda single out the terrace in their reviews.',
        de: 'Lina und Linda heben in ihren Bewertungen beide die Terrasse hervor.',
        es: 'Tanto Lina como Linda destacan la terraza en sus reseñas.',
        nl: 'Zowel Lina als Linda noemt het terras als een van de bijzonderheden van hun verblijf.',
        sv: 'Både Lina och Linda lyfter fram terrassen i sina omdömen.'
      }
    },
    {
      id: 'character',
      title: {
        en: 'Character and atmosphere',
        de: 'Charakter und Atmosphäre',
        es: 'Carácter y ambiente',
        nl: 'Karakter en sfeer',
        sv: 'Karaktär och atmosfär'
      },
      copy: {
        en: 'Linda writes that the design and atmosphere of the apartment and terrace made her feel at home.',
        de: 'Linda schreibt, dass sie sich durch die Gestaltung und Atmosphäre von Wohnung und Terrasse wie zu Hause gefühlt hat.',
        es: 'Linda cuenta que el diseño y el ambiente del apartamento y la terraza hicieron que se sintiera como en casa.',
        nl: 'Linda schrijft dat de inrichting en sfeer van het appartement en het terras ervoor zorgden dat ze zich thuis voelde.',
        sv: 'Linda beskriver hur inredningen och atmosfären i lägenheten och på terrassen fick henne att känna sig hemma.'
      }
    },
    {
      id: 'sleep',
      title: {
        en: 'Quiet nights',
        de: 'Ruhige Nächte',
        es: 'Noches tranquilas',
        nl: 'Rustige nachten',
        sv: 'Lugna nätter'
      },
      copy: {
        en: 'Guests often mention how well they slept.',
        de: 'Gäste schreiben immer wieder, wie gut sie bei uns geschlafen haben.',
        es: 'Los huéspedes cuentan a menudo lo bien que han dormido.',
        nl: 'Gasten schrijven geregeld hoe goed ze bij ons hebben geslapen.',
        sv: 'Gäster nämner ofta hur bra de har sovit hos oss.'
      }
    },
    {
      id: 'hospitality',
      title: {
        en: 'Personal replies',
        de: 'Persönliche Antworten',
        es: 'Respuestas personales',
        nl: 'Persoonlijk antwoord',
        sv: 'Personliga svar'
      },
      copy: {
        en: 'Guests appreciate Robert’s quick, personal replies.',
        de: 'Gäste schätzen, dass Robert persönlich und zügig auf ihre Fragen antwortet.',
        es: 'Los huéspedes agradecen que Robert responda en persona y con rapidez a sus preguntas.',
        nl: 'Gasten waarderen het dat Robert hun vragen snel en persoonlijk beantwoordt.',
        sv: 'Gäster uppskattar att Robert svarar snabbt och personligen på deras frågor.'
      }
    },
    {
      id: 'cleanliness',
      title: {
        en: 'Cleanliness',
        de: 'Sauberkeit',
        es: 'Limpieza',
        nl: 'Netheid',
        sv: 'Renlighet'
      },
      copy: {
        en: 'Cleanliness is one of the details that keeps coming up in the reviews.',
        de: 'Die Sauberkeit gehört zu den Punkten, die in den Bewertungen immer wieder auftauchen.',
        es: 'La limpieza es uno de los detalles que se repiten en las reseñas.',
        nl: 'Netheid is een van de punten die in de beoordelingen steeds terugkomen.',
        sv: 'Renligheten är något som återkommer i omdömena.'
      }
    },
    {
      id: 'equipment',
      title: {
        en: 'Equipment that works well',
        de: 'Ausstattung, die im Alltag funktioniert',
        es: 'Equipamiento útil en el día a día',
        nl: 'Voorzieningen die in de praktijk werken',
        sv: 'Utrustning som fungerar i vardagen'
      },
      copy: {
        en: 'Guests appreciate finding the things they need and being able to use them straight away.',
        de: 'Gäste freuen sich, wenn sie die Dinge, die sie brauchen, gleich finden und benutzen können.',
        es: 'Los huéspedes agradecen encontrar lo que necesitan y poder usarlo enseguida.',
        nl: 'Gasten waarderen het dat ze meteen vinden wat ze nodig hebben en het direct kunnen gebruiken.',
        sv: 'Gäster uppskattar att de hittar det de behöver och kan använda det direkt.'
      }
    }
  ] satisfies { id: string; title: LocalizedText; copy: LocalizedText }[],
  awards: {
    frigiliana: [
      { name: 'AMARA Lounis', score: 9.8 },
      { name: 'AMARA Maha', score: 9.5 },
      { name: 'AMARA Zaid', score: 9.7 }
    ],
    coast: [
      { name: 'AMARA Playa', score: 9.4 },
      { name: 'AMARA Family & Surf', score: 9.6 }
    ]
  }
} as const;

export const guestReviewsTrustLinks = [
  { token: 'about', label: trustLabels.about.en },
  { token: 'reviews_hub', label: trustLabels.reviews_hub.en },
  { token: 'direct_booking_benefits', label: trustLabels.direct_booking_benefits.en }
];

export const guestReviewsFooterLabels = {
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
