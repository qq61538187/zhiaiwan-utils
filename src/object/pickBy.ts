import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';
import baseKeysIn from '../_internal/baseKeysIn';

/**
 * 返回 object 中 predicate 为真值的属性组成的新对象。
 *
 * @param object - 源对象
 * @param predicate - 每次属性检查调用的函数或简写
 * @returns 筛选后的新对象
 *
 * @example
 * ```ts
 * zhiaiwanUtils.pickBy({ a: 1, b: '2', c: 3 }, (value) => typeof value === 'number');
 * // => { a: 1, c: 3 }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function pickBy<T extends object>(
  object: T,
  predicate: IterateeShorthand = baseIteratee(),
): Partial<T> {
  if (object == null) {
    return {} as Partial<T>;
  }

  const resolvedPredicate = baseIteratee(predicate);
  const result = {} as Record<string, unknown>;

  for (const key of baseKeysIn(object)) {
    const value = (object as Record<string, unknown>)[key];
    if (resolvedPredicate(value, key, object)) {
      result[key] = value;
    }
  }

  return result as Partial<T>;
}
