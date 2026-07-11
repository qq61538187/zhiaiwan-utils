import coerceToString from '../_internal/coerceToString';
import { trimByChars } from '../_internal/baseTrim';

/**
 * 移除字符串末尾的空白字符，或移除末尾在 chars 中出现的字符。
 *
 * @param value - 待处理的值
 * @param chars - 要移除的字符集合；省略时移除空白字符
 * @returns 裁剪后的字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.trimEnd('  abc  ');
 * // => '  abc'
 *
 * zhiaiwanUtils.trimEnd('-_-abc-_-', '_-');
 * // => '-_-abc'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default function trimEnd(value: unknown, chars?: string): string {
  return trimByChars(coerceToString(value), chars, 'end');
}
