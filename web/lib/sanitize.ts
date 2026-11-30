import "server-only";
import sanitizeHtml from "sanitize-html";

/**
 * Translated article HTML comes from a model and an editor, not from WordPress
 * itself, so it is rendered only after this allowlist pass: no scripts, iframes,
 * forms, inline styles or event handlers; links and images must be http(s) or
 * site-relative.
 */
export function sanitizeTranslatedHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ["p", "h2", "h3", "h4", "ul", "ol", "li", "strong", "b", "em", "i", "u", "br", "hr", "blockquote", "a", "img", "figure", "figcaption", "table", "thead", "tbody", "tr", "th", "td", "sup", "sub", "span", "div"],
    allowedAttributes: { a: ["href", "title", "target", "rel"], img: ["src", "alt", "title", "width", "height"], th: ["colspan", "rowspan"], td: ["colspan", "rowspan"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: { a: (tag, attribs) => ({ tagName: tag, attribs: { ...attribs, ...(attribs.target === "_blank" ? { rel: "noopener noreferrer" } : {}) } }) },
  });
}

const escapeHtml = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** HTML bodies are sanitized; a plain-text body (pasted by hand) becomes paragraphs. */
export function renderTranslatedBody(body: string): string {
  if (/<\/?[a-z][^>]*>/i.test(body)) return sanitizeTranslatedHtml(body);
  return body.split(/\n{2,}/).map(part => part.trim()).filter(Boolean).map(part => `<p>${escapeHtml(part).replace(/\n/g, "<br>")}</p>`).join("");
}
