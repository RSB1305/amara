import type { LocalizedText } from '../types/content';
import type { AmaraAuthoringSeo } from '../types/seo';

const l = (en: string, de: string, es: string, nl: string, sv: string): LocalizedText => ({ en, de, es, nl, sv });

export const nerjaArrivalGuideSeo: AmaraAuthoringSeo = {
  version: '2026-08-25-nerja-property-arrival-v1.0',
  pageType: 'A',
  entityKey: 'amara-playa',
  languages: {
    en: { title: 'Getting to AMARA Playa Nerja: address, parking & bus', description: 'Address, luggage drop-off and public parking for AMARA Playa, Calle Castilla Pérez 60, and how to get there from the bus station.', robots: 'noindex, follow', canonical: 'auto' },
    de: { title: 'Anfahrt zu AMARA Playa Nerja: Adresse, Parken & Bus', description: 'Adresse, Gepäck und öffentliche Parkmöglichkeiten für AMARA Playa, Calle Castilla Pérez 60, sowie der Weg vom Busbahnhof.', robots: 'noindex, follow', canonical: 'auto' },
    es: { title: 'Cómo llegar a AMARA Playa Nerja: dirección, parking y autobús', description: 'Dirección, descarga de equipaje y aparcamiento público para AMARA Playa, calle Castilla Pérez 60, y cómo llegar desde la estación de autobuses.', robots: 'noindex, follow', canonical: 'auto' },
    nl: { title: 'Aankomst bij AMARA Playa Nerja: adres, parkeren & bus', description: 'Adres, bagage uitladen en openbaar parkeren voor AMARA Playa, Calle Castilla Pérez 60, en de route vanaf het busstation.', robots: 'noindex, follow', canonical: 'auto' },
    sv: { title: 'Vägen till AMARA Playa Nerja: adress, parkering & buss', description: 'Adress, avlastning av bagage och allmän parkering för AMARA Playa, Calle Castilla Pérez 60, samt vägen från busstationen.', robots: 'noindex, follow', canonical: 'auto' }
  }
};

