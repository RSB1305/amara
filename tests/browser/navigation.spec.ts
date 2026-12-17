import { expect, test, type Page } from '@playwright/test';
import { dev } from 'astro';
import { fileURLToPath } from 'node:url';
import { trustLabels } from '../../src/content/trustLabels';
import { resolveLink, resolveOptionalLink } from '../../src/lib/linkResolver';
import type { AmaraLanguage } from '../../src/types/seo';

/**
 * Characterization tests for the shared global navigation.
 *
 * These assert the delivered contract — DOM shape, ARIA state, focus movement,
 * inert containment and scroll lock — rather than visual appearance, so they
 * stay valid across an internal decomposition of the component.
 */

const PORT = 4323;
const ORIGIN = `http://127.0.0.1:${PORT}`;

/** The browser project pins a baseURL for the map dialog server; address this one explicitly. */
const url = (path: string) => `${ORIGIN}${path}`;

const LANGUAGES: AmaraLanguage[] = ['en', 'de', 'es', 'nl', 'sv'];

const MOBILE_VIEWPORT = { width: 390, height: 844 };
const DESKTOP_VIEWPORT = { width: 1280, height: 900 };

let astroServer: Awaited<ReturnType<typeof dev>> | undefined;

test.beforeAll(async () => {
  astroServer = await dev({
    root: fileURLToPath(new URL('../../', import.meta.url)),
    server: {
      host: '127.0.0.1',
      port: PORT
    },
    logLevel: 'silent'
  });
});

test.afterAll(async () => {
  await astroServer?.stop();
});

/** Navigation markup is in the initial response; no image or font work needs to settle first. */
const openPage = (page: Page, path: string) =>
  page.goto(url(path), { waitUntil: 'domcontentloaded' });

const isInert = (page: Page, selector: string) =>
  page.locator(selector).evaluate((element) => (element as HTMLElement).inert);

const expectContextNavigationPinned = (page: Page) =>
  expect
    .poll(
      () =>
        page
          .locator('[data-am-context-navigation]')
          .evaluate((element) => Math.round(element.getBoundingClientRect().top)),
      { timeout: 1_000 }
    )
    .toBeLessThanOrEqual(1);

/**
 * Everything the header sits next to inside the interaction root. The component walks
 * this branch itself, so the test asserts the resulting containment rather than a
 * hardcoded list of page sections.
 */
const backgroundSiblingInertStates = (page: Page) =>
  page.evaluate(() => {
    const header = document.querySelector('[data-am-navigation]');
    const root = header?.closest('[data-am-interaction-root]');
    if (!header || !root) return null;

    return Array.from(root.children)
      .filter((child) => child !== header && child.tagName !== 'SCRIPT')
      .map((child) => (child as HTMLElement).inert);
  });

