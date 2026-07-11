import coerceToString from '../_internal/coerceToString';
import { escapeHtml } from '../_internal/htmlEscape';

/**
 * 将字符串中的 `&`、`<`、`>`、`"`、`'` 转为对应 HTML 实体。
 *
 * @param value - 待转义的值
 * @returns 转义后的字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.escape('fred, barney, & pebbles');
 * // => 'fred, barney, &amp; pebbles'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default function escape(value: unknown): string {
  return escapeHtml(coerceToString(value));
}
