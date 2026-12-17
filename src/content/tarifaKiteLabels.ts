import type { LocalizedText } from '../types/content';

/** Short page names shared by the Tarifa kite links and breadcrumbs. */
export const tarifaKiteLabels = {
  'tarifa.kitesurfing.spots': { en: 'Kite spots', de: 'Kitespots', es: 'Spots de kite', nl: 'Kitespots', sv: 'Kitespots' },
  'tarifa.kitesurfing.wind': { en: 'Wind & safety', de: 'Wind & Sicherheit', es: 'Viento y seguridad', nl: 'Wind & veiligheid', sv: 'Vind & säkerhet' },
  'tarifa.kitesurfing.school': { en: 'Kite school', de: 'Kiteschule', es: 'Escuela de kite', nl: 'Kiteschool', sv: 'Kiteskola' },
  'tarifa.kitesurfing.kitecamp': { en: 'Kitecamps', de: 'Kitecamps', es: 'Kitecamps', nl: 'Kitecamps', sv: 'Kitecamps' },
  'tarifa.kitesurfing.bildungsurlaub': { en: 'Educational leave', de: 'Bildungsurlaub', es: 'Bildungsurlaub', nl: 'Bildungsurlaub', sv: 'Bildungsurlaub' },
  'tarifa.kitesurfing.equipment': { en: 'Gear rental & shop', de: 'Materialverleih & Shop', es: 'Alquiler y tienda', nl: 'Materiaalverhuur & shop', sv: 'Uthyrning & butik' },
  'tarifa.kitesurfing.surf-club': { en: 'AMARA × Tarifa Surf Club', de: 'AMARA × Tarifa Surf Club', es: 'AMARA × Tarifa Surf Club', nl: 'AMARA × Tarifa Surf Club', sv: 'AMARA × Tarifa Surf Club' },
  'tarifa.kitesurfing.rescue': {
    en: 'Rescue & emergency',
    de: 'Rettung & Notruf',
    es: 'Rescate y emergencias',
    nl: 'Redding & noodoproep',
    sv: 'Räddning & nödsamtal'
  }
} satisfies Record<string, LocalizedText>;
