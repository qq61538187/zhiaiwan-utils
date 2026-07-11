/**
 * 检查 value 是否是原始字符串或 String 对象。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是字符串，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isString('abc'); // => true
 * isString(1);     // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isString(value: unknown): value is string {
  return typeof value === 'string' || Object.prototype.toString.call(value) === '[object String]';
}
