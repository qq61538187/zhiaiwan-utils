import baseFilter from '../_internal/baseFilter';
import type { IterateeShorthand } from '../_internal/baseIteratee';

/**
 * 遍历 collection，返回 predicate 为真值的所有元素组成的新数组。
 *
 * @param collection - 待筛选的集合
 * @param predicate - 每次迭代调用的断言函数或简写
 * @returns 筛选后的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.filter([1, 2, 3, 4], (n) => n % 2 === 0);
 * // => [2, 4]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function filter(
  collection: unknown,
  predicate?: IterateeShorthand,
): unknown[] {
  return baseFilter(collection, predicate);
}
