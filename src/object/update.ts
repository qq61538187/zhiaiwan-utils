import baseUpdate from '../_internal/baseUpdate';

/**
 * 按 path 更新 object 上的值，updater 接收当前值并返回新值。
 *
 * @param object - 待修改对象
 * @param path - 属性路径
 * @param updater - 更新函数
 * @returns 修改后的 object
 *
 * @example
 * ```ts
 * const object = { a: [{ b: 1 }] };
 * zhiaiwanUtils.update(object, 'a[0].b', (n) => (n as number) * 2);
 * // object.a[0].b => 2
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function update<T extends object>(
  object: T | null | undefined,
  path: string | ReadonlyArray<string | number>,
  updater: (value: unknown) => unknown,
): T | null | undefined {
  if (object == null) {
    return object;
  }
  return baseUpdate(object, path, updater);
}
