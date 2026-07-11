import { baseKeys } from '../_internal/baseCollectionKeys';

/**
 * 返回 object 的自有可枚举属性名数组；数组与类数组返回下标字符串。
 *
 * @param object - 要查询的对象或集合
 * @returns 属性名数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.keys({ a: 1, b: 2 });
 * // => ['a', 'b']
 *
 * zhiaiwanUtils.keys([1, 2, 3]);
 * // => ['0', '1', '2']
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function keys(object: unknown): string[] {
  return baseKeys(object);
}
