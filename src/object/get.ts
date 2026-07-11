import toPath from '../_internal/toPath';

/**
 * 根据路径 path 获取 object 上的值。若解析到的值为 undefined，则返回 defaultValue。
 *
 * @param object - 要检索的对象
 * @param path - 属性路径，支持 `'a.b[0].c'` 字符串或键数组
 * @param defaultValue - 解析值为 undefined 时返回的默认值
 * @returns 解析得到的值
 *
 * @example
 * ```ts
 * const obj = { a: [{ b: { c: 3 } }] };
 * get(obj, 'a[0].b.c');       // => 3
 * get(obj, ['a', '0', 'b', 'c']); // => 3
 * get(obj, 'a.b.c', 'default'); // => 'default'
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function get<T = unknown>(
  object: unknown,
  path: string | ReadonlyArray<string | number>,
  defaultValue?: T,
): T | undefined {
  const keys = toPath(path);
  let current: unknown = object;
  for (const key of keys) {
    if (current == null) {
      return defaultValue;
    }
    current = (current as Record<string, unknown>)[key];
  }
  return current === undefined ? defaultValue : (current as T);
}