export const nerjaArrivalGuideCopy = {
  header: {
    eyebrow: l('Arrival · AMARA Playa', 'Anfahrt · AMARA Playa', 'Llegada · AMARA Playa', 'Aankomst · AMARA Playa', 'Ankomst · AMARA Playa'),
    title: l('Arriving at AMARA Playa', 'Ankommen bei AMARA Playa', 'Llegar a AMARA Playa', 'Aankomen bij AMARA Playa', 'Att komma fram till AMARA Playa'),
    subtitle: l('Calle Castilla Pérez 60, fifth floor, in the centre of Nerja. Here is where to park and what to know about unloading.', 'Calle Castilla Pérez 60, fünfter Stock, mitten in Nerja. Hier findet ihr Hinweise zum Ausladen und Parken.', 'Calle Castilla Pérez 60, quinta planta, en pleno Nerja. Aquí tenéis indicaciones para descargar y aparcar.', 'Calle Castilla Pérez 60, vijfde verdieping, midden in Nerja. Hier lees je waar je kunt parkeren en hoe je de bagage uitlaadt.', 'Calle Castilla Pérez 60, femte våningen, mitt i Nerja. Här hittar ni information om avlastning och parkering.')
  },
  content: {
    journeyIntro: {
      title: l('From further away', 'Von weiter her', 'Desde más lejos', 'Van verder weg', 'Från längre bort'),
      text: l('This page starts in Nerja. Airport, transfer and bus are in the travel guide, the car parks in the parking guide.', 'Diese Seite beginnt in Nerja. Flughafen, Transfer und Bus stehen im Anreiseguide, die Parkplätze im Parkguide.', 'Esta página empieza en Nerja. Aeropuerto, traslado y autobús están en la guía de llegada, los aparcamientos en la guía de parking.', 'Deze pagina begint in Nerja. Luchthaven, transfer en bus staan in de reisgids, de parkeerplaatsen in de parkeergids.', 'Den här sidan börjar i Nerja. Flygplats, transfer och buss finns i reseguiden, parkeringarna i parkeringsguiden.'),
      cta: l('Getting to Nerja', 'Anreise nach Nerja', 'Cómo llegar a Nerja', 'Aankomst in Nerja', 'Resan till Nerja'),
      parkingCta: l('Parking in Nerja', 'Parken in Nerja', 'Aparcar en Nerja', 'Parkeren in Nerja', 'Parkering i Nerja')
    },
    parking: {
      title: l('Unloading and parking', 'Ausladen und parken', 'Descarga y aparcamiento', 'Uitladen en parkeren', 'Avlastning och parkering'),
      text: l('Enter Calle Castilla Pérez 60 into the sat-nav. The apartment has no private parking. Unload only where signs allow you to stop. If there is no suitable place near the entrance, use a public car park and walk from there.', 'Gebt Calle Castilla Pérez 60 ins Navi ein. Das Apartment hat keinen eigenen Stellplatz. Ladet nur dort aus, wo ihr laut Beschilderung halten dürft. Gibt es am Eingang keine geeignete Stelle, parkt im öffentlichen Parkhaus und geht von dort zu Fuß.', 'Poned calle Castilla Pérez 60 en el navegador. El apartamento no tiene plaza propia. Descargad solo donde las señales permitan parar. Si no hay un lugar adecuado cerca de la entrada, aparcad en un parking público y seguid a pie.', 'Zet Calle Castilla Pérez 60 in de navigatie. Het appartement heeft geen eigen parkeerplaats. Laad alleen uit waar je volgens de borden mag stoppen. Is er bij de ingang geen geschikte plek, parkeer dan in een openbare garage en loop vanaf daar.', 'Ange Calle Castilla Pérez 60 i GPS:en. Lägenheten har ingen egen parkeringsplats. Lasta bara av där skyltningen tillåter att ni stannar. Om det saknas en lämplig plats nära entrén, parkera i ett allmänt parkeringshus och gå därifrån.')
    },
    walkingAccess: {
      title: l('Ten steps, then the lift', 'Zehn Stufen bis zum Aufzug', 'Diez escalones hasta el ascensor', 'Tien treden tot de lift', 'Tio trappsteg till hissen'),
      text: l('The lift takes you comfortably to the fifth floor. Before the lift door, though, there are ten steps to manage: five in front of the main entrance and five more in the hallway.', 'Der Aufzug bringt euch bequem in den fünften Stock. Bis zur Aufzugstür müsst ihr allerdings zehn Stufen überwinden: fünf vor dem Haupteingang und fünf weitere im Flur.', 'El ascensor os sube cómodamente a la quinta planta. Antes de la puerta del ascensor, eso sí, hay diez escalones que salvar: cinco delante de la entrada principal y otros cinco en el portal.', 'De lift brengt jullie comfortabel naar de vijfde verdieping. Tot aan de liftdeur zijn er wel tien treden te nemen: vijf voor de hoofdingang en nog eens vijf in de hal.', 'Hissen tar er bekvämt upp till femte våningen. Fram till hissdörren är det dock tio trappsteg att ta: fem framför huvudentrén och fem till i hallen.')
    },
    arrivalTip: {
      title: l('By car or taxi', 'Mit Auto oder Taxi', 'En coche o taxi', 'Met auto of taxi', 'Med bil eller taxi'),
      text: l('Enter the full address, Calle Castilla Pérez 60. In high season spaces in the centre fill up. The parking guide shows the public car parks.', 'Gebt die vollständige Adresse Calle Castilla Pérez 60 ein. In der Hochsaison sind die Parkplätze im Zentrum schnell belegt. Im Parkguide findet ihr die öffentlichen Parkhäuser.', 'Introducid la dirección completa, calle Castilla Pérez 60. En temporada alta las plazas del centro se llenan. La guía de aparcamiento indica dónde están los parkings públicos.', 'Voer het volledige adres in: Calle Castilla Pérez 60. In het hoogseizoen zijn de plekken in het centrum snel bezet. In de parkeergids staan de openbare garages.', 'Ange hela adressen, Calle Castilla Pérez 60. Under högsäsong fylls platserna i centrum snabbt. Parkeringsguiden visar var de allmänna parkeringshusen finns.'),
      taxiNote: l('Show the driver the full address. They can choose a permitted place to drop you off nearby.', 'Zeigt dem Fahrer die vollständige Adresse. Er kann euch an einer erlaubten Stelle in der Nähe absetzen.', 'Enseñadle al taxista la dirección completa para que os deje en un lugar permitido cerca de la entrada.', 'Geef de chauffeur het volledige adres, zodat je op een toegestane plek in de buurt kunt uitstappen.', 'Visa föraren hela adressen så kan ni stiga av på en tillåten plats i närheten.')
    },
    arrivalByBus: {
      title: l('From the bus station', 'Vom Busbahnhof', 'Desde la estación de autobuses', 'Vanaf het busstation', 'Från busstationen'),
      text: l('The bus station is at the upper edge of town, the apartment a kilometre further down. A quarter of an hour on foot, with a lot of luggage a short taxi ride.', 'Der Busbahnhof liegt am oberen Rand der Stadt, das Apartment einen Kilometer weiter unten. Zu Fuß eine Viertelstunde, mit viel Gepäck ein kurzes Taxi.', 'La estación de autobuses está en el borde alto de la ciudad, el apartamento un kilómetro más abajo. A pie un cuarto de hora, con mucho equipaje un taxi corto.', 'Het busstation ligt aan de bovenrand van de stad, het appartement een kilometer lager. Te voet een kwartier, met veel bagage een korte taxirit.', 'Busstationen ligger i stadens övre kant, lägenheten en kilometer längre ner. Till fots en kvart, med mycket bagage en kort taxiresa.')
    },
    luggageAdvice: {
      title: l('With luggage', 'Mit Gepäck', 'Con equipaje', 'Met bagage', 'Med bagage'),
      text: l('Unload only where signs allow you to stop. If there is no suitable place near the entrance, use a public car park and walk from there.', 'Ladet nur dort aus, wo ihr laut Beschilderung halten dürft. Gibt es am Eingang keine geeignete Stelle, parkt im öffentlichen Parkhaus und geht von dort zu Fuß.', 'Descargad solo donde las señales permitan parar. Si no hay un lugar adecuado cerca de la entrada, aparcad en un parking público y seguid a pie.', 'Laad alleen uit waar je volgens de borden mag stoppen. Is er bij de ingang geen geschikte plek, parkeer dan in een openbare garage en loop vanaf daar.', 'Lasta bara av där skyltningen tillåter att ni stannar. Om det saknas en lämplig plats nära entrén, parkera i ett allmänt parkeringshus och gå därifrån.')
    },
    faq: {
      title: l('Arrival FAQ', 'FAQ zur Anreise', 'Preguntas sobre la llegada', 'FAQ over de aankomst', 'Vanliga frågor om ankomst'),
      items: {
        en: [
          { question: 'Does AMARA Playa have a parking space?', answer: 'Not one of its own. You park on the street or in one of the public car parks; the parking guide shows which.' },
          { question: 'Can we unload at the door?', answer: 'Unload only where signs allow you to stop. If there is no suitable place near the entrance, use a public car park and walk from there.' },
          { question: 'Can we walk from the bus station?', answer: 'Yes, about a kilometre and a quarter of an hour downhill. With a lot of luggage the taxi is more comfortable.' },
          { question: 'How do we enter the building?', answer: 'Completely flexible and with no reception. You open the house door and the apartment door yourselves with a code. We send you the exact access details in good time before you arrive, so a late arrival at night works without any trouble.' }
        ],
        de: [
          { question: 'Hat AMARA Playa einen Parkplatz?', answer: 'Einen eigenen nicht. Ihr parkt auf der Straße oder in einem der öffentlichen Parkhäuser; der Parkguide zeigt, welche.' },
          { question: 'Können wir vor der Tür ausladen?', answer: 'Ladet nur dort aus, wo ihr laut Beschilderung halten dürft. Gibt es am Eingang keine geeignete Stelle, parkt im öffentlichen Parkhaus und geht von dort zu Fuß.' },
          { question: 'Können wir vom Busbahnhof laufen?', answer: 'Ja, etwa einen Kilometer und eine Viertelstunde bergab. Mit viel Gepäck ist das Taxi bequemer.' },
          { question: 'Wie kommen wir ins Gebäude?', answer: 'Ganz flexibel und ohne Rezeption. Ihr öffnet die Haus- und Wohnungstür autonom per Code. Die genauen Zugangsdaten schicken wir euch rechtzeitig vor eurer Anreise, sodass auch eine späte Ankunft nachts problemlos klappt.' }
        ],
        es: [
          { question: '¿Tiene AMARA Playa aparcamiento?', answer: 'Propio no. Aparcáis en la calle o en uno de los parkings públicos; la guía de aparcamiento dice cuáles.' },
          { question: '¿Podemos descargar en la puerta?', answer: 'Descargad solo donde las señales permitan parar. Si no hay un lugar adecuado cerca de la entrada, aparcad en un parking público y seguid a pie.' },
          { question: '¿Podemos ir andando desde la estación de autobuses?', answer: 'Sí, alrededor de un kilómetro y un cuarto de hora cuesta abajo. Con mucho equipaje el taxi es más cómodo.' },
          { question: '¿Cómo entramos en el edificio?', answer: 'Con total flexibilidad y sin recepción. Abrís la puerta del edificio y la del apartamento vosotros mismos con un código. Os enviamos los datos de acceso exactos con tiempo antes de vuestra llegada, de modo que una llegada tardía por la noche no supone ningún problema.' }
        ],
        nl: [
          { question: 'Heeft AMARA Playa een parkeerplaats?', answer: 'Geen eigen. Je parkeert op straat of in een van de openbare parkeergarages; de parkeergids laat zien welke.' },
          { question: 'Kunnen we voor de deur uitladen?', answer: 'Laad alleen uit waar je volgens de borden mag stoppen. Is er bij de ingang geen geschikte plek, parkeer dan in een openbare garage en loop vanaf daar.' },
          { question: 'Kunnen we vanaf het busstation lopen?', answer: 'Ja, ongeveer een kilometer en een kwartier bergaf. Met veel bagage is de taxi comfortabeler.' },
          { question: 'Hoe komen we het gebouw binnen?', answer: 'Helemaal flexibel en zonder receptie. Je opent de deur van het gebouw en van het appartement zelf met een code. De precieze toegangsgegevens sturen we je op tijd vóór aankomst, zodat ook een late aankomst ’s nachts probleemloos verloopt.' }
        ],
        sv: [
          { question: 'Har AMARA Playa en parkeringsplats?', answer: 'Ingen egen. Ni parkerar på gatan eller i ett av de allmänna parkeringshusen; parkeringsguiden visar vilka.' },
          { question: 'Kan vi lasta av vid dörren?', answer: 'Lasta bara av där skyltningen tillåter att ni stannar. Om det saknas en lämplig plats nära entrén, parkera i ett allmänt parkeringshus och gå därifrån.' },
          { question: 'Kan vi gå från busstationen?', answer: 'Ja, ungefär en kilometer och en kvart nedför. Med mycket bagage är taxin bekvämare.' },
          { question: 'Hur kommer vi in i byggnaden?', answer: 'Helt flexibelt och utan reception. Ni öppnar portdörren och lägenhetsdörren själva med en kod. De exakta åtkomstuppgifterna skickar vi er i god tid före ankomsten, så att en sen ankomst på natten fungerar utan problem.' }
        ]
      }
    }
  },
  sidebar: {
    title: l('AMARA Playa arrival summary', 'AMARA Playa auf einen Blick', 'Resumen de llegada a AMARA Playa', 'AMARA Playa in het kort', 'AMARA Playa i korthet'),
    address: l('Address', 'Adresse', 'Dirección', 'Adres', 'Adress'),
    dropOff: l('Unloading', 'Ausladen', 'Descarga', 'Uitladen', 'Avlastning'),
    dropOffValue: l('Where stopping is permitted', 'Wo Halten erlaubt ist', 'Donde se permita parar', 'Waar je mag stoppen', 'Där det är tillåtet att stanna'),
    walkingDistance: l('From the bus station', 'Vom Busbahnhof', 'Desde la estación', 'Vanaf het busstation', 'Från busstationen'),
    busStop: l('Parking', 'Parken', 'Aparcamiento', 'Parkeren', 'Parkering'),
    walkingValue: l('approx. 15 min · 1 km', 'ca. 15 Min. · 1 km', 'aprox. 15 min · 1 km', 'ca. 15 min · 1 km', 'ca 15 min · 1 km'),
    quickContact: l('On arrival', 'Bei der Ankunft', 'Al llegar', 'Bij aankomst', 'Vid ankomsten'),
    taxi: l('Open destination', 'Ziel öffnen', 'Abrir destino', 'Bestemming openen', 'Öppna destination'),
    emergency: l('Emergency', 'Notfall', 'Emergencias', 'Noodgeval', 'Nödfall'),
    mapTitle: l('The way to AMARA Playa', 'Der Weg zu AMARA Playa', 'El camino a AMARA Playa', 'De weg naar AMARA Playa', 'Vägen till AMARA Playa'),
    taxiNoteLabel: l('For the taxi', 'Fürs Taxi', 'Para el taxi', 'Voor de taxi', 'För taxin'),
    routeTitle: l('Final destination', 'Letztes Ziel', 'Destino final', 'Eindbestemming', 'Slutdestination')
  }
};

