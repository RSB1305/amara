import { execFile } from 'node:child_process';
import { appendFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { buildPublicRoutePath, DEFAULT_PUBLIC_ROUTE_LOCALE } from '../src/lib/publicRouteManifest.mjs';

const pages = [
  ['home', 'Startseite'],
  ['about', 'Über AMARA'],
  ['la-amara-lounis', 'Lounis']
];
const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
const apiKey = process.env.PAGESPEED_API_KEY?.trim();
// Keep the optional Google credential out of the Lighthouse and Chrome processes.
delete process.env.PAGESPEED_API_KEY;

async function pageSpeed(url, device) {
  const api = new URL('https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed');
  api.searchParams.set('url', url);
  api.searchParams.set('strategy', device.toUpperCase());
  api.searchParams.set('locale', 'de');
  for (const category of categories) {
    api.searchParams.append('category', category.toUpperCase().replace('-', '_'));
  }
  const response = await fetch(api, {
    headers: apiKey ? { 'X-Goog-Api-Key': apiKey } : {},
    redirect: 'error',
    signal: AbortSignal.timeout(70_000)
  });
  if (!response.ok) {
    await response.body?.cancel();
    return { status: response.status };
  }
  return { report: (await response.json()).lighthouseResult };
}

async function lighthouse(url, device) {
  const { stdout } = await promisify(execFile)(process.env.LIGHTHOUSE_BIN || 'lighthouse', [
    url, '--quiet', '--output=json', '--output-path=stdout',
    '--only-categories=' + categories.join(','),
    '--chrome-flags=--headless --disable-dev-shm-usage',
    ...(device === 'desktop' ? ['--preset=desktop'] : [])
  ], { timeout: 75_000, maxBuffer: 32 * 1024 * 1024 });
  return JSON.parse(stdout);
}

function metrics(report, url, device) {
  if (!report || (report.runtimeError && report.runtimeError.code !== 'NO_ERROR')) return;
  if ((report.finalUrl ?? report.finalDisplayedUrl) !== url) return;
  const measuredDevice = report.configSettings?.formFactor ?? report.configSettings?.emulatedFormFactor;
  if (measuredDevice && measuredDevice !== device) return;
  const scores = categories.map(key => report.categories?.[key]?.score);
  const lcp = report.audits?.['largest-contentful-paint']?.numericValue;
  const cls = report.audits?.['cumulative-layout-shift']?.numericValue;
  if (!scores.every(value => Number.isFinite(value) && value >= 0 && value <= 1) ||
      !Number.isFinite(lcp) || lcp <= 0 || !Number.isFinite(cls) || cls < 0) return;
  return { scores: scores.map(score => Math.round(score * 100)), lcp, cls };
}

const rows = [
  '## PageSpeed Insights für AMARA',
  '',
  'Öffentliche spanische Seiten · Labormessungen · ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC',
  '',
  '| Seite | Gerät | Quelle | Leistung | Barrierefreiheit | Best Practices | SEO | LCP | CLS | Mobile Ziele |',
  '| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |'
];
let unavailable = 0;
let skipGoogle;
for (const [key, title] of pages) {
  const url = 'https://amara-lodging.es' + buildPublicRoutePath(key, DEFAULT_PUBLIC_ROUTE_LOCALE);
  for (const device of ['mobile', 'desktop']) {
    const mobile = device === 'mobile';
    const label = mobile ? 'Mobil' : 'Desktop';
    const link = 'https://pagespeed.web.dev/analysis?url=' + encodeURIComponent(url) + '&form_factor=' + device;
    const prefix = '| [' + title + '](' + url + ') | [' + label + '](' + link + ') | ';
    let source = 'Google';
    let result;
    let reason;
    if (!skipGoogle) {
      // Only include controlled status values in the summary, never Google's raw response.
      try {
        const { report, status } = await pageSpeed(url, device);
        result = metrics(report, url, device);
        reason = status ? 'HTTP ' + status : 'ungültige Messung';
        if ([401, 403, 429].includes(status)) skipGoogle = reason;
      } catch {
        reason = 'Anfrage fehlgeschlagen';
      }
    }
    if (!result) {
      source = 'Lighthouse';
      if (reason) {
        console.log('::warning::' + title + ' (' + label + ') – Google ' + reason + '. Ersatzmessung auf GitHub.');
      }
      try {
        result = metrics(await lighthouse(url, device), url, device);
      } catch {
        // Keep the remaining pages measurable even if the runner has no working browser.
      }
    }
    if (!result) {
      unavailable++;
      rows.push(prefix + 'Keine Messung | — | — | — | — | — | — | — |');
      continue;
    }
    const { scores, lcp, cls } = result;
    const missed = [];
    if (mobile && scores[0] < 90) missed.push('Leistung');
    if (mobile && lcp > 2500) missed.push('LCP');
    if (mobile && cls > 0.1) missed.push('CLS');
    const status = mobile ? (missed.length ? 'Prüfen · ' + missed.join(', ') : 'Erreicht') : '—';
    rows.push(prefix + [source, ...scores, Math.round(lcp) + ' ms', cls.toFixed(3), status].join(' | ') + ' |');
  }
}
rows.push('', 'Mobile Ziele nach dem AMARA-Standard · Leistung ≥ 90 · LCP ≤ 2.500 ms · CLS ≤ 0,1',
  '', 'LCP misst die Ladezeit des größten sichtbaren Elements. CLS erfasst unerwartete Layoutverschiebungen.',
  '', 'Die Gerätelinks starten eine neue Google-Analyse. Bei fehlenden Google-Werten misst Lighthouse auf dem GitHub-Runner unter anderen Bedingungen.');
if (skipGoogle) rows.push('', 'Google PageSpeed Insights war eingeschränkt (' + skipGoogle + '). Für die übrigen Seiten wurde Lighthouse angefordert.');
if (process.env.RELEASE_SHA) rows.push('', 'Auslöser · ' + process.env.RELEASE_SHA);
const summary = rows.join('\n') + '\n';
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
console.log(summary);
if (unavailable) {
  console.error('::error::' + unavailable + ' von 6 Messungen fehlen.');
  process.exitCode = 1;
}
