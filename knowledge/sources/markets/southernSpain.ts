import { defineKnowledgeSources } from '../../schema';

export const southernSpainSources = defineKnowledgeSources([
  {
    id: 'southern-spain-agp', title: "Aena · Málaga", publisher: 'aena.es',
    url: "https://www.aena.es/en/malaga-costa-del-sol/airlines-and-destinations/airport-destinations.html",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Aena · Málaga",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-svq', title: "Aena · Sevilla", publisher: 'aena.es',
    url: "https://www.aena.es/en/sevilla/airlines-and-destinations/airport-destinations.html",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Aena · Sevilla",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-mad', title: "Aena · Madrid", publisher: 'aena.es',
    url: "https://www.aena.es/en/adolfo-suarez-madrid-barajas/airlines-and-destinations/airport-destinations.html",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Aena · Madrid",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-uk', title: "easyJet · London Gatwick, Málaga, Sevilla", publisher: 'easyjet.com',
    url: "https://www.easyjet.com/en/flights-timetables",
    sourceType: 'operator-provided', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "London Gatwick to Málaga and return from Málaga or Sevilla",
    limitations: "Route pairs only. Check both flight dates separately."
  },
  {
    id: 'southern-spain-us-1', title: "United · EWR–AGP", publisher: 'united.com',
    url: "https://www.united.com/en/us/deals/flights-from-new-york-to-malaga",
    sourceType: 'operator-provided', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · United · EWR–AGP",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-us-2', title: "SUR · EWR–AGP 2027", publisher: 'surinenglish.com',
    url: "https://www.surinenglish.com/malaga/malaga-city/united-airlines-will-20260827102654-nt.html",
    sourceType: 'secondary', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · SUR · EWR–AGP 2027",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-us-3', title: "FlightsFrom · EWR–AGP", publisher: 'flightsfrom.com',
    url: "https://www.flightsfrom.com/EWR-AGP",
    sourceType: 'secondary', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · FlightsFrom · EWR–AGP",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-r-1', title: "Renfe · Madrid–Málaga", publisher: 'renfe.com',
    url: "https://www.renfe.com/es/en/inspirate/rutas/madrid-malaga",
    sourceType: 'operator-provided', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Renfe · Madrid–Málaga",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-r-2', title: "Renfe · Sevilla–Madrid", publisher: 'renfe.com',
    url: "https://www.renfe.com/es/en/inspirate/rutas/sevilla-madrid",
    sourceType: 'operator-provided', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Renfe · Sevilla–Madrid",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-r-3', title: "Renfe · Sevilla–Málaga", publisher: 'renfe.com',
    url: "https://www.renfe.com/es/es/inspirate/rutas/sevilla-malaga",
    sourceType: 'operator-provided', language: 'es', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Renfe · Sevilla–Málaga",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-se-1', title: "Arlanda · ARN", publisher: 'swedavia.se',
    url: "https://www.swedavia.se/arlanda/destinationer/",
    sourceType: 'operator-provided', language: 'sv', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Arlanda · ARN",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-se-2', title: "Landvetter · GOT–AGP", publisher: 'swedavia.se',
    url: "https://www.swedavia.se/landvetter/destinationer/malaga/",
    sourceType: 'operator-provided', language: 'sv', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Landvetter · GOT–AGP",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-se-3', title: "Skavsta · NYO–AGP", publisher: 'skavsta.se',
    url: "https://www.skavsta.se/norwegian-utokar-med-sin-4e-direktdestination/",
    sourceType: 'operator-provided', language: 'sv', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Skavsta · NYO–AGP",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-de-1', title: "Lufthansa · MUC–AGP", publisher: 'lufthansa.com',
    url: "https://www.lufthansa.com/lhg/de/de/o-d/cy-cy/muenchen-malaga",
    sourceType: 'operator-provided', language: 'de', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Lufthansa · MUC–AGP",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-es-1', title: "Vueling · AGP", publisher: 'vueling.com',
    url: "https://www.vueling.com/es//vuelos-baratos-a-malaga",
    sourceType: 'operator-provided', language: 'es', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Vueling · AGP",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-nl-1', title: "Transavia · Málaga", publisher: 'transavia.com',
    url: "https://www.transavia.com/service/nl-nl/zoeken-en-boeken/bestemmingen/vliegt-transavia-op-malaga",
    sourceType: 'operator-provided', language: 'nl', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Transavia · Málaga",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-bus', title: "ALSA · Málaga–Nerja", publisher: 'alsa.com',
    url: "https://www.alsa.com/en/coach/malaga-nerja",
    sourceType: 'operator-provided', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · ALSA · Málaga–Nerja",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-village', title: "Nerja–Frigiliana", publisher: 'frigiliana.es',
    url: "https://frigiliana.es/horario-autobuses/",
    sourceType: 'operator-provided', language: 'es', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Nerja–Frigiliana",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-temp', title: "AEMET · Sevilla 1981–2010", publisher: 'aemet.es',
    url: "https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?k=&l=5783",
    sourceType: 'official', language: 'es', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · AEMET · Sevilla 1981–2010",
    limitations: "Historical monthly averages at Sevilla Airport, not a forecast."
  },
  {
    id: 'southern-spain-bus2', title: "ALSA · Nerja–Granada", publisher: 'alsa.com',
    url: "https://www.alsa.com/en/coach/nerja-granada",
    sourceType: 'operator-provided', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · ALSA · Nerja–Granada",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-nas', title: "Alhambra General", publisher: 'tickets.alhambra-patronato.es',
    url: "https://tickets.alhambra-patronato.es/en/producto/alhambra-general/",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Alhambra General",
    limitations: "Orientation only. Opening hours and admission conditions may change."
  },
  {
    id: 'southern-spain-cordoba', title: "Mezquita-Catedral", publisher: 'mezquita-catedraldecordoba.es',
    url: "https://mezquita-catedraldecordoba.es/en/organiza-la-visita/entradas-y-horarios/",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Mezquita-Catedral",
    limitations: "Orientation only. Opening hours and admission conditions may change."
  },
  {
    id: 'southern-spain-sevilla', title: "Real Alcázar", publisher: 'visitasevilla.es',
    url: "https://visitasevilla.es/en/real-alcazar-de-sevilla/",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Real Alcázar",
    limitations: "Orientation only. Opening hours and admission conditions may change."
  },
  {
    id: 'southern-spain-village2', title: "Frigiliana · El Zacatín", publisher: 'turismofrigiliana.es',
    url: "https://www.turismofrigiliana.es/es/las-calles.html",
    sourceType: 'official', language: 'es', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Frigiliana · El Zacatín",
    limitations: "Orientation only. Opening hours and admission conditions may change."
  },
  {
    id: 'southern-spain-village3', title: "Frigiliana · Miel de caña", publisher: 'turismofrigiliana.es',
    url: "https://www.turismofrigiliana.es/es/gastronomia.html",
    sourceType: 'official', language: 'es', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Frigiliana · Miel de caña",
    limitations: "Orientation only. Opening hours and admission conditions may change."
  },
  {
    id: 'southern-spain-beach', title: "Nerja · El Chucho", publisher: 'esnerja.com',
    url: "https://esnerja.com/en/beaches/el-chucho-beach",
    sourceType: 'secondary', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Nerja · El Chucho",
    limitations: "Orientation only. Opening hours and admission conditions may change."
  },
  {
    id: 'southern-spain-malaga', title: "Málaga · Alcazaba", publisher: 'spain.info',
    url: "https://www.spain.info/en/route/malaga-two-days/",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Málaga · Alcazaba",
    limitations: "Orientation only. Opening hours and admission conditions may change."
  },
  {
    id: 'southern-spain-granada', title: "Granada · Carrera del Darro", publisher: 'turismo.granada.org',
    url: "https://turismo.granada.org/en/carrera-del-darro",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Granada · Carrera del Darro",
    limitations: "Orientation only. Opening hours and admission conditions may change."
  },
  {
    id: 'southern-spain-air', title: "Málaga · C1", publisher: 'aena.es',
    url: "https://www.aena.es/en/malaga-costa-del-sol/getting-there/trains.html",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Málaga · C1",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-ea', title: "Sevilla · EA", publisher: 'aena.es',
    url: "https://www.aena.es/en/sevilla/getting-there/bus.html",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Sevilla · EA",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-train', title: "Renfe · Granada–Sevilla", publisher: 'renfe.com',
    url: "https://www.renfe.com/es/es/inspirate/rutas/granada-sevilla",
    sourceType: 'operator-provided', language: 'es', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Renfe · Granada–Sevilla",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-train2', title: "Renfe · Granada–Córdoba", publisher: 'renfe.com',
    url: "https://www.renfe.com/es/es/inspirate/rutas/granada-cordoba",
    sourceType: 'operator-provided', language: 'es', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Renfe · Granada–Córdoba",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-train3', title: "Renfe · Córdoba–Sevilla", publisher: 'renfe.com',
    url: "https://www.renfe.com/es/es/inspirate/rutas/cordoba-sevilla",
    sourceType: 'operator-provided', language: 'es', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Renfe · Córdoba–Sevilla",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-train4', title: "Renfe · Málaga–Granada", publisher: 'renfe.com',
    url: "https://www.renfe.com/es/es/inspirate/rutas/malaga-granada",
    sourceType: 'operator-provided', language: 'es', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Renfe · Málaga–Granada",
    limitations: "Seasonal network evidence only. Recheck dates and direction before publication."
  },
  {
    id: 'southern-spain-triana', title: "Sevilla · Triana", publisher: 'visitasevilla.es',
    url: "https://visitasevilla.es/en/barrio-de-triana-y-los-remedios/",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Sevilla · Triana",
    limitations: "Orientation only. Opening hours and admission conditions may change."
  },
  {
    id: 'southern-spain-giralda', title: "Sevilla · Giralda", publisher: 'visitasevilla.es',
    url: "https://visitasevilla.es/en/catedral-de-sevilla-y-giralda/",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Sevilla · Giralda",
    limitations: "Orientation only. Opening hours and admission conditions may change."
  },
  {
    id: 'southern-spain-bridge', title: "Córdoba · Puente Romano", publisher: 'turismodecordoba.org',
    url: "https://www.turismodecordoba.org/puente-romano-roman-bridge/",
    sourceType: 'official', language: 'en', accessedAt: '2026-12-16', reuse: 'link-and-cite',
    scope: "Route planning · Córdoba · Puente Romano",
    limitations: "Orientation only. Opening hours and admission conditions may change."
  },
] as const);

export type SouthernSpainSourceId = (typeof southernSpainSources)[number]['id'];
