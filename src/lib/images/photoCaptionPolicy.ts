import { ELEMENT_NODE, TEXT_NODE, parse, walkSync, type ElementNode, type Node } from 'ultrahtml';

function text(node: Node): string {
  if (node.type === TEXT_NODE) return node.value;
  return node.type === ELEMENT_NODE ? node.children.map(text).join('') : '';
}

/**
 * Check the final markup so a caption lost between content and template also
 * breaks the build. Navigation, decorative layers and buttons that open the
 * same photograph in a viewer are separate from standalone editorial images.
 */
export function photoCaptionErrors(html: string): string[] {
  const errors: string[] = [];
  if (!html.includes('<img')) return errors;

  const owners = new Set<ElementNode>();
  walkSync(parse(html), (image) => {
    if (image.type !== ELEMENT_NODE || image.name !== 'img') return;
    const { src, alt, 'data-am-caption-context': context } = image.attributes;
    if (context || alt === '' || !src) return;

    let figure: ElementNode | undefined;
    for (let node = image.parent; node?.type === ELEMENT_NODE; node = node.parent) {
      if (node.name === 'nav' || node.name === 'dialog' || 'data-am-rental-photo-open' in node.attributes) return;
      if (node.name === 'figure') figure ??= node;
    }
    const captions = figure?.children.filter(
      (child): child is ElementNode => child.type === ELEMENT_NODE && child.name === 'figcaption'
    ) ?? [];
    const caption = captions[0];
    if (!figure || captions.length !== 1 || !caption || !text(caption).replaceAll('&nbsp;', ' ').trim()) {
      errors.push(`${src} needs one non-empty figcaption in its own figure.`);
      return;
    }
    if (owners.has(figure)) errors.push(`${src} shares a caption with another photograph.`);
    owners.add(figure);

    const attributes = caption.attributes;
    const classes = new Set(attributes.class?.split(/\s+/));
    if (
      !('data-am-photo-caption' in attributes) ||
      !['am-text-caption', 'mt-3', 'text-on-surface-variant'].every((name) => classes.has(name)) ||
      'hidden' in attributes || attributes['aria-hidden'] === 'true' ||
      [...classes].some((name) => /(?:^|:)(?:hidden|invisible|sr-only|opacity-0|tracking-normal)$/.test(name))
    ) {
      errors.push(`${src} must use a visible PhotoCaption at every breakpoint.`);
    }
  });
  return errors;
}
