const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const HTML_UNESCAPES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
};

const RE_UNESCAPED_HTML = /[&<>"']/g;
const RE_ESCAPED_HTML = /&(?:amp|lt|gt|quot|#39);/g;

/**
 * 内部辅助：转义 HTML 特殊字符。
 *
 * @internal
 */
export function escapeHtml(string: string): string {
  return string.replace(RE_UNESCAPED_HTML, (char) => HTML_ESCAPES[char]);
}

/**
 * 内部辅助：反转义 HTML 实体。
 *
 * @internal
 */
export function unescapeHtml(string: string): string {
  return string.replace(RE_ESCAPED_HTML, (entity) => HTML_UNESCAPES[entity]);
}
