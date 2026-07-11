import baseFlatten from '../_internal/baseFlatten';

/**
 * 将 array 展平一层。
 *
 * @param array - 待展平的数组
 * @returns 展平后的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.flatten([1, [2, [3, [4]], 5]]);
 * // => [1, 2, [3, [4]], 5]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function flatten(array: unknown): unknown[] {
  const length = array == null ? 0 : (array as { length?: number }).length ?? 0;
  return length ? baseFlatten(array as unknown[], 1) : [];
}
