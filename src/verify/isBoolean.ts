/**
 * 检查 value 是否是原始 boolean 或 Boolean 对象。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是布尔值，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isBoolean(false); // => true
 * isBoolean(null);  // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isBoolean(value: unknown): value is boolean {
  return value === true || value === false || Object.prototype.toString.call(value) === '[object Boolean]';
}