test('the header exposes three calm desktop groups with the Guest Guide inside About us', async ({ page }) => {
  await openPage(page, resolveLink('home', 'en'));

  await expect(page.locator('header[data-am-navigation]')).toHaveCount(1);
  await expect(page.getByRole('banner')).toHaveCount(1);
  await expect(page.locator('[data-am-experience-access]')).toHaveAttribute(
    'href',
    '/en/guest-guide/access'
  );
  await expect(page.locator('[data-am-experience-access]')).toHaveAccessibleName(
    'Open the Guest Guide'
  );
  const availabilityAction = page.locator('[data-am-availability-action]');
  await expect(availabilityAction).toHaveAccessibleName(
    'Check availability'
  );
  await expect(page.locator('[data-am-navigation] .am-nav__cta-icon')).toBeVisible();
  await expect(page.locator('[data-am-navigation] [class^="am-nav__cta-label"]')).toHaveCount(0);
  const availabilityStyle = await availabilityAction.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      backgroundColor: style.backgroundColor,
      borderRadius: Number.parseFloat(style.borderRadius),
      boxShadow: style.boxShadow,
      color: style.color
    };
  });
  expect(availabilityStyle.backgroundColor).toBe('rgb(255, 255, 255)');
  expect(availabilityStyle.borderRadius).toBeGreaterThanOrEqual(22);
  expect(availabilityStyle.boxShadow).not.toBe('none');
  expect(availabilityStyle.color).toBe('rgb(48, 49, 46)');

  const triggers = page.locator('[data-am-navigation] .am-nav__group-trigger');
  await expect(triggers).toHaveCount(3);

  for (let index = 0; index < 3; index += 1) {
    await expect(triggers.nth(index)).toHaveAttribute('aria-expanded', 'false');
  }

  await expect(page.locator('[data-am-navigation] .am-nav__center > ul > li > a')).toHaveCount(0);
  const bookingLinks = page.locator('[data-am-navigation]').getByRole('navigation', { name: 'Booking links', exact: true });
  const benefits = bookingLinks.getByRole('link', { name: 'Direct Booking Benefits' });
  const lastMinute = bookingLinks.getByRole('link', { name: 'Last minute' });
  await expect(benefits).toHaveAttribute('href', resolveLink('direct_booking_benefits', 'en'));
  await expect(lastMinute).toHaveAttribute('href', resolveLink('last_minute_stays', 'en'));
  expect((await benefits.locator('span').boundingBox())?.width).toBeGreaterThan(1);

  await page.evaluate(() => window.scrollTo(0, 96));
  await expect(page.locator('[data-am-navigation]')).toHaveAttribute('data-am-overlay-scrolled', 'true');
  const lastMinuteColor = await lastMinute.evaluate((element) => getComputedStyle(element).color);
  await expect(availabilityAction).toHaveCSS('background-color', lastMinuteColor);
  await expect(availabilityAction).toHaveCSS('color', 'rgb(255, 255, 255)');

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(availabilityAction).toHaveCSS('background-color', availabilityStyle.backgroundColor);

  await triggers.nth(2).click();
  const aboutLinks = page.locator('#am-nav-dropdown-aboutAmara a');
  await expect(triggers.nth(2)).toHaveText('About us');
  await expect(aboutLinks.nth(0).locator('.am-nav__dropdown-item-title')).toHaveText('Our story');
  await expect(aboutLinks.nth(0)).toHaveAttribute('href', resolveLink('about', 'en'));
  await expect(aboutLinks.nth(1).locator('.am-nav__dropdown-item-title')).toHaveText('AMARA Magazine');
  await expect(aboutLinks.nth(1)).toHaveAttribute('href', resolveLink('amara_magazine', 'en'));
  await expect(aboutLinks.nth(2).locator('.am-nav__dropdown-item-title')).toHaveText('AMARA Guest Guide');
  await expect(aboutLinks.locator('.am-nav__item-title-icon[aria-hidden="true"]')).toHaveCount(7);
  await expect(aboutLinks.locator('.lucide-gift')).toHaveCount(1);
});

test('opening a desktop group closes the previous one and Escape restores focus', async ({
  page
}) => {
  await openPage(page, resolveLink('home', 'en'));

  const triggers = page.locator('[data-am-navigation] .am-nav__group-trigger');
  const dropdowns = page.locator('[data-am-navigation] .am-nav__dropdown');
  const first = triggers.nth(0);
  const second = triggers.nth(1);
  const firstDropdown = dropdowns.nth(0);
  const secondDropdown = dropdowns.nth(1);

  // A closed group is not just visually hidden: its panel is removed from the
  // a11y tree and from tab order.
  await expect(dropdowns).toHaveCount(3);
  for (let index = 0; index < 3; index += 1) {
    await expect(dropdowns.nth(index)).toHaveJSProperty('inert', true);
  }

  await first.click();
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await expect(second).toHaveAttribute('aria-expanded', 'false');
  await expect(firstDropdown).toHaveJSProperty('inert', false);
  await expect(secondDropdown).toHaveJSProperty('inert', true);

  await second.click();
  await expect(second).toHaveAttribute('aria-expanded', 'true');
  await expect(first).toHaveAttribute('aria-expanded', 'false');
  await expect(firstDropdown).toHaveJSProperty('inert', true);
  await expect(secondDropdown).toHaveJSProperty('inert', false);

  await page.keyboard.press('Escape');
  await expect(second).toHaveAttribute('aria-expanded', 'false');
  await expect(secondDropdown).toHaveJSProperty('inert', true);
  await expect(second).toBeFocused();
});

