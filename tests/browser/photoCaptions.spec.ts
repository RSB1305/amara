import { expect, test } from '@playwright/test';
import { dev } from 'astro';
import { fileURLToPath } from 'node:url';
import { routeImages } from '../../src/lib/images/routeImages';
import { buildOwnedLocalizedPath, SUPPORTED_LANGUAGES } from '../../src/lib/routeOwnership';

let server: Awaited<ReturnType<typeof dev>> | undefined;

test.beforeAll(async () => {
  server = await dev({
    root: fileURLToPath(new URL('../../', import.meta.url)),
    server: { host: '127.0.0.1', port: 4322 },
    logLevel: 'silent'
  });
});

test.afterAll(async () => {
  await server?.stop();
});

test.use({ contextOptions: { reducedMotion: 'reduce' } });

for (const lang of SUPPORTED_LANGUAGES) {
  test(`Tarifa photos keep the About caption style at both widths (${lang})`, async ({ page }) => {
    await page.goto(buildOwnedLocalizedPath('about', lang), { waitUntil: 'domcontentloaded' });
    const reference = page.locator('main figure figcaption').first();
    const styles = new Map<number, string>();
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.fonts.ready);
      styles.set(width, await reference.evaluate((el) => {
        const { font, letterSpacing, color } = getComputedStyle(el);
        return [font, letterSpacing, color].join('|');
      }));
    }

    for (const key of ['tarifa', 'tarifa.experience']) {
      await page.goto(buildOwnedLocalizedPath(key, lang), { waitUntil: 'domcontentloaded' });
      const figures = page.locator('figure:has(> [data-am-photo-caption])');
      expect(await figures.count()).toBeGreaterThanOrEqual(key === 'tarifa' ? 6 : 3);
      for (const width of [390, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.evaluate(() => document.fonts.ready);
        const metrics = await figures.evaluateAll((nodes) => nodes.map((node) => {
          const image = node.querySelector('img')!;
          const caption = node.querySelector('figcaption')!;
          const { font, letterSpacing, color } = getComputedStyle(caption);
          const box = caption.getBoundingClientRect();
          return {
            visible: caption.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && box.height > 0,
            gap: Math.round(box.top - image.getBoundingClientRect().bottom),
            style: [font, letterSpacing, color].join('|')
          };
        }));
        for (const result of metrics) {
          expect(result, `${key} at ${width}px`).toEqual({ visible: true, gap: 12, style: styles.get(width) });
        }
      }
    }
  });

  test(`market slides and gallery controls update the matching caption (${lang})`, async ({ page }) => {
    const market = 'frigiliana.experience.market';
    await page.goto(buildOwnedLocalizedPath(market, lang));
    const slides = page.locator('[data-am-photo-slide]');
    const captions = [...routeImages(market, 'hero', lang), ...routeImages(market, 'gallery', lang)];
    await expect(slides).toHaveCount(captions.length);
    await expect(page.locator('[data-am-photo-next]')).toBeVisible();
    for (const image of captions) {
      const current = page.locator('[data-am-photo-slide][data-active="true"]');
      await expect(current.locator('img')).toHaveAttribute('alt', image.alt);
      await expect(current.locator('figcaption')).toHaveText(image.caption!);
      await expect(current.locator('figcaption')).toBeVisible();
      await page.locator('[data-am-photo-next]').dispatchEvent('click');
    }

    const rental = 'la-amara-lounis';
    const photos = routeImages(rental, 'gallery', lang);
    await page.goto(buildOwnedLocalizedPath(rental, lang));
    await expect(page.locator('[data-am-rental-gallery-dialog]')).toHaveAttribute('data-am-gallery-ready', 'true');
    await page.locator('[data-am-rental-photo-open][data-am-photo-index="0"]').first().dispatchEvent('click');
    const caption = page.locator('[data-am-gallery-caption]');
    const image = page.locator('[data-am-gallery-image]');
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await expect(caption).toHaveText(photos[0].caption!);
      await page.keyboard.press('ArrowRight');
      await expect(image).toHaveAttribute('alt', photos[1].alt);
      await expect(caption).toHaveText(photos[1].caption!);
      await expect(caption).toBeInViewport({ ratio: 1 });
      await page.locator('[data-am-gallery-previous]').dispatchEvent('click');
    }
    await expect(caption).toHaveText(photos[0].caption!);
  });
}
