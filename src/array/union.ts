/**
 * 创建一个按 SameValueZero 去重后的并集数组。
 *
 * @param arrays - 一个或多个数组
 * @returns 去重并集
 *
 * @example
 * ```ts
 * zhiaiwanUtils.union([2], [1, 2], [2, 3]);
 * // => [2, 1, 3]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function union(...arrays: unknown[][]): unknown[] {
  const seen = new Set<unknown>();
  const result: unknown[] = [];

  for (const array of arrays) {
    if (!Array.isArray(array)) {
      continue;
    }
    for (const value of array) {
      if (seen.has(value)) {
        continue;
      }
      seen.add(value);
      result.push(value);
    }
  }

  return result;
}
