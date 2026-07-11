import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';
import baseReduce from '../_internal/baseReduce';

/**
 * 从右向左将 collection 累约为单个值。
 *
 * @param collection - 待遍历的集合
 * @param iteratee - 每次迭代调用的函数或简写
 * @param accumulator - 初始累加值；未提供时使用末尾元素
 * @returns 累加结果
 *
 * @example
 * ```ts
 * zhiaiwanUtils.reduceRight([[0, 1], [2, 3], [4, 5]], (flat, other) => flat.concat(other), []);
 * // => [4, 5, 2, 3, 0, 1]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function reduceRight(
  collection: unknown,
  iteratee: IterateeShorthand = baseIteratee(),
  accumulator?: unknown,
): unknown {
  const initAccum = arguments.length < 3;
  const resolvedIteratee = baseIteratee(iteratee);

  return baseReduce(
    collection,
    resolvedIteratee as (
      accumulator: unknown,
      value: unknown,
      indexOrKey: number | string,
      collection: unknown,
    ) => unknown,
    accumulator,
    initAccum,
    true,
  );
}
