import { assignSources } from '../_internal/assignSources';

/**
 * 将 sources 的自有可枚举属性浅合并到 object，仅当 object 上对应属性为 undefined 时才赋值。
 *
 * @param object - 目标对象
 * @param sources - 一个或多个源对象
 * @returns 合并后的 object
 *
 * @example
 * ```ts
 * zhiaiwanUtils.defaults({ a: 1 }, { b: 2 }, { a: 3, b: 4 });
 * // => { a: 1, b: 2 }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function defaults<T extends object>(object: T, ...sources: unknown[]): T {
  return assignSources(object, sources, true);
}
