import { southernSpainContent } from './southernSpainContent';
import type { LocalizedText } from '../types/content';
import type { AmaraAuthoringSeo } from '../types/seo';

const l = (en: string, de: string, es: string, nl: string, sv: string): LocalizedText => ({
  en, de, es, nl, sv
});

export const magazineSeo: AmaraAuthoringSeo = {
  version: '2026-12-16-magazine-v1',
  pageType: 'B',
  entityKey: 'amara-brand',
  languages: {
    en: {
      title: "AMARA Magazine | Travel stories from Andalusia",
      description: "Travel through Andalusia with us. In this issue, take the coast road from Málaga, spend a morning in Frigiliana and follow the Darro in Granada.",
      robots: 'index, follow',
      canonical: 'auto'
    },
    de: {
      title: "AMARA Magazin | Reisegeschichten aus Andalusien",
      description: "Entdeckt Andalusien zu zweit. In dieser Ausgabe fahren wir von Málaga ans Meer, frühstücken in Frigiliana und folgen dem Darro durch Granada.",
      robots: 'index, follow',
      canonical: 'auto'
    },
    es: {
      title: "Revista AMARA | Viajes en pareja por Andalucía",
      description: "Recorred Andalucía en pareja. En este número salimos de Málaga por la costa, desayunamos en Frigiliana y seguimos el curso del Darro en Granada.",
      robots: 'index, follow',
      canonical: 'auto'
    },
    nl: {
      title: "AMARA Magazine | Reisverhalen uit Andalusië",
      description: "Ontdek Andalusië met z’n tweeën. In dit nummer rijden we vanuit Málaga langs zee, ontbijten we in Frigiliana en volgen we de Darro door Granada.",
      robots: 'index, follow',
      canonical: 'auto'
    },
    sv: {
      title: "AMARA Magasin | Resor för två i Andalusien",
      description: "Upptäck Andalusien tillsammans. I det här numret tar vi kustvägen från Málaga, äter frukost i Frigiliana och följer floden Darro i Granada.",
      robots: 'index, follow',
      canonical: 'auto'
    }
  }
};

export const magazineContent = {
  issue: l(
    "Andalusia · Issue 01",
    "Andalusien · Ausgabe 01",
    "Andalucía · Número 01",
    "Andalusië · Nummer 01",
    "Andalusien · Nummer 01"
  ),
  tagline: l(
    "Journeys for two through southern Spain",
    "Zu zweit durch den Süden Spaniens",
    "Por el sur de España en pareja",
    "Samen door Zuid-Spanje",
    "För två genom södra Spanien"
  ),
  cover: l(
    "Cover story",
    "Titelgeschichte",
    "En portada",
    "Omslagverhaal",
    "Omslagsberättelse"
  ),
  subtitle: southernSpainContent.subtitle,
  teaser: l(
    "The fastest way from Málaga to Granada runs inland. We take the coast road. Three nights between the mountains and the sea leave time to find your way back to the same café twice.",
    "Der schnelle Weg von Málaga nach Granada führt durchs Landesinnere. Wir fahren am Meer entlang. Drei Nächte zwischen Bergen und Küste lassen Zeit, zweimal im selben Café zu frühstücken.",
    "El camino más rápido de Málaga a Granada va por el interior. Nosotros seguimos la costa. Con tres noches entre la sierra y el mar, hay tiempo para repetir desayuno en el mismo café.",
    "De snelste weg van Málaga naar Granada loopt door het binnenland. Wij rijden langs zee. Met drie nachten tussen de bergen en de kust is er tijd om twee keer in hetzelfde café te ontbijten.",
    "Snabbaste vägen från Málaga till Granada går genom inlandet. Vi följer kusten. Tre nätter mellan bergen och havet ger er tid att äta frukost på samma kafé två gånger."
  ),
  read: l(
    "Explore the southern Spain itinerary",
    "Zur Andalusien-Rundreise",
    "Ver la ruta por Andalucía",
    "Bekijk de rondreis door Andalusië",
    "Se resplanen för Andalusien"
  ),
  chapters: l(
    "Inside this issue",
    "In dieser Ausgabe",
    "En este número",
    "In dit nummer",
    "I det här numret"
  ),
  plan: l(
    "From Málaga to Seville, day by day",
    "Von Málaga nach Sevilla, Tag für Tag",
    "De Málaga a Sevilla, día a día",
    "Van Málaga naar Sevilla, dag voor dag",
    "Från Málaga till Sevilla, dag för dag"
  ),
  flyhead: southernSpainContent.flyhead,
  morning: southernSpainContent.village,
  beach: l(
    "An hour or a day on Nerja’s beaches?",
    "Eine Stunde oder ein ganzer Tag am Strand in Nerja?",
    "¿Una hora o todo el día en las playas de Nerja?",
    "Een uur of een hele dag op het strand van Nerja?",
    "En timme eller en hel dag på stranden i Nerja?"
  ),
  city: southernSpainContent.granada,
  stops: l(
    "Two nights in Córdoba",
    "Zwei Nächte in Córdoba",
    "Dos noches en Córdoba",
    "Twee nachten in Córdoba",
    "Två nätter i Córdoba"
  ),
  homebound: l(
    "The last evening in Seville",
    "Der letzte Abend in Sevilla",
    "La última tarde en Sevilla",
    "De laatste avond in Sevilla",
    "Sista kvällen i Sevilla"
  ),
  malaga: southernSpainContent.malaga,
  returnTitle: southernSpainContent.returnTitle,
  stay: l(
    "Village or sea?",
    "Dorf oder Meer?",
    "¿Pueblo o mar?",
    "Dorp of zee?",
    "By eller hav?"
  )
};
