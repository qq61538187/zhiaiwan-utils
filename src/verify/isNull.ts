/**
 * 检查 value 是否是 null。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 null，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isNull(null);   // => true
 * isNull(void 0); // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isNull(value: unknown): value is null {
  return value === null;
}
