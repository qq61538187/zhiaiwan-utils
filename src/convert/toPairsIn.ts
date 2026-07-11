/**
 * 将 object 转为可枚举属性（含继承）的 `[key, value]` 数组。
 *
 * @param object - 待转换的对象
 * @returns 键值对数组
 *
 * @example
 * ```ts
 * const parent = { a: 1 };
 * const child = Object.create(parent);
 * child.b = 2;
 *
 * toPairsIn(child);
 * // => [['a', 1], ['b', 2]]
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export default function toPairsIn(object: object | null | undefined): [string, unknown][] {
  if (object == null) {
    return [];
  }
  const result: [string, unknown][] = [];
  for (const key in object) {
    result.push([key, (object as Record<string, unknown>)[key]]);
  }
  return result;
}
