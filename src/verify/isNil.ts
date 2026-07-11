/**
 * 检查 value 是否是 `null` 或 `undefined`。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 null 或 undefined，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isNil(null);
 * // => true
 *
 * isNil(undefined);
 * // => true
 *
 * isNil('');
 * // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isNil(value: unknown): value is null | undefined {
  return value == null;
}
