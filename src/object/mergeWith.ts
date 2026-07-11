import mergeInto from '../_internal/mergeInto';
import type { MergeCustomizer } from '../_internal/baseMerge';

/**
 * 与 merge 相同，但允许通过 customizer 定制合并结果。
 * customizer 返回 undefined 时回退到默认合并逻辑。
 *
 * @param object - 目标对象
 * @param sources - 一个或多个源对象
 * @param customizer - 自定义合并函数
 * @returns 合并后的 object
 *
 * @example
 * ```ts
 * const object = { users: [{ name: 'a' }] };
 * const other = { users: [{ name: 'b' }] };
 * zhiaiwanUtils.mergeWith(object, other, (obj, src) => {
 *   if (Array.isArray(obj)) {
 *     return obj.concat(src);
 *   }
 * });
 * // => { users: [{ name: 'a' }, { name: 'b' }] }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function mergeWith<T>(object: T, ...args: unknown[]): T {
  const sources = [...args];
  let customizer: MergeCustomizer | undefined;
  const last = sources[sources.length - 1];

  if (typeof last === 'function') {
    customizer = last as MergeCustomizer;
    sources.pop();
  }

  return mergeInto(object, sources, customizer);
}

export type { MergeCustomizer };
