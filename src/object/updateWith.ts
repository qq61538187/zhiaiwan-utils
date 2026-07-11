import baseUpdate from '../_internal/baseUpdate';

export type UpdateCustomizer = (
  objValue: unknown,
  key: string,
  object: object,
) => unknown;

/**
 * 类似 update，但允许 customizer 控制中间路径节点的创建。
 *
 * @param object - 待修改对象
 * @param path - 属性路径
 * @param updater - 更新函数
 * @param customizer - 路径节点创建函数
 * @returns 修改后的 object
 *
 * @example
 * ```ts
 * const object = {};
 * zhiaiwanUtils.updateWith(object, '[0][1]', () => 'a', Object);
 * // => { '0': { '1': 'a' } }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function updateWith<T extends object>(
  object: T | null | undefined,
  path: string | ReadonlyArray<string | number>,
  updater: (value: unknown) => unknown,
  customizer?: UpdateCustomizer,
): T | null | undefined {
  if (object == null) {
    return object;
  }
  const resolvedCustomizer = typeof customizer === 'function' ? customizer : undefined;
  return baseUpdate(object, path, updater, resolvedCustomizer);
}
