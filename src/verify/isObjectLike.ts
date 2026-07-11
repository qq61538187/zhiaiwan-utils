/**
 * 检查 value 是否类似对象（`typeof value` 为 `object` 且不为 `null`）。
 *
 * @param value - 要检查的值
 * @returns 若 value 类似对象则返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isObjectLike({});
 * // => true
 *
 * isObjectLike([1, 2, 3]);
 * // => true
 *
 * isObjectLike(null);
 * // => false
 *
 * isObjectLike(() => {});
 * // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isObjectLike(value: unknown): value is object {
  return typeof value === 'object' && value !== null;
}
