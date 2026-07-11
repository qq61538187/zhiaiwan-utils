import coerceToString from '../_internal/coerceToString';
import repeatString from '../_internal/repeatString';

/**
 * 将字符串重复 n 次；n 小于 1 时返回空字符串。
 *
 * @param value - 待重复的值
 * @param n - 重复次数
 * @returns 重复后的字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.repeat('*', 3);
 * // => '***'
 *
 * zhiaiwanUtils.repeat('abc', 2);
 * // => 'abcabc'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default function repeat(value: unknown, n: number): string {
  return repeatString(coerceToString(value), n);
}