test('the language menu opens, closes on Escape and returns focus to its trigger', async ({
  page
}) => {
  await openPage(page, resolveLink('home', 'en'));

  const languageRoot = page.locator('[data-am-language]');
  const languageTrigger = page.locator('[data-am-language-trigger]');

  await expect(languageTrigger).toHaveAttribute('aria-expanded', 'false');

  await languageTrigger.click();
  await expect(languageTrigger).toHaveAttribute('aria-expanded', 'true');
  await expect(languageRoot).toHaveAttribute('data-open', 'true');

  await page.keyboard.press('Escape');
  await expect(languageTrigger).toHaveAttribute('aria-expanded', 'false');
  await expect(languageRoot).toHaveAttribute('data-open', 'false');
  await expect(languageTrigger).toBeFocused();
});

test('the five language options keep their registry-resolved URLs', async ({ page }) => {
  await openPage(page, resolveLink('home', 'en'));

  const options = page.locator('[data-am-language-panel] a');
  await expect(options).toHaveCount(LANGUAGES.length);

  for (const [index, language] of LANGUAGES.entries()) {
    const expected = resolveOptionalLink('home', language, { suppressMissing: true });
    expect(expected, `home:${language}`).toBeTruthy();
    await expect(options.nth(index)).toHaveAttribute('href', expected as string);
  }
});

