import { allDestinationsHref, readSelection, type BookingSelection } from './bookingSelection';
import { nightsBetween } from './calendarDates';
import { CONCURRENCY, fillStayCard } from './staySearchCards';

type ResultsCopy = Record<string, string>;
async function runWithConcurrency<T>(items: T[], worker: (item: T) => Promise<void>) {
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, items.length) }, async () => {
    while (next < items.length) {
      const item = items[next++];
      await worker(item);
    }
  }));
}

export function enhanceStaySearchResults() {
  document.querySelectorAll<HTMLElement>('[data-am-stay-search-results]').forEach((root) => {
    if (root.dataset.amStaySearchEnhanced === 'true') return;
    root.dataset.amStaySearchEnhanced = 'true';
    const copy = JSON.parse(root.dataset.amStaySearchCopy || '{}') as ResultsCopy;
    const language = root.dataset.amStaySearchLanguage || 'en-GB';
    const header = document.querySelector<HTMLElement>('[data-am-search-header]')!;
    const title = header.querySelector<HTMLElement>('#stay-search-title')!;
    const titleClass = title.className;
    const trip = header.querySelector<HTMLElement>('[data-am-search-trip]')!;
    const summary = trip.querySelector<HTMLElement>('[data-am-stay-search-summary]');
    const edit = trip.querySelector<HTMLButtonElement>('[data-am-search-edit]')!;
    const editor = header.querySelector<HTMLElement>('#stay-search-editor')!;
    const benefits = header.querySelector<HTMLElement>('[data-am-search-benefits]')!;
    const state = root.querySelector<HTMLElement>('[data-am-stay-search-state]');
    const warning = root.querySelector<HTMLElement>('[data-am-stay-search-warning]');
    const available = root.querySelector<HTMLElement>('[data-am-stay-search-available]');
    const resultsHeading = root.querySelector<HTMLElement>('[data-am-stay-search-results-heading]');
    const empty = root.querySelector<HTMLElement>('[data-am-stay-search-empty]');
    const emptyCopy = root.querySelector<HTMLElement>('[data-am-stay-search-empty-copy]');
    const allLink = root.querySelector<HTMLAnchorElement>('[data-am-stay-search-all-link]');
    const cards = [...root.querySelectorAll<HTMLElement>('[data-am-stay-result]')];
    if (!summary || !state || !warning || !available || !resultsHeading || !empty || !emptyCopy || !allLink) return;
    const destinationLabel = (destination: BookingSelection['destination']) =>
      document.querySelector<HTMLOptionElement>(
        `[data-am-stay-search-destination] option[value="${destination}"]`
      )?.textContent || destination.charAt(0).toUpperCase() + destination.slice(1);
    const { selection: input, explicit } = readSelection();
    const controller = new AbortController();
    const { signal } = controller;

    const setSubmitted = (submitted: boolean) => {
      root.toggleAttribute('data-submitted', submitted);
      header.querySelectorAll<HTMLElement>('[data-am-search-intro]').forEach(el => { el.hidden = submitted; });
      title.className = submitted ? 'am-text-subtitle text-on-surface' : titleClass;
      title.textContent = copy.resultsTitle;
      resultsHeading.classList.toggle('sr-only', submitted);
      trip.hidden = !submitted;
      editor.hidden = submitted;
      edit.setAttribute('aria-expanded', String(!editor.hidden));
      (submitted ? root : header).append(benefits);
    };
    edit.addEventListener('click', () => {
      editor.hidden = !editor.hidden;
      edit.setAttribute('aria-expanded', String(!editor.hidden));
    });

    // Each submitted search owns a document. Edits invalidate its entire batch,
    // including slow replies and candidates still waiting in the queue.
    const preview = (choice: BookingSelection) => {
      controller.abort();
      if (!trip.hidden) setSubmitted(false);
      summary.textContent = '';
      empty.hidden = warning.hidden = allLink.hidden = true;
      state.textContent = choice.departure ? copy.checkSelection : copy.destinationStaysPrompt;
      resultsHeading.textContent = choice.destination === 'all' ? copy.allStaysTitle :
        copy.destinationStaysTitle.replace('{destination}', destinationLabel(choice.destination));
      for (const card of cards) {
        card.hidden = !!choice.arrival || (choice.destination !== 'all' &&
          card.dataset.amStayDestination !== choice.destination);
        card.querySelectorAll<HTMLElement>('[data-am-stay-result-summary], [data-am-stay-result-price-wrap]')
          .forEach(el => { el.hidden = true; });
        card.querySelectorAll<HTMLAnchorElement>('[data-am-stay-result-base-href]')
          .forEach(link => { link.href = link.dataset.amStayResultBaseHref!; });
      }
      available.hidden = !!choice.arrival;
    };
    document.querySelector('[data-am-stay-search-form]')?.addEventListener('am:search-edited', event => {
      preview((event as CustomEvent<BookingSelection>).detail);
    });
    window.addEventListener('pagehide', () => {
      controller.abort();
      available.hidden = true;
    });
    if (!explicit) {
      preview(input);
      return;
    }

    setSubmitted(true);
    const dateFormat = new Intl.DateTimeFormat(language, {
      day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
    });
    const countLabel = (key: 'night' | 'nights' | 'guest' | 'guestsPlural', count: number) =>
      copy[key].replace('{count}', String(count));
    const nights = nightsBetween(input.arrival, input.departure);
    const selectedDestinationLabel = destinationLabel(input.destination);
    summary.textContent = [
      selectedDestinationLabel,
      dateFormat.formatRange(new Date(input.arrival), new Date(input.departure)),
      countLabel(nights === 1 ? 'night' : 'nights', nights),
      countLabel(input.guests === 1 ? 'guest' : 'guestsPlural', input.guests)
    ].join(' · ');
    state.textContent = copy.loading;
    const candidates = cards.filter((card) => {
      const destinationMatches = input.destination === 'all' || card.dataset.amStayDestination === input.destination;
      return destinationMatches && Number(card.dataset.amStayOccupancy) >= input.guests;
    });
    const success: HTMLElement[] = [];
    const technical: HTMLElement[] = [];

    const checkCandidate = async (card: HTMLElement) => {
      if (signal.aborted) return;
      try {
        if (await fillStayCard(card, input, language, '', signal)) success.push(card);
      } catch {
        if (!signal.aborted) technical.push(card);
      }
    };

    void runWithConcurrency(candidates, checkCandidate).then(() => {
      if (signal.aborted) return;
      state.textContent = '';
      // The warning is useful only beside valid results. When every request
      // fails, the single error below is clearer than two technical messages.
      warning.hidden = technical.length === 0 || success.length === 0;
      available.hidden = success.length === 0;
      if (success.length > 0) {
        title.textContent = success.length === 1 ? copy.oneAvailable :
          copy.severalAvailable.replace('{count}', String(success.length));
        return;
      }
      empty.hidden = false;
      if (technical.length > 0) {
        emptyCopy.textContent = copy.searchError;
      } else {
        emptyCopy.textContent = copy.empty.replace('{destination}', selectedDestinationLabel);
      }
      // Another destination is useful only when the search completed and no
      // stay was free. It cannot solve a technical request failure.
      if (technical.length === 0 && input.destination !== 'all' && cards.some(card =>
        card.dataset.amStayDestination !== input.destination && Number(card.dataset.amStayOccupancy) >= input.guests
      )) {
        allLink.href = allDestinationsHref(window.location.pathname, input.arrival, input.departure, input.guests);
        allLink.hidden = false;
      }
    });
  });
}
