/**
 * 检查 value 是否是一个数组。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是数组，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isArray([1, 2, 3]); // => true
 * isArray('abc');     // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}
