import type { LocalizedText } from '../types/content';

export const magazineLabels = {
  magazine: {
    en: 'AMARA Magazine', de: 'AMARA Magazin', es: 'Revista AMARA',
    nl: 'AMARA Magazine', sv: 'AMARA Magasin'
  },
  description: {
    en: 'Journeys for two through southern Spain.',
    de: 'Reiseideen für zwei in Andalusien.',
    es: 'Ideas para recorrer Andalucía en pareja.',
    nl: 'Reisideeën voor twee in Andalusië.',
    sv: 'Resor för två i Andalusien.'
  },
  itinerary: {
    en: 'Southern Spain Itinerary', de: 'Andalusien-Rundreise', es: 'Ruta por Andalucía',
    nl: 'Rondreis door Andalusië', sv: 'Rundresa i Andalusien'
  }
} satisfies Record<string, LocalizedText>;