export const nerjaArrivalGuideSteps = {
  en: ['Calle Castilla Pérez 60 into the sat-nav.', 'Unload the luggage if there is a permitted stop near the entrance.', 'Take the car to a street space or the car park.', 'Back to the entrance and up to the fifth floor by lift.', 'The access details are in your arrival message.'],
  de: ['Calle Castilla Pérez 60 ins Navi.', 'Ladet das Gepäck aus, wenn ihr in der Nähe des Eingangs halten dürft.', 'Das Auto auf einen Straßenplatz oder ins Parkhaus bringen.', 'Zurück zum Eingang und mit dem Aufzug in den fünften Stock.', 'Der Zugang steht in eurer Anreise-Nachricht.'],
  es: ['Calle Castilla Pérez 60 en el navegador.', 'Descargad el equipaje si hay un lugar permitido para parar cerca de la entrada.', 'Llevar el coche a una plaza en la calle o al parking.', 'Volver a la entrada y subir en ascensor a la quinta planta.', 'El acceso está en vuestro mensaje de llegada.'],
  nl: ['Calle Castilla Pérez 60 in de navigatie.', 'Laad je bagage uit als je in de buurt van de ingang mag stoppen.', 'De auto naar een plek op straat of de parkeergarage brengen.', 'Terug naar de ingang en met de lift naar de vijfde verdieping.', 'De toegang staat in je aankomstbericht.'],
  sv: ['Calle Castilla Pérez 60 i GPS:en.', 'Lasta av bagaget om det finns en tillåten plats att stanna på nära entrén.', 'Köra bilen till en gatuplats eller parkeringshuset.', 'Tillbaka till entrén och med hissen upp till femte våningen.', 'Hur ni kommer in står i ert ankomstmeddelande.']
};

