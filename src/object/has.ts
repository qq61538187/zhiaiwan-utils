import toPath from '../_internal/toPath';

/**
 * 检查 path 是否是 object 的自有属性路径（路径上每一级均为自有属性，不含继承属性）。
 *
 * @param object - 要检索的对象
 * @param path - 属性路径，支持 `'a.b[0].c'` 字符串或键数组
 * @returns 如果路径存在，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * const obj = { a: { b: 2 } };
 * has(obj, 'a.b');   // => true
 * has(obj, 'a.c');   // => false
 * has(obj, ['a', 'b']); // => true
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function has(
  object: unknown,
  path: string | ReadonlyArray<string | number>,
): boolean {
  const keys = toPath(path);
  if (keys.length === 0) {
    return false;
  }
  let current: unknown = object;
  for (const key of keys) {
    if (current == null || !Object.prototype.hasOwnProperty.call(Object(current), key)) {
      return false;
    }
    current = (current as Record<string, unknown>)[key];
  }
  return true;
}
