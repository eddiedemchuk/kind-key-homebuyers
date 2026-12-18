export type InlinePart =
  | { type: 'text'; text: string }
  | { type: 'link'; label: string; href: string; external: boolean };

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function isAllowedHref(href: string): boolean {
  if (href.startsWith('/') && !href.startsWith('//')) {
    return true;
  }
  try {
    const url = new URL(href);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

export function parseInline(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  let last = 0;

  for (const match of text.matchAll(LINK)) {
    const index = match.index ?? 0;
    if (index > last) {
      parts.push({ type: 'text', text: text.slice(last, index) });
    }
    const label = match[1] ?? '';
    const href = match[2] ?? '';
    if (isAllowedHref(href)) {
      parts.push({
        type: 'link',
        label,
        href,
        external: href.startsWith('http://') || href.startsWith('https://'),
      });
    } else {
      parts.push({ type: 'text', text: match[0] });
    }
    last = index + match[0].length;
  }

  if (last < text.length) {
    parts.push({ type: 'text', text: text.slice(last) });
  }
  if (parts.length === 0) {
    parts.push({ type: 'text', text });
  }
  return parts;
}

/** Visible words, with link labels kept and markdown syntax removed. */
export function visibleInlineText(text: string): string {
  return text.replace(LINK, (raw, label: string, href: string) =>
    isAllowedHref(href) ? label : raw
  );
}
