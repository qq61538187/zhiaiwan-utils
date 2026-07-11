/**
 * 返回一个始终返回 value 的函数。
 *
 * @param value - 固定返回值
 * @returns 常量函数
 *
 * @example
 * ```ts
 * zhiaiwanUtils.constant(5)();
 * // => 5
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function constant<T>(value: T): () => T {
  return () => value;
}
