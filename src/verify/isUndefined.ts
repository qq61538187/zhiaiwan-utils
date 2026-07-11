/**
 * 检查 value 是否是 undefined。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 undefined，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isUndefined(void 0); // => true
 * isUndefined(null);   // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isUndefined(value: unknown): value is undefined {
  return value === undefined;
}
