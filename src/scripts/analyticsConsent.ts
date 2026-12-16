const CONSENT_COOKIE = 'amara_cookie_consent';
const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180;
const MEASUREMENT_ID = 'G-KJKE3L1HV3';

type ConsentChoice = 'necessary' | 'analytics';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function readConsent(): ConsentChoice | null {
  const prefix = `${CONSENT_COOKIE}=`;
  const stored = document.cookie
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix))
    ?.slice(prefix.length);

  return stored === 'necessary' || stored === 'analytics' ? stored : null;
}

function writeConsent(choice: ConsentChoice): void {
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE}=${choice}; Max-Age=${CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;
}

function deleteAnalyticsCookies(): void {
  document.cookie
    .split(';')
    .map((part) => part.trim().split('=')[0])
    .filter((name) => name === '_ga' || name.startsWith('_ga_'))
    .forEach((name) => {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
      if (window.location.hostname.endsWith('amara-lodging.es')) {
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.amara-lodging.es; SameSite=Lax; Secure`;
      }
    });
}

type JourneyEvent = 'select_itinerary' | 'select_destination' | 'select_item' | 'view_item'
  | 'availability_click' | 'search_availability' | 'quote_received' | 'begin_checkout';

let consentRevision = 0;

function canMeasure(): boolean {
  return location.hostname === 'amara-lodging.es' && readConsent() === 'analytics'
    && window[`ga-disable-${MEASUREMENT_ID}`] === false && typeof window.gtag === 'function';
}

// Retain campaign attribution, never send the date/guest inputs from the finder.
function reportingUrl(raw: string): string {
  if (!raw) return '';
  const url = new URL(raw);
  for (const key of ['arrival', 'departure', 'guests', 'adults', 'children', 'pets']) {
    url.searchParams.delete(key);
  }
  return url.href;
}

function track(name: JourneyEvent, params: Record<string, unknown> = {}): void {
  if (!canMeasure()) return;
  const duration = document.querySelector<HTMLInputElement>(
    '[data-am-page="southern-spain-itinerary"] input[name="duration"]:checked'
  )?.value;
  try {
    window.gtag?.('event', name, {
      send_to: MEASUREMENT_ID,
      site_language: document.documentElement.lang,
      ...(duration && ['7', '10', '14'].includes(duration)
        ? { article_id: 'southern-spain-itinerary', itinerary_days: Number(duration) } : {}),
      ...params
    });
  } catch {
    // A blocked tag must never interrupt a search or checkout.
  }
}

function rental(stay: string) {
  return { stay_id: stay, items: [{ item_id: stay, quantity: 1 }] };
}

export function trackFinderSearch(destination: string, nights: number): void {
  track('search_availability', { search_origin: 'finder', destination, nights });
}

export function startStaySearch(stay: string, nights: number, prefilled: boolean) {
  const revision = consentRevision;
  const optedIn = readConsent() === 'analytics';
  const params = { stay_id: stay, nights, search_origin: prefilled ? 'prefilled' : 'calendar' };
  if (!prefilled) track('search_availability', params);
  // Only the current, validated response may call this. Never replay a pre-consent request.
  return () => {
    if (optedIn && revision === consentRevision) track('quote_received', params);
  };
}

export function trackCheckout(stay: string, offer: { nights: number; value: number; currency: string }, sticky: boolean): void {
  track('begin_checkout', { ...rental(stay), ...offer, checkout_origin: sticky ? 'sticky' : 'calendar' });
}

function observeJourney(banner: HTMLElement): void {
  const stays = new Map<string, string>(JSON.parse(banner.dataset.amStayTargets || '[]'));
  const current = stays.get(location.pathname);
  const article = document.querySelector('[data-am-page="southern-spain-itinerary"]');
  if (current && document.querySelector('[data-am-stay-booking-calendar]')) {
    track('view_item', rental(current));
  }
  article?.addEventListener('change', (event) => {
    if (event.target instanceof HTMLInputElement && event.target.name === 'duration' && event.target.checked) {
      track('select_itinerary');
    }
  });

  const onAction = (event: MouseEvent) => {
    if (!(event.target instanceof Element) || !canMeasure() || event.button > 1 || event.detail > 1) return;
    const target = event.target.closest<HTMLElement>('a[href], [data-am-booking-open], [data-am-availability-action]');
    if (!target) return;
    if (target.matches('[data-am-availability-action], [data-am-booking-open]')) {
      track('availability_click', current ? { stay_id: current } : {});
      return;
    }
    if (!(target instanceof HTMLAnchorElement) || event.defaultPrevented) return;
    if (article?.contains(target) && target.dataset.amDestination) {
      track('select_destination', { destination: target.dataset.amDestination });
      return;
    }
    if (target.origin !== location.origin) return;
    const stay = stays.get(target.pathname);
    if (stay && stay !== current) {
      track('select_item', { ...rental(stay), item_list_id: article?.contains(target) ? 'southern-spain-itinerary' : 'site' });
    }
  };
  document.addEventListener('click', onAction);
  document.addEventListener('auxclick', onAction);
}

function loadAnalytics(banner: HTMLElement): void {
  if (window.location.hostname !== 'amara-lodging.es') {
    disableAnalytics();
    return;
  }

  // Re-enabling must always clear the opt-out flag, even when the script tag is
  // already present from an earlier consent in the same document. The injection
  // below stays guarded so the script loads only once.
  window[`ga-disable-${MEASUREMENT_ID}`] = false;

  if (document.querySelector<HTMLScriptElement>(`script[data-am-ga4="${MEASUREMENT_ID}"]`)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(..._args: unknown[]) {
    // The Google tag consumes the arguments object as a queued command.
    window.dataLayer?.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, {
    cookie_flags: 'SameSite=Lax;Secure',
    cookie_update: true,
    page_location: reportingUrl(location.href),
    page_referrer: reportingUrl(document.referrer)
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
  script.dataset.amGa4 = MEASUREMENT_ID;
  document.head.append(script);
  observeJourney(banner);
}

function disableAnalytics(): void {
  consentRevision += 1;
  window[`ga-disable-${MEASUREMENT_ID}`] = true;
  deleteAnalyticsCookies();
}

export function enhanceAnalyticsConsent(): void {
  const banner = document.querySelector<HTMLElement>('[data-am-analytics-consent]');
  if (!banner) return;

  const showBanner = (): void => {
    banner.hidden = false;
  };

  const hideBanner = (): void => {
    banner.hidden = true;
  };

  const storedChoice = readConsent();
  if (storedChoice === 'analytics') {
    loadAnalytics(banner);
  } else {
    disableAnalytics();
    if (storedChoice === null) showBanner();
  }

  banner.querySelectorAll<HTMLButtonElement>('[data-am-consent-choice]').forEach((button) => {
    button.addEventListener('click', () => {
      const choice = button.dataset.amConsentChoice;
      if (choice !== 'necessary' && choice !== 'analytics') return;

      writeConsent(choice);
      if (choice === 'analytics') loadAnalytics(banner);
      else disableAnalytics();
      hideBanner();
    });
  });

  document.querySelectorAll<HTMLElement>('[data-am-consent-settings]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      showBanner();
      banner.querySelector<HTMLElement>('[data-am-consent-choice]')?.focus();
    });
  });
}
