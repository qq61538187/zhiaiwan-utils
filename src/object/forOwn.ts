import { baseForOwn } from '../_internal/baseForOwn';
import identity from '../_internal/identity';

/**
 * 遍历 object 自有可枚举属性。
 *
 * @param object - 待遍历对象
 * @param iteratee - 每次迭代调用的函数
 * @returns 原 object
 *
 * @example
 * ```ts
 * zhiaiwanUtils.forOwn({ a: 1, b: 2 }, (value, key) => console.log(key, value));
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function forOwn<T extends object>(
  object: T | null | undefined,
  iteratee: (value: unknown, key: string, object: T) => unknown = identity,
): T | null | undefined {
  if (object == null) {
    return object;
  }
  return baseForOwn(object, iteratee as (value: unknown, key: string, object: object) => unknown) as T;
}
