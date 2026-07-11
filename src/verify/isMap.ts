/**
 * 检查 value 是否是一个 Map 对象。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 Map，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isMap(new Map()); // => true
 * isMap(new Set()); // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isMap(value: unknown): value is Map<unknown, unknown> {
  return Object.prototype.toString.call(value) === '[object Map]';
}
