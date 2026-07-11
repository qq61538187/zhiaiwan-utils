import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';
import baseReduce from '../_internal/baseReduce';

/**
 * 将 collection 累约为单个值。
 *
 * @param collection - 待遍历的集合
 * @param iteratee - 每次迭代调用的函数或简写
 * @param accumulator - 初始累加值；未提供时使用首个元素
 * @returns 累加结果
 *
 * @example
 * ```ts
 * zhiaiwanUtils.reduce([1, 2], (sum, n) => sum + (n as number), 0);
 * // => 3
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function reduce(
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
    false,
  );
}
