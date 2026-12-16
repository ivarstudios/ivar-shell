/**
 * Section copy is plain text. This escapes it for set:html and lets one
 * inline tag through: <u>…</u>, for an underlined phrase.
 */
export function inlineHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/&lt;u&gt;([\s\S]*?)&lt;\/u&gt;/g, '<u class="underline underline-offset-4">$1</u>');
}

/**
 * Like inlineHtml, plus markdown-style links: [label](https://…) opens in a new tab,
 * [label](/path/) stays on the site (pass `localize` to prefix the locale and base path)
 * and [label](#anchor) stays on the page.
 */
export function linkedHtml(text: string, localize: (path: string) => string = (p) => p): string {
  return inlineHtml(text).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, href: string) =>
    href.startsWith('/') || href.startsWith('#')
      ? `<a href="${href.startsWith('#') ? href : localize(href)}" class="text-accent underline underline-offset-4 hover:no-underline dark:text-accent-bright">${label}</a>`
      : `<a href="${href}" target="_blank" rel="noopener noreferrer" class="text-accent underline underline-offset-4 hover:no-underline dark:text-accent-bright">${label}</a>`,
  );
}
