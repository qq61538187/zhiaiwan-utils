/**
 * 获取 array 的第一个元素。
 *
 * @param array - 待查询的数组
 * @returns 第一个元素
 *
 * @example
 * ```ts
 * zhiaiwanUtils.head([1, 2, 3]);
 * // => 1
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function head(array: unknown[]): unknown {
  return array?.length ? array[0] : undefined;
}
