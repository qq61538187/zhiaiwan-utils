import { assignSources } from '../_internal/assignSources';

/**
 * 将 sources 的自有可枚举属性浅合并到 object，后续来源覆盖先前值。
 *
 * @param object - 目标对象
 * @param sources - 一个或多个源对象
 * @returns 合并后的 object
 *
 * @example
 * ```ts
 * const obj = { a: 1 };
 * zhiaiwanUtils.assign(obj, { b: 2 }, { b: 3, c: 4 });
 * // => { a: 1, b: 3, c: 4 }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function assign<T extends object>(object: T, ...sources: unknown[]): T {
  return assignSources(object, sources, false);
}
