import mergeInto from '../_internal/mergeInto';

/**
 * 递归合并 sources 到 object。普通对象深合并，数组合并按索引覆盖。
 * 若 object 为 null 或 undefined，会创建并返回新对象。
 *
 * @param object - 目标对象
 * @param sources - 一个或多个源对象
 * @returns 合并后的 object
 *
 * @example
 * ```ts
 * const object = { a: [{ b: 2 }, { d: 4 }] };
 * const other = { a: [{ c: 3 }, { e: 5 }] };
 * zhiaiwanUtils.merge(object, other);
 * // => { a: [{ b: 2, c: 3 }, { d: 4, e: 5 }] }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function merge<T>(object: T, ...sources: unknown[]): T {
  return mergeInto(object, sources);
}
