/**
 * 使用 SameValueZero 比较对 array 去重，保留首次出现的元素。
 *
 * @param array - 待去重的数组
 * @returns 去重后的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.uniq([2, 1, 2]);
 * // => [2, 1]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function uniq(array: unknown[]): unknown[] {
  if (!array?.length) {
    return [];
  }

  const seen = new Set<unknown>();
  const result: unknown[] = [];

  for (const value of array) {
    if (seen.has(value)) {
      continue;
    }
    seen.add(value);
    result.push(value);
  }

  return result;
}
