import orderBy from './orderBy';
import type { IterateeShorthand } from '../_internal/baseIteratee';
import baseIteratee from '../_internal/baseIteratee';

/**
 * 按 iteratee 升序排序 collection 并返回新数组。
 *
 * @param collection - 待排序的集合
 * @param iteratees - 排序依据的函数、简写或数组
 * @returns 排序后的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.sortBy([{ x: 2 }, { x: 1 }], 'x');
 * // => [{ x: 1 }, { x: 2 }]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function sortBy(
  collection: unknown,
  iteratees: IterateeShorthand | IterateeShorthand[] = baseIteratee(),
): unknown[] {
  return orderBy(collection, iteratees, 'asc');
}
