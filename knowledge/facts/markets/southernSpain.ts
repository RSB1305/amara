import { defineKnowledgeFacts } from '../../schema';
import type { SouthernSpainSourceId } from '../../sources/markets/southernSpain';

type Fact = Parameters<typeof defineKnowledgeFacts>[0][number] & {
  sourceIds: readonly SouthernSpainSourceId[];
};

export const southernSpainFacts = defineKnowledgeFacts([
  {
    id: 'market.southern-spain.uk', subject: 'southern-spain', topic: 'itinerary',
    statement: "London Gatwick to Málaga with a return from Málaga or Seville is a route combination to check.",
    sourceIds: ["southern-spain-uk", "southern-spain-agp", "southern-spain-svq"],
    status: 'verified', checkedAt: '2026-12-16', reviewAfter: '2027-03-01', volatility: 'high',
    claimBoundary: "No frequency, specific date or coordinated itinerary implied."
  },
  {
    id: 'market.southern-spain.us-agp', subject: 'southern-spain', topic: 'itinerary',
    statement: "United plans seasonal nonstop service from Newark Liberty (EWR) to Málaga (AGP) in summer 2027.",
    sourceIds: ["southern-spain-us-1", "southern-spain-us-2", "southern-spain-us-3"],
    status: 'partially-verified', checkedAt: '2026-12-16', reviewAfter: '2027-03-01', volatility: 'high',
    claimBoundary: "A planned season only. Remove after summer 2027 unless reconfirmed. JFK is not an AGP example."
  },
  {
    id: 'market.southern-spain.us-mad', subject: 'southern-spain', topic: 'itinerary',
    statement: "BOS, JFK, IAD, ORD, MIA and LAX have nonstop links with Madrid (MAD). From Madrid, transfer to Atocha for Málaga. Sevilla to the US is presented with a connection.",
    sourceIds: ["southern-spain-mad", "southern-spain-r-1", "southern-spain-r-2", "southern-spain-svq"],
    status: 'verified', checkedAt: '2026-12-16', reviewAfter: '2027-03-01', volatility: 'high',
    claimBoundary: "Allow for airport transfer or a night in Madrid. No protected connection implied."
  },
  {
    id: 'market.southern-spain.de', subject: 'southern-spain', topic: 'itinerary',
    statement: "Germany to AGP via nonstop links with FRA, MUC, BER, DUS, HAM or FMM. For the return from SVQ, examples include MUC, BER and HAM.",
    sourceIds: ["southern-spain-agp", "southern-spain-svq", "southern-spain-de-1"],
    status: 'verified', checkedAt: '2026-12-16', reviewAfter: '2027-03-01', volatility: 'high',
    claimBoundary: "Examples from the route network. Confirm nonstop operation for the exact direction and date. No year-round promise."
  },
  {
    id: 'market.southern-spain.es', subject: 'southern-spain', topic: 'itinerary',
    statement: "From Spain, BCN, BIO, PMI and SCQ have links to AGP. Madrid Atocha to Málaga and Sevilla to Madrid are rail alternatives.",
    sourceIds: ["southern-spain-agp", "southern-spain-es-1", "southern-spain-r-1", "southern-spain-r-2"],
    status: 'verified', checkedAt: '2026-12-16', reviewAfter: '2027-03-01', volatility: 'high',
    claimBoundary: "Examples from the route network. Confirm nonstop operation for the exact direction and date. No year-round promise."
  },
  {
    id: 'market.southern-spain.nl', subject: 'southern-spain', topic: 'itinerary',
    statement: "AMS, EIN and RTM have nonstop links to AGP. SVQ lists all three as return destinations.",
    sourceIds: ["southern-spain-agp", "southern-spain-svq", "southern-spain-nl-1"],
    status: 'verified', checkedAt: '2026-12-16', reviewAfter: '2027-03-01', volatility: 'high',
    claimBoundary: "Examples from the route network. Confirm nonstop operation for the exact direction and date. No year-round promise."
  },
  {
    id: 'market.southern-spain.se', subject: 'southern-spain', topic: 'itinerary',
    statement: "From Sweden use ARN, NYO or GOT for flights to AGP. A train from Sevilla to Málaga the previous day is an option for an early return.",
    sourceIds: ["southern-spain-agp", "southern-spain-se-1", "southern-spain-se-2", "southern-spain-se-3", "southern-spain-r-3"],
    status: 'verified', checkedAt: '2026-12-16', reviewAfter: '2027-03-01', volatility: 'high',
    claimBoundary: "Examples from the route network. Confirm nonstop operation for the exact direction and date. No year-round promise."
  },
  {
    id: 'market.southern-spain.transport', subject: 'southern-spain', topic: 'itinerary',
    statement: "Airport C1 to María Zambrano, ALSA Málaga–Nerja and Nerja–Granada, village bus to Frigiliana, EA to SVQ, rail to Sevilla directly or via Córdoba.",
    sourceIds: ["southern-spain-air", "southern-spain-bus", "southern-spain-bus2", "southern-spain-village", "southern-spain-ea", "southern-spain-train", "southern-spain-train2", "southern-spain-train3", "southern-spain-train4", "southern-spain-r-3"],
    status: 'verified', checkedAt: '2026-12-16', reviewAfter: '2027-03-01', volatility: 'high',
    claimBoundary: "No frequencies or guaranteed transfers. Allow time for station changes."
  },
  {
    id: 'market.southern-spain.alhambra', subject: 'southern-spain', topic: 'itinerary',
    statement: "The Alhambra General time is the Nasrid Palaces entry. Each visitor needs the corresponding original identity document.",
    sourceIds: ["southern-spain-nas"],
    status: 'verified', checkedAt: '2026-12-16', reviewAfter: '2027-03-01', volatility: 'high',
    claimBoundary: "Check current entry rules. Days 4, 6 and 7 are recommendations for the three proposed trips."
  },
  {
    id: 'market.southern-spain.cities', subject: 'southern-spain', topic: 'itinerary',
    statement: "Málaga Roman theater and Alcazaba, Frigiliana streets and cane syrup, Nerja promenade, Carrera del Darro, Roman Bridge, Mosque-Cathedral, Triana, Giralda and Alcázar are itinerary landmarks.",
    sourceIds: ["southern-spain-malaga", "southern-spain-village2", "southern-spain-village3", "southern-spain-beach", "southern-spain-granada", "southern-spain-bridge", "southern-spain-cordoba", "southern-spain-triana", "southern-spain-giralda", "southern-spain-sevilla"],
    status: 'verified', checkedAt: '2026-12-16', reviewAfter: '2027-12-16', volatility: 'low',
    claimBoundary: "Narrative itinerary, no admission or departure promises."
  },
  {
    id: 'market.southern-spain.temperatures', subject: 'southern-spain', topic: 'itinerary',
    statement: "Sevilla Airport 1981–2010 mean daily highs in April, July and October are approximately 23, 36 and 26 °C (74, 97 and 79 °F).",
    sourceIds: ["southern-spain-temp"],
    status: 'verified', checkedAt: '2026-12-16', reviewAfter: '2027-12-16', volatility: 'low',
    claimBoundary: "Historic station normals, not beach weather."
  },
] as const satisfies readonly Fact[]);
