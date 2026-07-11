import coerceToString from '../_internal/coerceToString';
import { trimByChars } from '../_internal/baseTrim';

/**
 * 移除字符串开头的空白字符，或移除开头在 chars 中出现的字符。
 *
 * @param value - 待处理的值
 * @param chars - 要移除的字符集合；省略时移除空白字符
 * @returns 裁剪后的字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.trimStart('  abc  ');
 * // => 'abc  '
 *
 * zhiaiwanUtils.trimStart('-_-abc-_-', '_-');
 * // => 'abc-_-'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default function trimStart(value: unknown, chars?: string): string {
  return trimByChars(coerceToString(value), chars, 'start');
}
