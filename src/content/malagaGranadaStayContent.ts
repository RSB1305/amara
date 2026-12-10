import { routeOgImage } from '../lib/images/routeImages';
import type { AmaraAuthoringSeo } from '../types/seo';

export const malagaGranadaStaySeo = {
  version: '2026-12-10-malaga-granada-stay-v1',
  pageType: 'A',
  entityKey: 'amara-brand',
  ogImage: routeOgImage('frigiliana.or-nerja'),
  languages: {
    en: {
      title: 'Where to Stay Between Málaga and Granada | AMARA',
      description: 'Spend a few nights in Frigiliana or Nerja on a Southern Spain road trip. See how each stop fits your route, how to get here, and our five stays for two.',
      robots: 'index, follow',
      canonical: 'auto'
    }
  },
  article: {
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    authorName: 'Robert Sebastian Böhmer',
    authorType: 'Person',
    authorRoute: 'about'
  }
} satisfies AmaraAuthoringSeo;

export const malagaGranadaStayCopy = {
  hero: {
    eyebrow: 'Southern Spain road trips',
    title: 'Between Málaga and Granada',
    subtitle: 'Spend a few nights in Frigiliana or Nerja on your Southern Spain trip.',
    answer: [
      'We host couples east of Málaga in two places close enough to enjoy from one home base. Frigiliana is a whitewashed village in the hills above the coast. Nerja is on the Mediterranean, with beaches and evening walks by the water. On a road trip between Málaga and Granada, spend two nights for a full day here, or three to four if you want to fit in a day trip. Either stay gives you time to come back for dinner on foot and spend the next morning close to home.'
    ],
    action: 'Explore our stays',
    updated: 'As of December 2026'
  },
  itinerary: {
    title: 'A few nights on the coast between two city stops',
    intro: 'From Málaga, follow the coast east, turn uphill for Frigiliana or stay by the water in Nerja, then head inland to Granada. On a longer loop, Ronda fits before Málaga. Give Seville and Córdoba their own overnight stops if you include them.',
    dayTrip: 'If you already have time in Málaga, you can make Granada your one day trip from the coast. A timed Nasrid Palaces ticket shapes the day at the Alhambra. If Granada is your next overnight stop, keep a day here for Maro and the coves near Nerja.',
    lengths: [
      { id: 'two', label: '2 nights', text: 'Spend your one full day in the village and by the sea, with dinner near where you’re staying.' },
      { id: 'three-four', label: '3–4 nights', text: 'Set aside a full day for Granada or Málaga and keep a morning for Nerja’s beaches or Frigiliana’s old town.' },
      { id: 'five-seven', label: '5–7 nights', text: 'Space out your outings and leave a day for the Sierra, lunch in the village, or time on your terrace.' }
    ]
  },
  places: {
    title: 'Village lanes and coastal evenings',
    choices: [
      {
        id: 'frigiliana',
        title: 'Frigiliana',
        photo: { route: 'frigiliana', slot: 'hero' },
        text: 'At our door on Calle Chorruelo, you can walk along Calle Real to cafés and restaurants. Higher lanes climb and turn into stairs. That short walk to dinner can make a difference after a day sightseeing.',
        token: 'frigiliana_old_town',
        link: 'The lanes and stairways of Frigiliana’s old town'
      },
      {
        id: 'nerja',
        title: 'Nerja',
        photo: { route: 'nerja.experience.beaches', slot: 'calahonda' },
        text: 'From the Balcón de Europa you can look down on the coves. Near Torrecilla, west of the lookout, beach days and dinner in town are both easy on foot. The walk from our apartment to the beach is level.',
        token: 'nerja_where_to_stay',
        link: 'How Nerja’s beach areas feel on foot'
      }
    ],
    comparison: 'The walk you’ll repeat most often is the one from your door. Slopes, steps, and where you leave your car can matter as much as the view.',
    comparisonLink: 'Frigiliana or Nerja for your stay'
  },
  arrival: {
    title: 'Getting here from the United States',
    intro: 'Málaga–Costa del Sol Airport (AGP) is the gateway for this stretch of coast. If your trip starts in Madrid, you can make Málaga your next stop and pick up a rental car there. A car gives you more flexibility for inland days and for continuing to Granada. If you drive an automatic at home, reserve an automatic when you book the car.',
    nerja: 'For a car-free stay, Aena lists direct airport buses to Nerja. The bus leaves you at the bus station, where you can take a taxi with your bags before spending your days in town on foot.',
    frigiliana: 'For Frigiliana, the bus route goes through Nerja, then uphill to the village. If you expect to arrive in the evening, check the last connection for your travel date when deciding between the bus and a transfer.',
    nerjaLink: 'Airport bus and the last leg in Nerja',
    frigilianaLink: 'The Nerja connection and the last walk in Frigiliana'
  },
  booking: {
    title: 'Booking directly from overseas',
    intro: 'You can reach us in English before you book. We quote our stays in euros (EUR), and the checkout shows your total, payment schedule, and cancellation terms for your dates.',
    reviews: 'Guests describe what it’s like to sleep here, use the kitchens, and get in touch with us before arrival.',
    reviewsLink: 'Read our guest reviews',
    termsLink: 'See our booking and payment terms'
  },
  sources: [
    { href: 'https://www.aena.es/en/malaga-costa-del-sol/getting-there/bus.html', label: 'Aena airport buses · checked September 2026' },
    { href: 'https://www.alhambra-patronato.es/en/visit', label: 'Alhambra visit information · checked September 2026' }
  ],
  stays: {
    title: 'Our stays for two in Frigiliana and Nerja',
    intro: 'Our four Frigiliana stays have air conditioning in the bedroom. At AMARA Playa in Nerja, the air conditioner also heats the apartment in cooler weather.',
    choices: [
      {
        token: 'zaid',
        kind: 'Apartment',
        photo: 'photo-02',
        photoAlt: 'Wide bed beside an exposed brick wall in AMARA Zaid',
        bedLabel: 'Wide bed',
        details: 'Cook in the full kitchen, or have coffee on the private terrace with its outdoor shower. There’s a double rainfall shower inside and six steps up to the apartment.'
      },
      {
        token: 'playa',
        kind: 'Apartment',
        photo: 'card',
        bedLabel: 'Extra-wide bed',
        details: 'A private balcony with a side view of the sea, a washer, and Torrecilla beach about 650 feet (200 m) away. Ten steps lead to the elevator.'
      },
      {
        token: 'lounis',
        kind: 'Apartment',
        photo: 'card',
        bedLabel: 'Bed',
        details: 'About 750 sq. ft. (70 m²) indoors, a full kitchen, and a private terrace with a hammock. The bathroom has a double rainfall shower.'
      },
      {
        token: 'maha',
        kind: 'Apartment',
        photo: 'card',
        bedLabel: 'Bed',
        details: 'Breakfast and dinner can both be outside, with an outdoor kitchen and dining area on your private rooftop terrace of about 690 sq. ft. (64 m²).'
      },
      {
        token: 'farah',
        kind: 'Suite',
        photo: 'card',
        bedLabel: 'Bed',
        details: 'A compact suite with a separate bedroom, a coffee-and-tea nook, and a mini fridge. One step at the front door, then the suite is on one level.'
      }
    ]
  }
} as const;
