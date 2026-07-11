import baseClone from '../_internal/baseClone';
import baseUnset from '../_internal/baseUnset';
import flattenPaths from '../_internal/flattenPaths';

/**
 * 从 object 中排除指定路径上的自有属性，返回深拷贝后的新对象。
 *
 * @param object - 源对象
 * @param paths - 要排除的属性路径，支持 `'a.b'` 字符串、键数组或混合传入
 * @returns 排除指定属性后的新对象
 *
 * @example
 * ```ts
 * const obj = { a: { b: 1, c: 2 }, d: 3 };
 * zhiaiwanUtils.omit(obj, 'a.b');
 * // => { a: { c: 2 }, d: 3 }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function omit<T extends object>(
  object: T,
  ...paths: Array<PropertyKey | ReadonlyArray<PropertyKey>>
): Partial<T> {
  if (object == null) {
    return {} as Partial<T>;
  }

  const result = baseClone(object, new WeakMap(), { deep: true }) as Record<string, unknown>;

  for (const path of flattenPaths(paths)) {
    baseUnset(result, path);
  }

  return result as Partial<T>;
}
