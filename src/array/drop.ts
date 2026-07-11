import toInteger from '../_internal/toInteger';

/**
 * 从 array 头部跳过 n 个元素。
 *
 * @param array - 待处理的数组
 * @param n - 跳过数量，默认 1
 * @returns 剩余元素组成的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.drop([1, 2, 3], 2);
 * // => [3]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function drop(array: unknown[], n = 1): unknown[] {
  if (!array?.length) {
    return [];
  }
  const resolved = n === undefined ? 1 : toInteger(n);
  const start = resolved < 0 ? 0 : resolved;
  return array.slice(start);
}
