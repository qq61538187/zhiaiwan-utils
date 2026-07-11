import sumBy from './sumBy';
import type { IterateeShorthand } from '../_internal/baseIteratee';
import baseIteratee from '../_internal/baseIteratee';

/**
 * 计算 array 中 iteratee 返回值的平均值。
 *
 * @param array - 待计算的数组
 * @param iteratee - 每次迭代调用的函数或简写
 * @returns 平均值；空数组返回 NaN
 *
 * @example
 * ```ts
 * zhiaiwanUtils.meanBy([{ n: 4 }, { n: 2 }, { n: 8 }], 'n');
 * // => 4.666666666666667
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function meanBy(
  array: unknown[],
  iteratee: IterateeShorthand = baseIteratee(),
): number {
  if (!Array.isArray(array) || array.length === 0) {
    return Number.NaN;
  }

  return sumBy(array, iteratee) / array.length;
}
