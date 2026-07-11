/**
 * 检查 value 是否是一个 WeakMap 对象。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 WeakMap，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isWeakMap(new WeakMap());
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isWeakMap(value: unknown): value is WeakMap<object, unknown> {
  return Object.prototype.toString.call(value) === '[object WeakMap]';
}
