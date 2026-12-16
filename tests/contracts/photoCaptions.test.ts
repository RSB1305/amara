import { expect, test } from '@playwright/test';
import { routeImageSets } from '../../src/content/images';
import { photoCaptionErrors } from '../../src/lib/images/photoCaptionPolicy';
import { SUPPORTED_LANGUAGES } from '../../src/lib/routeOwnership';

test('gallery photographs and all authored captions have text in each locale', () => {
  for (const [key, set] of Object.entries(routeImageSets)) {
    for (const image of set.images) {
      if (image.role !== 'gallery' && image.caption === undefined) continue;
      for (const lang of SUPPORTED_LANGUAGES) {
        expect(image.caption?.[lang]?.trim(), `${key} · ${image.src} · ${lang}`).toBeTruthy();
      }
    }
  }
});

const photo = '<img alt="Patio" src="/patio.webp">';
const caption = '<figcaption data-am-photo-caption class="am-text-caption mt-3 text-on-surface-variant">Lounis</figcaption>';

test('standalone photos require a visible caption of their own', () => {
  const valid = `<figure><picture>${photo}</picture>${caption}</figure>`;
  expect(photoCaptionErrors(valid)).toEqual([]);
  for (const invalid of [
    photo,
    valid.replace(caption, ''),
    valid.replace('Lounis', ' '),
    valid.replace('mt-3', 'mt-2'),
    valid.replace('mt-3', 'mt-3 lg:hidden'),
    valid.replace(photo, photo.repeat(2)),
    valid.replace(caption, caption.repeat(2)),
    valid.replace(caption, `<div>${caption}</div>`)
  ]) {
    expect(photoCaptionErrors(invalid), invalid).not.toEqual([]);
  }
});

test('labels on cards and preview buttons are sufficient, inactive slides still need captions', () => {
  expect(photoCaptionErrors(photo.replace('<img', '<img data-am-caption-context="card"'))).toEqual([]);
  expect(photoCaptionErrors(`<button data-am-rental-photo-open>${photo}</button>`)).toEqual([]);
  expect(photoCaptionErrors(`<div aria-hidden="true" data-am-photo-slide>${photo}</div>`)).toHaveLength(1);
});
