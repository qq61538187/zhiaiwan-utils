/**
 * 检查 value 是否是一个 WeakSet 对象。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 WeakSet，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isWeakSet(new WeakSet());
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isWeakSet(value: unknown): value is WeakSet<object> {
  return Object.prototype.toString.call(value) === '[object WeakSet]';
}
