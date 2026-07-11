import assignValue from '../_internal/assignValue';
import { baseForOwn } from '../_internal/baseForOwn';
import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';

/**
 * 遍历 object 自有属性并生成新键名。
 *
 * @param object - 源对象
 * @param iteratee - 生成新键名的函数或简写
 * @returns 键名映射后的新对象
 *
 * @example
 * ```ts
 * zhiaiwanUtils.mapKeys({ a: 1, b: 2 }, (value, key) => key + value);
 * // => { a1: 1, b2: 2 }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function mapKeys<T extends object>(
  object: T,
  iteratee: IterateeShorthand = baseIteratee(),
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  if (object == null) {
    return result;
  }

  const resolvedIteratee = baseIteratee(iteratee);
  baseForOwn(object, (value, key, coll) => {
    assignValue(result, resolvedIteratee(value, key, coll) as PropertyKey, value);
    return undefined;
  });

  return result;
}
