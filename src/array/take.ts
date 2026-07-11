import toInteger from '../_internal/toInteger';

/**
 * 从 array 头部截取 n 个元素。
 *
 * @param array - 待截取的数组
 * @param n - 截取数量，默认 1
 * @returns 截取后的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.take([1, 2, 3], 2);
 * // => [1, 2]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function take(array: unknown[], n = 1): unknown[] {
  if (!array?.length) {
    return [];
  }
  const resolved = n === undefined ? 1 : toInteger(n);
  const end = resolved < 0 ? 0 : resolved;
  return array.slice(0, end);
}
