import baseUnset from '../_internal/baseUnset';

/**
 * 删除 object 上 path 路径对应的属性。
 *
 * @param object - 要修改的对象
 * @param path - 属性路径，支持 `'a.b[0].c'` 字符串或键数组
 * @returns 删除成功返回 true，路径不存在或无法到达时返回 false
 *
 * @example
 * ```ts
 * const obj = { a: [{ b: 2 }, { b: 3 }] };
 * zhiaiwanUtils.unset(obj, 'a[0].b');
 * // => true
 * // obj => { a: [{}, { b: 3 }] }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function unset(
  object: unknown,
  path: string | ReadonlyArray<string | number>,
): boolean {
  return baseUnset(object, path);
}
