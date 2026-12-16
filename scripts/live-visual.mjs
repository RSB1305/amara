import { appendFile, mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { buildPublicRoutePath, DEFAULT_PUBLIC_ROUTE_LOCALE } from '../src/lib/publicRouteManifest.mjs';

const origin = 'https://amara-lodging.es';
const output = 'output/live-visual';
const pages = [
  ['home', 'Startseite'],
  ['about', 'Über AMARA'],
  ['la-amara-lounis', 'Lounis']
];
const viewports = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 }
];

async function capture(browser, url, viewport, file) {
  const mobile = viewport.width < 800;
  const page = await browser.newPage({
    viewport, isMobile: mobile, hasTouch: mobile, reducedMotion: 'reduce', locale: 'es-ES'
  });
  const issues = [];
  try {
    page.setDefaultTimeout(15_000);
    await page.context().addCookies([{ url: origin, name: 'amara_cookie_consent', value: 'necessary' }]);
    const response = await page.goto(url, { waitUntil: 'load', timeout: 30_000 });
    // Only archive the requested public page. Never capture a login or redirect target.
    if (response?.status() !== 200) return ['HTTP ' + (response?.status() ?? 'ohne Antwort')];
    if (page.url() !== url ||
        await page.locator('link[rel="canonical"]').getAttribute('href') !== url) {
      return ['Öffentliche Seite nicht wie erwartet erreichbar'];
    }

    // Let the browser account for clipping in mobile galleries. Only images
    // encountered on the vertical trip through the page belong in the screenshot.
    const images = await page.evaluateHandle(async () => {
      const seen = new Set();
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) seen.add(entry.target);
      });
      for (const image of document.images) observer.observe(image);
      const scroll = async top => {
        window.scrollTo({ top, behavior: 'instant' });
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      };
      for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight) await scroll(y);
      observer.disconnect();
      // Re-enter the booking section on the way up so its sticky bar can stand down.
      for (let y = window.scrollY; y > 0; y -= window.innerHeight) await scroll(y);
      await scroll(0);
      return [...seen];
    });
    try {
      await page.waitForFunction(visible =>
        document.fonts.status === 'loaded' && visible.every(image => image.complete), images);
    } catch {
      issues.push('Bilder oder Schriften laden zu langsam');
    }

    const layout = await page.evaluate(visible => {
      const problems = [];
      const width = document.documentElement.clientWidth;
      if (document.documentElement.scrollWidth > width + 1) problems.push('Seitlicher Überlauf');
      for (const [selector, name] of [
        ['header', 'Kopfzeile'], ['main h1', 'Überschrift'], ['footer', 'Fußzeile']
      ]) {
        const node = document.querySelector(selector);
        const box = node?.getBoundingClientRect();
        if (!box?.width || !box.height || !node.checkVisibility({ opacityProperty: true, visibilityProperty: true })) {
          problems.push(name + ' nicht sichtbar');
        } else if (box.left < -1 || box.right > width + 1 || node.scrollWidth > node.clientWidth + 1) {
          problems.push(name + ' zu breit');
        }
      }
      const bar = document.querySelector('[data-am-stay-sticky-cta]:not([hidden])');
      const heading = document.querySelector('main h1')?.getBoundingClientRect();
      if (heading && bar && bar.getBoundingClientRect().top < heading.bottom) {
        problems.push('Buchungsleiste über der Überschrift');
      }
      if (!visible.length || visible.some(image => !image.naturalWidth)) problems.push('Bild fehlt');
      return problems;
    }, images);
    if (page.url() !== url) return ['Unerwarteter Seitenwechsel'];
    await page.screenshot({ path: file, fullPage: true, quality: 85, animations: 'disabled' });
    return [...issues, ...layout];
  } finally {
    await page.close();
  }
}

async function report(line) {
  console.log(line);
  if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, line + '\n');
}

export async function checkLivePages(browser) {
  await mkdir(output, { recursive: true });
  const release = process.env.RELEASE_SHA?.slice(0, 8);
  await report('## AMARA · Live-Prüfung' + (release ? ' · ' + release : '') + '\n');
  await report('| Seite | Fenster | Ergebnis |');
  await report('| --- | --- | --- |');
  for (const [key, title] of pages) {
    const url = origin + buildPublicRoutePath(key, DEFAULT_PUBLIC_ROUTE_LOCALE);
    for (const viewport of viewports) {
      const size = viewport.width + ' × ' + viewport.height;
      let issues;
      try {
        issues = await capture(browser, url, viewport, output + '/' + key + '-' + viewport.width + '.jpg');
      } catch (error) {
        console.error(key, size, error.name);
        issues = ['Seite oder Screenshot nicht verfügbar'];
      }
      if (issues.length) process.exitCode = 1;
      await report('| [' + title + '](' + url + ') | ' + size + ' | ' + (issues.join(', ') || 'OK') + ' |');
    }
  }
}

if (import.meta.main) {
  const browser = await chromium.launch();
  try {
    await checkLivePages(browser);
  } finally {
    await browser.close();
  }
}
