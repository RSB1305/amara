// Match the name in all locales, including Swedish possessive AMARAs.
// Leave identifiers, addresses and longer words alone.
export const brandName = /(?<![\p{L}\p{N}_@./])AMARA(?=s?(?![\p{L}\p{N}_@/]|\.[\p{L}\p{N}]))/gu;
export const brandClass = 'am-text-brand';

/** Keep the same typography when a control replaces server-rendered copy. */
export function setBrandText(target: HTMLElement, text: string) {
  const parts = text.split(brandName);
  target.textContent = parts[0];
  for (const part of parts.slice(1)) {
    const name = document.createElement('span');
    name.className = brandClass;
    name.textContent = 'AMARA';
    target.append(name, part);
  }
}
