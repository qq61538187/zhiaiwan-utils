import toString from './toString';

/**
 * 将 value 转为小写字符串。
 *
 * @param value - 待转换的值
 * @returns 小写字符串
 *
 * @example
 * ```ts
 * toLower('--Foo-Bar--');
 * // => '--foo-bar--'
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export default function toLower(value: unknown): string {
  return toString(value).toLowerCase();
}
