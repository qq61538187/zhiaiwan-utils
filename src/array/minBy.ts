import baseExtremumBy from '../_internal/baseExtremumBy';
import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';

/**
 * 返回 iteratee 返回值最小的元素。
 *
 * @param collection - 待查找的集合
 * @param iteratee - 比较依据的函数或简写
 * @returns 最小值对应的元素
 *
 * @example
 * ```ts
 * zhiaiwanUtils.minBy([{ n: 1 }, { n: 2 }], 'n');
 * // => { n: 1 }
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function minBy(
  collection: unknown,
  iteratee: IterateeShorthand = baseIteratee(),
): unknown {
  return baseExtremumBy(collection, iteratee, false);
}