test('the mobile menu locks scrolling, inerts the background and restores it on Escape', async ({
  page
}) => {
  await page.setViewportSize(MOBILE_VIEWPORT);
  await openPage(page, resolveLink('home', 'en'));

  const trigger = page.locator('[data-am-menu-trigger]');
  const menu = page.locator('[data-am-mobile-menu]');
  const root = page.locator('html');
  const headerBookingLinks = '[data-am-navigation] .am-nav__booking-links';
  const bookingLinks = menu.locator('.am-nav-mobile__booking-links');

  await expect(trigger).toBeVisible();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toHaveAttribute('hidden', '');
  await expect(page.locator(headerBookingLinks)).toBeHidden();
  await expect(bookingLinks).toBeHidden();

  await trigger.click();

  await expect(menu).not.toHaveAttribute('hidden', '');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(root).toHaveClass(/am-nav-lock/);

  await expect(bookingLinks).toBeVisible();
  const benefits = bookingLinks.getByRole('link', { name: 'Direct Booking Benefits' });
  const lastMinute = bookingLinks.getByRole('link', { name: 'Last minute' });
  await expect(benefits).toBeVisible();
  await expect(benefits).toHaveAttribute('href', resolveLink('direct_booking_benefits', 'en'));
  await expect(lastMinute).toBeVisible();
  await expect(lastMinute).toHaveAttribute('href', resolveLink('last_minute_stays', 'en'));
  await expect(benefits.locator('.lucide-gift[aria-hidden="true"]')).toBeVisible();
  await expect(lastMinute.locator('.lucide-clock[aria-hidden="true"]')).toBeVisible();
  await expect(menu.locator(`a[href="${resolveLink('direct_booking_benefits', 'en')}"]`)).toHaveCount(1);
  await expect(menu.locator(`a[href="${resolveLink('last_minute_stays', 'en')}"]`)).toHaveCount(1);
  const menuItemTitle = menu.locator('.am-nav-mobile__links .am-nav-mobile__item-title').first();
  const menuTextStyle = await menuItemTitle.evaluate((element) => {
    const { fontFamily, fontSize } = getComputedStyle(element);
    return { fontFamily, fontSize };
  });
  for (const label of await bookingLinks.locator('a > span').all()) {
    await expect(label).toHaveCSS('font-family', menuTextStyle.fontFamily);
    await expect(label).toHaveCSS('font-size', menuTextStyle.fontSize);
  }

  await page.evaluate(() => document.fonts.ready);
  const linkTops = () => bookingLinks.getByRole('link').evaluateAll(
    (links) => links.map((link) => link.getBoundingClientRect().top)
  );

  await page.setViewportSize({ ...MOBILE_VIEWPORT, width: 650 });
  const [wideFirstTop, wideLastTop] = await linkTops();
  expect(wideLastTop).toBe(wideFirstTop);

  await page.setViewportSize({ ...MOBILE_VIEWPORT, width: 320 });
  const [narrowFirstTop, narrowLastTop] = await linkTops();
  expect(narrowLastTop).toBeGreaterThan(narrowFirstTop);
  await page.setViewportSize(MOBILE_VIEWPORT);

  const focusedInsideMenu = await menu.evaluate(
    (element) => document.activeElement !== null && element.contains(document.activeElement)
  );
  expect(focusedInsideMenu).toBe(true);

  // Header utilities and the page body behind the panel are removed from the a11y tree.
  expect(await isInert(page, '.am-nav__brand')).toBe(true);
  expect(await isInert(page, '.am-nav__center')).toBe(true);
  expect(await isInert(page, headerBookingLinks)).toBe(true);
  expect(await isInert(page, '.am-nav-mobile__booking-links')).toBe(false);
  expect(await isInert(page, '.am-nav__slot--experience-access')).toBe(true);
  expect(await isInert(page, '.am-nav__slot--language')).toBe(true);
  expect(await isInert(page, '.am-nav__slot--cta')).toBe(true);
  expect(await isInert(page, '[data-am-page="home"]')).toBe(true);

  const inertWhileOpen = await backgroundSiblingInertStates(page);
  expect(inertWhileOpen).not.toBeNull();
  expect(inertWhileOpen?.length).toBeGreaterThan(0);
  expect(inertWhileOpen?.every(Boolean)).toBe(true);

  await page.keyboard.press('Escape');

  await expect(menu).toHaveAttribute('hidden', '');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(root).not.toHaveClass(/am-nav-lock/);
  await expect(trigger).toBeFocused();
  await expect(bookingLinks).toBeHidden();

  expect(await isInert(page, '.am-nav__brand')).toBe(false);
  expect(await isInert(page, '.am-nav__center')).toBe(false);
  expect(await isInert(page, headerBookingLinks)).toBe(false);
  expect(await isInert(page, '.am-nav__slot--experience-access')).toBe(false);
  expect(await isInert(page, '.am-nav__slot--language')).toBe(false);
  expect(await isInert(page, '.am-nav__slot--cta')).toBe(false);
  expect(await isInert(page, '[data-am-page="home"]')).toBe(false);

  const inertAfterClose = await backgroundSiblingInertStates(page);
  expect(inertAfterClose?.some(Boolean)).toBe(false);
});

