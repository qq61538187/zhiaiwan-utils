import baseExtremumBy from '../_internal/baseExtremumBy';
import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';

/**
 * 返回 iteratee 返回值最大的元素。
 *
 * @param collection - 待查找的集合
 * @param iteratee - 比较依据的函数或简写
 * @returns 最大值对应的元素
 *
 * @example
 * ```ts
 * zhiaiwanUtils.maxBy([{ n: 1 }, { n: 2 }], 'n');
 * // => { n: 2 }
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function maxBy(
  collection: unknown,
  iteratee: IterateeShorthand = baseIteratee(),
): unknown {
  return baseExtremumBy(collection, iteratee, true);
}