export const nerjaArrivalGuideBusRoutes = {
  en: [{ id: 'walk', title: 'On foot', meta: 'Approx. 15 minutes · 1 km', text: 'A quarter of an hour downhill through town, with light luggage a first look at Nerja.' }, { id: 'taxi', title: 'By taxi', meta: 'With several suitcases', text: 'Give the driver the full address so they can drop you off at a permitted place nearby.' }],
  de: [{ id: 'walk', title: 'Zu Fuß', meta: 'Ca. 15 Minuten · 1 km', text: 'Eine Viertelstunde bergab durch die Stadt, mit leichtem Gepäck ein erster Blick auf Nerja.' }, { id: 'taxi', title: 'Mit dem Taxi', meta: 'Mit mehreren Koffern', text: 'Nennt dem Fahrer die vollständige Adresse, damit er euch in der Nähe an einer erlaubten Stelle absetzt.' }],
  es: [{ id: 'walk', title: 'A pie', meta: 'Aprox. 15 minutos · 1 km', text: 'Un cuarto de hora cuesta abajo por la ciudad, con poco equipaje un primer vistazo a Nerja.' }, { id: 'taxi', title: 'En taxi', meta: 'Con varias maletas', text: 'Indicad la dirección completa al taxista para que os deje en un lugar permitido cerca de la entrada.' }],
  nl: [{ id: 'walk', title: 'Te voet', meta: 'Ca. 15 minuten · 1 km', text: 'Een kwartier bergaf door de stad, met lichte bagage een eerste blik op Nerja.' }, { id: 'taxi', title: 'Met de taxi', meta: 'Met meerdere koffers', text: 'Geef de chauffeur het volledige adres, zodat je op een toegestane plek in de buurt kunt uitstappen.' }],
  sv: [{ id: 'walk', title: 'Till fots', meta: 'Ca 15 minuter · 1 km', text: 'En kvart nedför genom stan, med lätt bagage en första blick på Nerja.' }, { id: 'taxi', title: 'Med taxi', meta: 'Med flera resväskor', text: 'Ge föraren hela adressen så kan ni stiga av på en tillåten plats i närheten.' }]
};
