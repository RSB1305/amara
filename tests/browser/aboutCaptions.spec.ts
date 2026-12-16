import { expect, test } from '@playwright/test';
import { dev } from 'astro';
import { fileURLToPath } from 'node:url';
import { aboutUsContent } from '../../src/content/aboutUsContent';
import { resolveLink } from '../../src/lib/linkResolver';
import { SUPPORTED_LANGUAGES } from '../../src/lib/routeOwnership';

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

for (const lang of SUPPORTED_LANGUAGES) {
  test(`every About image has its own visible caption on mobile and desktop (${lang})`, async ({ page }) => {
    await page.goto(resolveLink('about', lang), { waitUntil: 'domcontentloaded' });
    const main = page.locator('main[data-am-page="about"]');
    const figures = main.locator('figure:has(img)');
    const imageCount = await main.locator('img').count();
    expect(imageCount).toBeGreaterThanOrEqual(4);
    await expect(figures).toHaveCount(imageCount);
    const portrait = figures.filter({ has: page.getByAltText(aboutUsContent.host.imageAlt[lang], { exact: true }) });
    await expect(portrait.locator('figcaption')).toHaveText(aboutUsContent.host.imageCaption[lang]);

    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const figure of await figures.all()) {
        await expect(figure.locator('img')).toHaveAttribute('alt', /\S/);
        const caption = figure.locator(':scope > figcaption');
        await expect(caption).toBeVisible();
        await expect(caption).toHaveText(/\S/);
      }

      const styles = await figures.evaluateAll((nodes) => nodes.map((figure) => {
        const image = figure.querySelector('img')!;
        const caption = figure.querySelector('figcaption')!;
        const { font, letterSpacing, color } = getComputedStyle(caption);
        const gap = Math.round(caption.getBoundingClientRect().top - image.getBoundingClientRect().bottom);
        return { font, letterSpacing, color, gap };
      }));
      expect(styles[0].gap).toBeGreaterThan(0);
      for (const style of styles.slice(1)) expect(style).toEqual(styles[0]);
    }
  });
}
