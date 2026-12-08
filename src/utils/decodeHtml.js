/**
 * Декодує HTML-спецсимволи (наприклад, &quot;, &#039;, &amp;),
 * які повертає Open Trivia DB API.
 * @param {string} text
 * @returns {string}
 */
export function decodeHtml(text) {
  if (typeof text !== 'string') {
    return '';
  }
  const parser = new DOMParser();
  const doc = parser.parseFromString(text, 'text/html');
  return doc.documentElement.textContent || '';
}
