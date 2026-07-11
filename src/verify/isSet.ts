/**
 * 检查 value 是否是一个 Set 对象。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 Set，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isSet(new Set()); // => true
 * isSet(new Map()); // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isSet(value: unknown): value is Set<unknown> {
  return Object.prototype.toString.call(value) === '[object Set]';
}
