import baseClone from '../_internal/baseClone';
import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';

/**
 * 将 value 转为统一 iteratee 回调。
 *
 * @param func - 函数、属性路径、匹配对象或数组
 * @returns 回调函数
 *
 * @example
 * ```ts
 * zhiaiwanUtils.iteratee('user')({ user: 'fred' });
 * // => 'fred'
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function iteratee(func?: IterateeShorthand): (
  value: unknown,
  indexOrKey?: number | string,
  collection?: unknown,
) => unknown {
  if (typeof func === 'function') {
    return func as (value: unknown, indexOrKey?: number | string, collection?: unknown) => unknown;
  }
  const cloned = func == null ? func : baseClone(func, new WeakMap(), { deep: true });
  return baseIteratee(cloned as IterateeShorthand) as (
    value: unknown,
    indexOrKey?: number | string,
    collection?: unknown,
  ) => unknown;
}
