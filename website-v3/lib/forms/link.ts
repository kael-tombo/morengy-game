/**
 * Checks a contributed link as text. Nothing here, or anywhere else on the site, opens it.
 * Shared with the browser, so it must not import the validator.
 */
const hosts = new Set([
  "facebook.com",
  "www.facebook.com",
  "m.facebook.com",
  "web.facebook.com",
  "fb.watch",
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
]);

/** The only parameters that say which post or video is meant. The rest can identify the sender. */
const kept = ["v", "story_fbid", "fbid", "id", "multi_permalinks", "list"];

/** Returns a clean https link to a post, page or video on an accepted site, or null. */
export function cleanLink(input: string): string | null {
  const text = input.trim();
  // Browsers and servers disagree on backslashes and control characters, so refuse them outright.
  if (text.length > 500 || /[\s\\\u0000-\u001f\u007f]/.test(text)) return null;
  const full = /^https?:\/\//i.test(text) ? text : /^[a-z0-9.-]+\//i.test(text) ? `https://${text}` : "";
  if (!URL.canParse(full)) return null;
  const url = new URL(full);
  if (url.username || url.password || url.port || !hosts.has(url.hostname)) return null;
  // Login and forwarding addresses can lead anywhere.
  if (/^\/(login|l\.php|redirect|flx|share\.php|sharer|dialog|plugins)(\W|$)/i.test(url.pathname)) return null;

  const query = new URLSearchParams();
  for (const name of kept) {
    const value = url.searchParams.get(name);
    if (value && /^[\w.-]{1,200}$/.test(value)) query.set(name, value);
  }
  if (url.pathname === "/" && !query.size) return null;
  return `https://${url.hostname}${url.pathname}${query.size ? `?${query}` : ""}`;
}