test('the narrow mobile header keeps access, language, availability and menu visible', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openPage(page, resolveLink('home', 'de'));

  await expect(page.locator('[data-am-experience-access]')).toBeVisible();
  await expect(page.locator('[data-am-language-trigger]')).toBeVisible();
  const availabilityAction = page.locator('[data-am-availability-action]');
  await expect(availabilityAction).toBeVisible();
  await expect(availabilityAction).toHaveAccessibleName('Verfügbarkeit prüfen');
  await expect(availabilityAction.locator('.am-nav__cta-icon')).toBeVisible();
  await expect(availabilityAction.locator('[class^="am-nav__cta-label"]')).toHaveCount(0);
  await expect(page.locator('[data-am-menu-trigger]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('moving to a desktop width closes an open mobile menu cleanly', async ({ page }) => {
  await page.setViewportSize(MOBILE_VIEWPORT);
  await openPage(page, resolveLink('home', 'en'));

  const trigger = page.locator('[data-am-menu-trigger]');
  const menu = page.locator('[data-am-mobile-menu]');
  const root = page.locator('html');

  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');

  await page.setViewportSize(DESKTOP_VIEWPORT);

  await expect(menu).toHaveAttribute('hidden', '');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(root).not.toHaveClass(/am-nav-lock/);
  expect(await isInert(page, '.am-nav__center')).toBe(false);
});

test('the booking CTA is present by default and suppressed on the property sale page', async ({
  page
}) => {
  await openPage(page, resolveLink('home', 'en'));
  await expect(page.locator('[data-am-navigation] .am-nav__slot--cta')).toHaveCount(1);
  await expect(page.locator('[data-am-navigation] .am-nav-mobile__cta')).toHaveCount(1);

  await openPage(page, '/en/frigiliana/property-for-sale');
  await expect(page.locator('header[data-am-navigation]')).toHaveCount(1);
  await expect(page.locator('[data-am-navigation] .am-nav__slot--cta')).toHaveCount(0);
  await expect(page.locator('[data-am-navigation] .am-nav-mobile__cta')).toHaveCount(0);
});

test('the slotted navigation on a location authority page keeps its full contract', async ({
  page
}) => {
  await openPage(page, '/en/frigiliana/arrival-directions');

  await expect(page.locator('header[data-am-navigation]')).toHaveCount(1);
  await expect(page.getByRole('banner')).toHaveCount(1);

  const triggers = page.locator('[data-am-navigation] .am-nav__group-trigger');
  await expect(triggers).toHaveCount(3);
  await expect(page.locator('[data-am-navigation] .am-nav__slot--cta')).toHaveCount(1);

  await triggers.first().click();
  await expect(triggers.first()).toHaveAttribute('aria-expanded', 'true');

  await page.keyboard.press('Escape');
  await expect(triggers.first()).toHaveAttribute('aria-expanded', 'false');
  await expect(triggers.first()).toBeFocused();
});

test('the destination disclosures use one responsive DOM tree', async ({ page }) => {
  await page.setViewportSize(MOBILE_VIEWPORT);
  await openPage(page, '/de/frigiliana');

  const root = page.locator('[data-am-destination-context-disclosures]');
  const disclosures = root.locator('[data-am-context-disclosure]');
  const locationDisclosure = root.locator('[data-am-context-branch="location"]');
  const panel = locationDisclosure.locator('.am-destination-disclosure__panel');
  const groupGrid = panel.locator('[data-am-context-panel-groups]');

  await expect(root).toHaveCount(1);
  await expect(root).toBeVisible();
  await expect(disclosures).toHaveCount(2);
  await expect(root.locator('[data-am-context-sibling]')).toHaveCount(15);

  await locationDisclosure.locator('summary').click();
  await expect(locationDisclosure).toHaveAttribute('open', '');
  await expect(panel).toBeVisible();
  // The town label is the link to its hub; the chevron beside it is the panel toggle.
  await expect(root.locator('[data-am-context-branch-group="location"] > a')).toHaveText('Frigiliana');
  await expect(locationDisclosure.locator('summary')).toHaveAccessibleName('Frigiliana: Themen anzeigen');
  await expect(panel.locator('[data-am-context-panel-title]')).toHaveText('Überblick');
  await expect(panel.locator('[data-am-context-panel-description]')).toHaveText(
    'Was ihr für euren Aufenthalt wissen solltet.'
  );
  await expect(panel.locator('section')).toHaveCount(4);
  await expect(panel.locator('[data-am-context-sibling]')).toHaveCount(7);
  expect(
    await groupGrid.evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns.split(' ').length
    )
  ).toBe(1);

  await page.setViewportSize(DESKTOP_VIEWPORT);
  expect(
    await groupGrid.evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns.split(' ').length
    )
  ).toBe(4);
  expect(await panel.evaluate((element) => getComputedStyle(element).position)).toBe('absolute');
  const [titleBox, descriptionBox] = await Promise.all([
    panel.locator('[data-am-context-panel-title]').boundingBox(),
    panel.locator('[data-am-context-panel-description]').boundingBox()
  ]);
  expect(descriptionBox?.x).toBeGreaterThan(titleBox?.x ?? 0);
  const titleCenterY = (titleBox?.y ?? 0) + (titleBox?.height ?? 0) / 2;
  const descriptionCenterY = (descriptionBox?.y ?? 0) + (descriptionBox?.height ?? 0) / 2;
  expect(Math.abs(descriptionCenterY - titleCenterY)).toBeLessThan(2);
});

