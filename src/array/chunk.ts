import toInteger from '../_internal/toInteger';

/**
 * 将 array 按指定长度切分为多个子数组。
 *
 * @param array - 待切分的数组
 * @param size - 每个分块的长度，默认 1
 * @returns 分块后的二维数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.chunk(['a', 'b', 'c', 'd'], 2);
 * // => [['a', 'b'], ['c', 'd']]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function chunk(
  array: unknown[] | null | undefined,
  size = 1,
): unknown[][] {
  const resolvedSize = Math.max(toInteger(size), 0);
  const length = array?.length ?? 0;

  if (!length || resolvedSize < 1) {
    return [];
  }

  const result: unknown[][] = [];
  let index = 0;

  while (index < length) {
    result.push(array!.slice(index, (index += resolvedSize)));
  }

  return result;
}
