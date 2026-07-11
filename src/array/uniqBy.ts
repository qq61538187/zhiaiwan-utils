import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';

/**
 * 按 iteratee 返回值对 collection 去重，保留首次出现的元素。
 *
 * @param array - 待去重的数组
 * @param iteratee - 唯一性依据的函数或简写
 * @returns 去重后的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.uniqBy([2.1, 1.2, 2.3], Math.floor);
 * // => [2.1, 1.2]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function uniqBy(
  array: unknown[],
  iteratee: IterateeShorthand = baseIteratee(),
): unknown[] {
  if (!Array.isArray(array)) {
    return [];
  }

  const resolvedIteratee = baseIteratee(iteratee);
  const seen = new Set<unknown>();
  const result: unknown[] = [];

  for (let index = 0; index < array.length; index++) {
    const value = array[index];
    const computed = resolvedIteratee(value, index, array);
    if (seen.has(computed)) {
      continue;
    }
    seen.add(computed);
    result.push(value);
  }

  return result;
}