test('the destination branch disclosures stay distinct from the global menu', async ({ page }) => {
  await page.setViewportSize(MOBILE_VIEWPORT);
  await openPage(page, '/de/frigiliana');

  const globalTrigger = page.locator('[data-am-menu-trigger]');
  const disclosures = page.locator('[data-am-context-disclosure]');
  const locationDisclosure = page.locator('[data-am-context-branch="location"]');
  const experienceDisclosure = page.locator('[data-am-context-branch="experience"]');

  await expect(globalTrigger).toBeVisible();
  await expect(disclosures).toHaveCount(2);
  await expect(disclosures.locator('summary')).toHaveCount(2);

  await locationDisclosure.locator('summary').click();
  await expect(locationDisclosure).toHaveAttribute('open', '');
  // On mobile the open panel is a fixed overlay that deliberately covers the
  // other trigger, so switching branches means closing the current disclosure
  // before opening the next one — not tapping a trigger hidden behind the panel.
  await locationDisclosure.locator('summary').click();
  await expect(locationDisclosure).not.toHaveAttribute('open', '');
  await experienceDisclosure.locator('summary').click();
  await expect(experienceDisclosure).toHaveAttribute('open', '');
  await expect(experienceDisclosure.locator('[data-am-context-panel-title]')).toHaveText(
    'Frigiliana & Region'
  );
  await expect(experienceDisclosure.locator('[data-am-context-panel-description]')).toHaveText(
    'Was ihr in Frigiliana und der Region erleben könnt.'
  );

  await page.keyboard.press('Escape');
  await expect(experienceDisclosure).not.toHaveAttribute('open', '');
  await expect(experienceDisclosure.locator('summary')).toBeFocused();

  const bookingLinks = page.locator('[data-am-mobile-menu] .am-nav-mobile__booking-links');
  await expect(bookingLinks).toBeHidden();
  await globalTrigger.click();
  await expect(bookingLinks).toBeVisible();
  await expect(bookingLinks.getByRole('link', { name: 'Direktbuchungsvorteile' })).toHaveAttribute(
    'href',
    resolveLink('direct_booking_benefits', 'de')
  );
  await expect(bookingLinks.getByRole('link', { name: 'Last Minute' })).toHaveAttribute(
    'href',
    resolveLink('last_minute_stays', 'de')
  );
  await page.keyboard.press('Escape');
  await expect(bookingLinks).toBeHidden();

  await page.setViewportSize({ width: 1180, height: 900 });
  await expect(globalTrigger).toBeHidden();
  await expect(disclosures).toHaveCount(2);

  await page.setViewportSize(DESKTOP_VIEWPORT);
  await expect(globalTrigger).toBeHidden();
  await expect(page.locator('[data-am-destination-context-disclosures]')).toBeVisible();

  await page.evaluate(() => window.scrollTo(0, 200));
  await expect(page.locator('[data-am-navigation]')).toHaveAttribute(
    'data-am-scroll-hidden',
    'true'
  );
  await expectContextNavigationPinned(page);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('[data-am-navigation]')).toHaveAttribute(
    'data-am-scroll-hidden',
    'false'
  );
});

