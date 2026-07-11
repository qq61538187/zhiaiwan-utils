import coerceToString from '../_internal/coerceToString';
import { unescapeHtml } from '../_internal/htmlEscape';

/**
 * 将 HTML 实体还原为对应字符。
 *
 * @param value - 待反转义的值
 * @returns 反转义后的字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.unescape('fred, barney, &amp; pebbles');
 * // => 'fred, barney, & pebbles'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default function unescape(value: unknown): string {
  return unescapeHtml(coerceToString(value));
}
