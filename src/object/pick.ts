import flattenPaths from '../_internal/flattenPaths';
import { getPathValue, hasPath, setPathValue } from '../_internal/basePath';

/**
 * 从 object 中选取指定路径上的自有属性，组成新对象。
 *
 * @param object - 源对象
 * @param paths - 要选取的属性路径，支持 `'a.b'` 字符串、键数组或混合传入
 * @returns 由选取属性组成的新对象
 *
 * @example
 * ```ts
 * const obj = { a: { b: 1 }, c: 3 };
 * zhiaiwanUtils.pick(obj, 'a.b', 'c');
 * // => { a: { b: 1 }, c: 3 }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function pick<T extends object>(
  object: T,
  ...paths: Array<PropertyKey | ReadonlyArray<PropertyKey>>
): Partial<T> {
  if (object == null) {
    return {} as Partial<T>;
  }

  const result = {} as Record<string, unknown>;

  for (const path of flattenPaths(paths)) {
    if (hasPath(object, path)) {
      setPathValue(result, path, getPathValue(object, path));
    }
  }

  return result as Partial<T>;
}