test('the contextual scroll contract covers location and experience hubs and spokes', async ({
  page
}) => {
  await page.setViewportSize(DESKTOP_VIEWPORT);

  const representativeRoutes = [
    '/de/frigiliana',
    '/de/frigiliana/wetter',
    '/de/frigiliana/erlebnisse',
    '/de/frigiliana/erlebnisse/straende',
    '/de/nerja/erlebnisse/hoehlen',
    '/de/tarifa/erlebnisse/straende'
  ];

  for (const route of representativeRoutes) {
    await openPage(page, route);

    const header = page.locator('[data-am-navigation]');
    await expect(header.locator('[data-am-context-navigation]')).toHaveCount(1);

    await page.evaluate(() => window.scrollTo(0, 200));
    await expect(header).toHaveAttribute('data-am-scroll-hidden', 'true');
    await expectContextNavigationPinned(page);
  }
});

test('the AMARA home link uses an outline heart and mobile context links keep their captions', async ({ page }) => {
  await page.setViewportSize(MOBILE_VIEWPORT);
  await openPage(page, resolveLink('about', 'de'));

  const breadcrumb = page.locator('[data-am-context-breadcrumb-row]');
  const home = breadcrumb.getByRole('link', { name: 'AMARA' });
  await expect(home).toHaveAttribute('href', resolveLink('home', 'de'));
  await expect(home.locator('svg.lucide-heart[aria-hidden="true"]')).toHaveAttribute('fill', 'none');
  await expect(breadcrumb).toHaveText('AMARA / Unsere Geschichte');

  const rail = page.locator('[data-am-context-scroll-rail]');
  await expect(rail.locator('a')).toHaveText(['Bewertungen', 'Vorteile', 'Komfort', 'FAQ'], { useInnerText: true });
  await expect(rail.locator('a svg[aria-hidden="true"]')).toHaveCount(4);
  expect(await rail.evaluate((row) => row.scrollWidth <= row.clientWidth)).toBe(true);
  await expect(rail.locator('a').first()).toHaveCSS('flex-direction', 'column');
});

test('the availability context stays concise and separates its mobile link rail', async ({ page }) => {
  await page.setViewportSize(MOBILE_VIEWPORT);
  await openPage(page, '/de/unterkuenfte/verfuegbarkeit-buchung');

  const breadcrumb = page.locator('[data-am-context-breadcrumb-row]');
  const currentBreadcrumb = page.locator('[data-am-context-breadcrumb-current]');
  const linkRail = page.locator('[data-am-context-scroll-rail]');
  const contextLinks = linkRail.locator('a');
  await expect(breadcrumb).toBeVisible();
  await expect(currentBreadcrumb).toHaveText('Verfügbarkeit und Buchung');
  await expect(breadcrumb).not.toContainText('AMARA entdecken');
  await expect(contextLinks).toHaveCount(4);
  await expect(contextLinks).toHaveText(['Unterkünfte', 'Ausstattung', 'Bewertungen', 'FAQ']);
  await expect(linkRail).not.toContainText('Verfügbarkeit');

  const [breadcrumbBox, linkRailBox, contextShellBox, contextSpacerBox] = await Promise.all([
    breadcrumb.boundingBox(),
    linkRail.boundingBox(),
    page.locator('[data-am-context-navigation-simple]').boundingBox(),
    page.locator('.am-nav-context-spacer').boundingBox()
  ]);

  expect(breadcrumbBox).not.toBeNull();
  expect(linkRailBox).not.toBeNull();
  expect(contextShellBox).not.toBeNull();
  expect(contextSpacerBox).not.toBeNull();
  expect(linkRailBox!.y).toBeGreaterThan(breadcrumbBox!.y + breadcrumbBox!.height);
  expect(Math.abs(contextShellBox!.height - contextSpacerBox!.height)).toBeLessThanOrEqual(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    MOBILE_VIEWPORT.width
  );

  await page.setViewportSize(DESKTOP_VIEWPORT);
  const [desktopLayoutBox, desktopToolbarBox] = await Promise.all([
    page.locator('[data-am-context-layout-simple]').boundingBox(),
    page.locator('[data-am-context-toolbar-simple]').boundingBox()
  ]);
  expect(desktopLayoutBox).not.toBeNull();
  expect(desktopToolbarBox).not.toBeNull();
  const desktopRightEdge = desktopLayoutBox!.x + desktopLayoutBox!.width;
  const desktopToolbarRightEdge = desktopToolbarBox!.x + desktopToolbarBox!.width;
  expect(Math.abs(desktopRightEdge - desktopToolbarRightEdge)).toBeLessThanOrEqual(1);

  await page.setViewportSize({ width: 1100, height: 900 });
  const [tabletContextShellBox, tabletContextSpacerBox] = await Promise.all([
    page.locator('[data-am-context-navigation-simple]').boundingBox(),
    page.locator('.am-nav-context-spacer').boundingBox()
  ]);
  expect(tabletContextShellBox).not.toBeNull();
  expect(tabletContextSpacerBox).not.toBeNull();
  expect(Math.abs(tabletContextShellBox!.height - tabletContextSpacerBox!.height)).toBeLessThanOrEqual(1);
});

