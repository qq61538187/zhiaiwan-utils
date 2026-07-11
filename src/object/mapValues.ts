import assignValue from '../_internal/assignValue';
import { baseForOwn } from '../_internal/baseForOwn';
import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';

/**
 * 遍历 object 自有属性并生成新值。
 *
 * @param object - 源对象
 * @param iteratee - 生成新值的函数或简写
 * @returns 值映射后的新对象
 *
 * @example
 * ```ts
 * zhiaiwanUtils.mapValues({ a: 1, b: 2 }, (n) => (n as number) * 3);
 * // => { a: 3, b: 6 }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function mapValues<T extends object>(
  object: T,
  iteratee: IterateeShorthand = baseIteratee(),
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  if (object == null) {
    return result;
  }

  const resolvedIteratee = baseIteratee(iteratee);
  baseForOwn(object, (value, key, coll) => {
    assignValue(result, key, resolvedIteratee(value, key, coll));
    return undefined;
  });

  return result;
}
