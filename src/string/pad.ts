import coerceToString from '../_internal/coerceToString';
import { padString } from '../_internal/basePad';

/**
 * 将字符串填充到指定长度，默认用空格在两端补齐，多余填充优先加在右侧。
 *
 * @param value - 待处理的值
 * @param length - 目标长度
 * @param chars - 填充字符，默认为空格
 * @returns 填充后的字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.pad('abc', 8);
 * // => '  abc   '
 *
 * zhiaiwanUtils.pad('abc', 8, '_-');
 * // => '_-abc_-_'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default function pad(value: unknown, length: number, chars?: string): string {
  return padString(coerceToString(value), length, chars, 'both');
}
