const REMOTE_URL = /https?:\/\/[^"'\s<>]+/i;
const SCRIPT_BLOCK = /(<script\b[^>]*>[\s\S]*?<\/script>)/gi;
const HTML_COMMENT = /<!--[\s\S]*?-->/g;
// A data: URI runs to the quote that opened it, or to the ")" of an unquoted CSS url().
const QUOTED_DATA_URI = /(["'`])\s*data:(?!text\/html)(?:(?!\1)[\s\S])*\1/gi;
const CSS_DATA_URI = /\burl\(\s*data:[^)"']*\)/gi;

/**
 * The first http(s) URL in a demo that a browser could request, or null.
 *
 * URLs in HTML comments (asset credits) and in the payload of data: URIs (the
 * SVG namespace of an inline icon) are never requested. A comment marker inside
 * a script is script text, and a data:text/html page does load what it links to,
 * so both are still checked.
 */
export function findRemoteUrl(html) {
  const markup = html
    .split(SCRIPT_BLOCK)
    .map((part, index) => (index % 2 ? part : part.replace(HTML_COMMENT, "")))
    .join("");
  const match = markup.replace(QUOTED_DATA_URI, '""').replace(CSS_DATA_URI, "url()").match(REMOTE_URL);
  return match ? match[0] : null;
}
