import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';
import baseSum from '../_internal/baseSum';

/**
 * 对 array 中 iteratee 返回值求和。
 *
 * @param array - 待求和的数组
 * @param iteratee - 每次迭代调用的函数或简写
 * @returns 总和
 *
 * @example
 * ```ts
 * zhiaiwanUtils.sumBy([{ n: 4 }, { n: 2 }, { n: 8 }], 'n');
 * // => 14
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function sumBy(
  array: unknown[] | null | undefined,
  iteratee: IterateeShorthand = baseIteratee(),
): number {
  if (array == null) {
    return 0;
  }

  const resolvedIteratee = baseIteratee(iteratee);
  return baseSum(array, (value, index, collection) =>
    resolvedIteratee(value, index, collection),
  );
}
