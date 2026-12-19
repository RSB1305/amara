import { defineMiddleware } from 'astro:middleware';
import { ELEMENT_NODE, TEXT_NODE, parse, walkSync, type ElementNode } from 'ultrahtml';
import { brandClass, brandName } from './lib/brandText';

const excluded = new Set(['head', 'script', 'style', 'svg', 'math', 'code', 'pre', 'template', 'textarea', 'select', 'noscript']);

function isPageText(parent: ElementNode) {
  for (let el = parent; ; ) {
    if (el.name === 'body') return true;
    const classes = el.attributes.class?.split(/\s+/);
    if (excluded.has(el.name) || classes?.includes(brandClass) || classes?.includes('sr-only')) return false;
    if (el.parent.type !== ELEMENT_NODE) return false;
    el = el.parent;
  }
}

// Decorate text while prerendering. Splice only the original text ranges so
// attributes, embedded data, whitespace and Astro's own markup stay verbatim.
function styleBrandNames(html: string) {
  let output = '';
  let cursor = 0;
  walkSync(parse(html), (node, parent, index) => {
    if (node.type !== TEXT_NODE || !node.value.includes('AMARA') || parent?.type !== ELEMENT_NODE) return;
    if (!isPageText(parent)) return;

    // ultrahtml locates tags, not their intervening text.
    const previous = index ? parent.children[index - 1] : undefined;
    const start = previous ? previous.loc?.[1]?.end : parent.loc[0].end;
    if (start == null || start < cursor || !html.startsWith(node.value, start)) return;
    let text = node.value.replace(brandName, `<span class="${brandClass}">$&</span>`);
    if (text === node.value) return;

    // A phrase next to an icon must remain one flex/grid item.
    if (['a', 'button', 'summary', 'li', 'div', 'span'].includes(parent.name) && node.value.trim() !== 'AMARA') {
      text = `<span>${text}</span>`;
    }
    output += html.slice(cursor, start) + text;
    cursor = start + node.value.length;
  });
  return output + html.slice(cursor);
}

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!context.isPrerendered || !response.headers.get('content-type')?.startsWith('text/html')) return response;
  const html = await response.text();
  return new Response(styleBrandNames(html), response);
});
