import { baseValues } from '../_internal/baseCollectionKeys';

/**
 * 返回 object 的自有可枚举属性值数组。
 *
 * @param object - 要查询的对象或集合
 * @returns 属性值数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.values({ a: 1, b: 2 });
 * // => [1, 2]
 *
 * zhiaiwanUtils.values([1, 2, 3]);
 * // => [1, 2, 3]
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function values(object: unknown): unknown[] {
  return baseValues(object);
}