test('the desktop destination disclosures remain available without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: DESKTOP_VIEWPORT
  });
  const page = await context.newPage();

  try {
    await openPage(page, '/de/frigiliana');

    const root = page.locator('[data-am-destination-context-disclosures]');
    const locationDisclosure = root.locator('[data-am-context-branch="location"]');
    const experienceDisclosure = root.locator('[data-am-context-branch="experience"]');

    await expect(root).toBeVisible();
    await expect(root.locator('[data-am-context-disclosure]')).toHaveCount(2);

    await locationDisclosure.locator('summary').click();
    await expect(locationDisclosure).toHaveAttribute('open', '');
    await expect(locationDisclosure.locator('section')).toHaveCount(4);
    await expect(locationDisclosure.locator('[data-am-context-sibling]')).toHaveCount(7);

    await experienceDisclosure.locator('summary').click();
    await expect(experienceDisclosure).toHaveAttribute('open', '');
    await expect(experienceDisclosure.locator('section')).toHaveCount(4);
    await expect(experienceDisclosure.locator('[data-am-context-sibling]')).toHaveCount(8);
  } finally {
    await context.close();
  }
});

test('the destination branch labels link to the town and experience hubs', async ({ page }) => {
  await page.setViewportSize(DESKTOP_VIEWPORT);
  await openPage(page, '/de/frigiliana/erlebnisse');

  const root = page.locator('[data-am-destination-context-disclosures]');
  const locationLink = root.locator('[data-am-context-branch-group="location"] > a');
  const experienceLink = root.locator('[data-am-context-branch-group="experience"] > a');
  const locationDisclosure = root.locator('[data-am-context-branch="location"]');

  await expect(locationLink.locator('.lucide-map-pin')).toBeVisible();
  await expect(experienceLink.locator('.lucide-compass')).toBeVisible();
  await expect(locationLink).toHaveText('Frigiliana');
  await expect(locationLink).toHaveAttribute('href', resolveLink('location_frigiliana', 'de'));
  await expect(experienceLink).toHaveText('Erlebnisse');
  await expect(experienceLink).toHaveAttribute('href', resolveLink('frigiliana_experience_hub', 'de'));

  // On a pointer device, hovering a branch opens its panel; a click on the chevron
  // then keeps it open rather than toggling it shut under the pointer.
  await locationLink.hover();
  await expect(locationDisclosure).toHaveAttribute('open', '');
  await locationDisclosure.locator('summary').click();
  await expect(locationDisclosure).toHaveAttribute('open', '');
  await locationDisclosure.locator('summary').click();
  await expect(locationDisclosure).not.toHaveAttribute('open', '');
});

for (const language of LANGUAGES) {
  test(`the booking labels stay localized in ${language}`, async ({ page }) => {
    await openPage(page, resolveLink('home', language));

    await expect(page.locator('[data-am-navigation] [data-am-availability-action]')).toHaveAccessibleName(
      trustLabels.book[language]
    );
    await expect(page.locator('[data-am-navigation] .am-nav-mobile__cta')).toHaveText(
      trustLabels.book[language]
    );
  });
}
