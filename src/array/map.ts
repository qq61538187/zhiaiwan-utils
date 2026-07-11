import baseMap from '../_internal/baseMap';
import type { IterateeShorthand } from '../_internal/baseIteratee';

/**
 * 遍历 collection，对每个元素执行 iteratee 并返回结果组成的新数组。
 *
 * @param collection - 待映射的集合
 * @param iteratee - 每次迭代调用的函数或简写
 * @returns 映射后的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.map([1, 2, 3], (n) => n * 2);
 * // => [2, 4, 6]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function map(
  collection: unknown,
  iteratee?: IterateeShorthand,
): unknown[] {
  return baseMap(collection, iteratee);
}
