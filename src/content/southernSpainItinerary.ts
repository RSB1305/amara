import type { LocalizedText } from '../types/content';

type Stop = 'malaga' | 'coast' | 'granada' | 'cordoba' | 'seville';
const day = (stop: Stop | null, en: string, de: string, es: string, nl: string, sv: string) => ({
  stop,
  activity: { en, de, es, nl, sv } satisfies LocalizedText
});

export const dayPlan = {
  arrival: day('malaga',
    "Arrive in Málaga. If there’s time, walk from the Roman theater to the harbor.",
    "Ankunft in Málaga. Wenn noch Zeit bleibt, geht vom römischen Theater zum Hafen.",
    "Llegada a Málaga. Si queda tiempo, podéis ir andando desde el Teatro Romano hasta el puerto.",
    "Aankomst in Málaga. Nog tijd? Wandel van het Romeinse theater naar de haven.",
    "Ankomst till Málaga. Hinner ni så promenera från den romerska teatern till hamnen."
  ),
  alcazaba: day('malaga',
    "Climb to the Alcazaba in the morning. Leave the afternoon free for the waterfront.",
    "Vormittags hinauf zur Alcazaba, danach bleibt der Nachmittag am Wasser frei.",
    "Subid a la Alcazaba por la mañana y dejad la tarde libre para pasear junto al mar.",
    "Loop ’s ochtends naar de Alcazaba. De middag aan het water houden jullie vrij.",
    "Gå upp till Alcazaba på förmiddagen och ta eftermiddagen som den kommer nere vid vattnet."
  ),
  coast: day('coast',
    "From Málaga, drive or take the bus to Nerja. Staying in Frigiliana? Continue uphill by car, local bus or taxi.",
    "Von Málaga mit Auto oder Bus nach Nerja. Wer in Frigiliana wohnt, fährt mit Auto, Dorfbus oder Taxi hinauf.",
    "De Málaga a Nerja en coche o autobús. Si dormís en Frigiliana, subid en coche, en el autobús local o en taxi.",
    "Van Málaga met de auto of bus naar Nerja. Slapen jullie in Frigiliana? Rijd dan verder of neem de dorpsbus of taxi.",
    "Ta bilen eller bussen från Málaga till Nerja. Bor ni i Frigiliana fortsätter ni upp med bil, lokalbuss eller taxi."
  ),
  both: day('coast',
    "Follow Calle Real through Frigiliana. After lunch, head down to Nerja for a swim or a walk by the sea.",
    "Vormittags durch die Calle Real in Frigiliana. Nach dem Mittagessen geht es hinunter nach Nerja zum Baden oder Spazieren.",
    "Recorred la calle Real de Frigiliana y, después de comer, bajad a Nerja para daros un baño o pasear junto al mar.",
    "Wandel door de Calle Real in Frigiliana. Ga na de lunch naar Nerja voor een duik of een wandeling langs zee.",
    "Följ Calle Real genom Frigiliana. Efter lunch kan ni åka ner till Nerja för ett dopp eller en promenad längs havet."
  ),
  village: day('coast',
    "Take Calle Real to the steps of El Zacatín. Leave time for lunch after exploring the Barribarto.",
    "Über die Calle Real zur Treppe El Zacatín. Nach dem Rundgang durchs Barribarto bleibt Zeit für ein langes Mittagessen.",
    "Seguid la calle Real hasta la escalinata del Zacatín. Después de recorrer el Barribarto, queda tiempo para una sobremesa larga.",
    "Volg de Calle Real naar de trappen van El Zacatín. Na een rondje door de Barribarto kunnen jullie uitgebreid lunchen.",
    "Följ Calle Real till trappan vid El Zacatín. Efter en tur i Barribarto har ni gott om tid för lunch."
  ),
  beach: day('coast',
    "Spend the morning at Torrecilla Beach, then walk to the Balcón de Europa. Keep the rest of the day open.",
    "Vormittags an die Playa Torrecilla, dann zu Fuß zum Balcón de Europa. Den Nachmittag lasst ihr frei.",
    "Una mañana en la Torrecilla, un paseo hasta el Balcón de Europa y la tarde libre.",
    "Begin op het strand van Torrecilla en wandel naar het Balcón de Europa. De middag is vrij.",
    "Börja på Torrecillastranden och gå sedan till Balcón de Europa. Låt eftermiddagen vara oplanerad."
  ),
  granada: day('granada',
    "Drive to Granada or catch the bus from Nerja. After returning the rental car or dropping your bags, walk along the Darro.",
    "Mit dem Auto oder ab Nerja mit dem Bus nach Granada. Nach der Ankunft und einer eventuellen Wagenrückgabe geht ihr am Darro spazieren.",
    "A Granada en coche o en autobús desde Nerja. Tras dejar las maletas y devolver el coche si lo habéis alquilado, pasead junto al Darro.",
    "Rijd naar Granada of neem in Nerja de bus. Lever een eventuele huurauto in en wandel na het inchecken langs de Darro.",
    "Kör till Granada eller ta bussen från Nerja. Lämna tillbaka eventuell hyrbil, ställ ifrån er väskorna och gå längs Darro."
  ),
  alhambra: day('granada',
    "Alhambra and Generalife. Plan the gardens around your timed entry to the Nasrid Palaces.",
    "Alhambra und Generalife. Die Einlasszeit für die Nasridenpaläste bestimmt, wann ihr die Gärten besucht.",
    "Alhambra y Generalife. La hora de entrada a los Palacios Nazaríes marca cuándo os conviene visitar los jardines.",
    "Alhambra en Generalife. Het tijdslot voor de Nasridenpaleizen bepaalt wanneer jullie de tuinen bezoeken.",
    "Alhambra och Generalife. Låt er entrétid till de nasridiska palatsen styra när ni besöker trädgårdarna."
  ),
  albaicin: day('granada',
    "Walk up through the Albaicín to the Mirador de San Nicolás. Look back at yesterday’s palace walls.",
    "Durchs Albaicín zum Mirador de San Nicolás. Gegenüber seht ihr die Palastmauern vom Vortag.",
    "Subid por el Albaicín al mirador de San Nicolás. Al otro lado están las murallas que recorristeis ayer.",
    "Wandel door het Albaicín naar de Mirador de San Nicolás. Aan de overkant zien jullie de paleismuren van gisteren.",
    "Gå genom Albaicín upp till Mirador de San Nicolás. Mittemot ser ni palatsmurarna från i går."
  ),
  cordoba: day('cordoba',
    "Take the train from Granada to Córdoba. Cross the Roman Bridge in the evening.",
    "Mit dem Zug von Granada nach Córdoba. Abends geht ihr über die Römerbrücke.",
    "De Granada a Córdoba en tren o en vuestro coche. Al atardecer, cruzad el puente romano.",
    "Neem de trein van Granada naar Córdoba. Wandel ’s avonds over de Romeinse brug.",
    "Ta tåget från Granada till Córdoba. Gå över den romerska bron på kvällen."
  ),
  mezquita: day('cordoba',
    "Visit the Mosque-Cathedral and wander through the Judería. Spend a second evening by the river.",
    "Mezquita-Catedral und ein Spaziergang durch die Judería. Zum zweiten Mal klingt der Abend am Fluss aus.",
    "Mezquita-Catedral y paseo por la Judería. Os queda otra noche junto al Guadalquivir.",
    "Bezoek de Mezquita en slenter door de Judería. Er blijft nog een avond aan de rivier over.",
    "Besök moské-katedralen och strosa genom Judería. Ni har ännu en kväll vid floden."
  ),
  seville: day('seville',
    "Catch the train from Granada to Seville. Cross the bridge to Triana for dinner.",
    "Mit dem Zug von Granada nach Sevilla. Zum Abendessen über die Brücke nach Triana.",
    "De Granada a Sevilla en tren o en vuestro coche. Cruzad el puente para cenar en Triana.",
    "Neem de trein van Granada naar Sevilla en steek voor het avondeten de brug naar Triana over.",
    "Ta tåget från Granada till Sevilla. Gå över bron till Triana för att äta middag."
  ),
  fromCordoba: day('seville',
    "Take the train from Córdoba to Seville. Watch the river from Calle Betis in Triana.",
    "Mit dem Zug von Córdoba nach Sevilla. Von der Calle Betis in Triana schaut ihr auf den Fluss.",
    "De Córdoba a Sevilla en tren o en vuestro coche. Desde la calle Betis, en Triana, podéis ver el río.",
    "Neem de trein van Córdoba naar Sevilla. Kijk vanaf de Calle Betis in Triana uit over de rivier.",
    "Ta tåget från Córdoba till Sevilla. Från Calle Betis i Triana har ni utsikt över floden."
  ),
  alcazar: day('seville',
    "Spend the morning at the Royal Alcázar and walk through Santa Cruz after lunch.",
    "Vormittags in den Real Alcázar und nach dem Mittagessen durch Santa Cruz.",
    "Mañana en el Real Alcázar y paseo por Santa Cruz después de comer.",
    "Bezoek ’s ochtends het Real Alcázar en wandel na de lunch door Santa Cruz.",
    "Besök Real Alcázar på förmiddagen och strosa genom Santa Cruz efter lunch."
  ),
  giralda: day('seville',
    "Visit the cathedral and the Giralda. Leave the afternoon free for one last walk along the river.",
    "Kathedrale und Giralda. Am Nachmittag bleibt Zeit für einen letzten Spaziergang am Fluss.",
    "Catedral y Giralda. Por la tarde queda tiempo para un último paseo junto al río.",
    "Bezoek de kathedraal en de Giralda. ’s Middags is er tijd voor een laatste wandeling langs de rivier.",
    "Besök katedralen och Giralda. På eftermiddagen hinner ni gå en sista runda längs floden."
  ),
  depart: day(null,
    "Leave Seville by train or take the EA bus to the airport.",
    "Von Sevilla mit dem Zug weiterreisen oder den EA-Bus zum Flughafen nehmen.",
    "Regreso desde Sevilla en coche o tren. Si voláis, el autobús EA os lleva al aeropuerto.",
    "Vertrek uit Sevilla per trein of neem de EA-bus naar de luchthaven.",
    "Res från Sevilla med tåg eller ta EA-bussen till flygplatsen."
  )
};

// Each entry is one day. Only the departure has no overnight stop.
export const itineraries: (keyof typeof dayPlan)[][] = [
  ['coast', 'both', 'granada', 'alhambra', 'seville', 'alcazar', 'depart'],
  [
    'arrival', 'coast', 'village', 'beach', 'granada', 'alhambra',
    'seville', 'alcazar', 'giralda', 'depart'
  ],
  [
    'arrival', 'alcazaba', 'coast', 'village', 'beach', 'granada', 'alhambra',
    'albaicin', 'cordoba', 'mezquita', 'fromCordoba', 'alcazar', 'giralda', 'depart'
  ]
];
