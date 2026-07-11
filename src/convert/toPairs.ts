/**
 * 将 object 转为自身可枚举属性的 `[key, value]` 数组。
 *
 * @param object - 待转换的对象
 * @returns 键值对数组
 *
 * @example
 * ```ts
 * toPairs({ a: 1, b: 2 });
 * // => [['a', 1], ['b', 2]]
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export default function toPairs(object: object | null | undefined): [string, unknown][] {
  if (object == null) {
    return [];
  }
  return Object.keys(object).map((key) => [key, (object as Record<string, unknown>)[key]]);
}
