import sanitizeHtml from 'sanitize-html';

/**
 * Rich-text descriptions arrive as HTML from the editor. Only plain formatting survives: no scripts, styles,
 * images, forms, event handlers or unusual URL schemes. Links are limited to http(s) and mailto and always open
 * safely, so a description can neither run code in a buyer's browser nor hide a phishing form.
 */
const OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ['p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'ul', 'ol', 'li', 'h2', 'h3', 'h4', 'blockquote', 'a', 'hr'],
  allowedAttributes: { a: ['href', 'rel', 'target'] },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowProtocolRelative: false,
  disallowedTagsMode: 'discard',
  transformTags: {
    a: (tagName, attribs) => ({
      tagName,
      attribs: { href: attribs.href ?? '', rel: 'noopener noreferrer nofollow ugc', target: '_blank' },
    }),
  },
};

export const sanitizeDescription = (html: string): string => sanitizeHtml(html, OPTIONS).trim();

/** The text of a description without markup, for cards and search. */
export const descriptionText = (html: string): string =>
  sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
