import coerceToString from '../_internal/coerceToString';
import { padString } from '../_internal/basePad';

/**
 * 在字符串开头填充到指定长度，默认使用空格。
 *
 * @param value - 待处理的值
 * @param length - 目标长度
 * @param chars - 填充字符，默认为空格
 * @returns 填充后的字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.padStart('abc', 6);
 * // => '   abc'
 *
 * zhiaiwanUtils.padStart('abc', 6, '_-');
 * // => '_-_abc'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default function padStart(value: unknown, length: number, chars?: string): string {
  return padString(coerceToString(value), length, chars, 'start');
}
