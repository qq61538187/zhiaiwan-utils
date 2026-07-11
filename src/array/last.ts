/**
 * 获取 array 的最后一个元素。
 *
 * @param array - 待查询的数组
 * @returns 最后一个元素
 *
 * @example
 * ```ts
 * zhiaiwanUtils.last([1, 2, 3]);
 * // => 3
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function last(array: unknown[]): unknown {
  const length = array?.length ?? 0;
  return length ? array[length - 1] : undefined;
}
