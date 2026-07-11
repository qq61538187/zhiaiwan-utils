import toString from './toString';

/**
 * 将 value 转为大写字符串。
 *
 * @param value - 待转换的值
 * @returns 大写字符串
 *
 * @example
 * ```ts
 * toUpper('--Foo-Bar--');
 * // => '--FOO-BAR--'
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export default function toUpper(value: unknown): string {
  return toString(value).toUpperCase();
}
