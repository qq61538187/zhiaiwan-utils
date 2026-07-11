import baseFlatten from '../_internal/baseFlatten';

const INFINITY = 1 / 0;

/**
 * 递归展平 array 的所有嵌套层级。
 *
 * @param array - 待展平的数组
 * @returns 完全展平后的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.flattenDeep([1, [2, [3, [4]], 5]]);
 * // => [1, 2, 3, 4, 5]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function flattenDeep(array: unknown): unknown[] {
  const length = array == null ? 0 : (array as { length?: number }).length ?? 0;
  return length ? baseFlatten(array as unknown[], INFINITY) : [];
}
