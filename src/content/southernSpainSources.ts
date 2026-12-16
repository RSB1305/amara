import { southernSpainSources, type SouthernSpainSourceId } from '../../knowledge/sources/markets/southernSpain';
import type { AmaraLanguage } from '../types/seo';

const marketSources = {
  en: ['southern-spain-uk', 'southern-spain-us-1', 'southern-spain-us-2', 'southern-spain-mad', 'southern-spain-r-1', 'southern-spain-r-2'],
  de: ['southern-spain-de-1'],
  es: ['southern-spain-es-1', 'southern-spain-r-1', 'southern-spain-r-2'],
  nl: ['southern-spain-nl-1'],
  sv: ['southern-spain-se-1', 'southern-spain-se-2', 'southern-spain-se-3']
} satisfies Record<AmaraLanguage, SouthernSpainSourceId[]>;

const shared: SouthernSpainSourceId[] = [
  'southern-spain-agp', 'southern-spain-svq', 'southern-spain-r-3', 'southern-spain-air',
  'southern-spain-ea', 'southern-spain-bus', 'southern-spain-village', 'southern-spain-bus2',
  'southern-spain-train', 'southern-spain-train2', 'southern-spain-train3', 'southern-spain-train4',
  'southern-spain-temp', 'southern-spain-malaga', 'southern-spain-village2', 'southern-spain-village3',
  'southern-spain-beach', 'southern-spain-granada', 'southern-spain-nas', 'southern-spain-bridge',
  'southern-spain-cordoba', 'southern-spain-sevilla', 'southern-spain-triana', 'southern-spain-giralda'
];

export function itinerarySources(lang: AmaraLanguage) {
  return [...marketSources[lang], ...shared].map(id => {
    const source = southernSpainSources.find(candidate => candidate.id === id);
    if (!source) throw new Error('Missing itinerary reference ' + id);
    return { label: source.title, href: source.url, language: source.language };
  });
}
