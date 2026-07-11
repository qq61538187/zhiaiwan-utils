import baseDefaultsDeep from '../_internal/baseDefaultsDeep';
import isPlainObject from '../_internal/isPlainObject';

/**
 * 将 sources 的自有可枚举属性深合并到 object，仅当 object 上对应属性为 undefined 时才赋值。
 *
 * @param object - 目标对象
 * @param sources - 一个或多个源对象
 * @returns 合并后的 object
 *
 * @example
 * ```ts
 * zhiaiwanUtils.defaultsDeep({ a: { b: 2 } }, { a: { b: 3, c: 5 }, d: 4 });
 * // => { a: { b: 2, c: 5 }, d: 4 }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function defaultsDeep<T extends object>(object: T, ...sources: unknown[]): T {
  const target = (object == null ? {} : object) as Record<string, unknown>;

  for (const source of sources) {
    if (source == null || typeof source !== 'object') {
      continue;
    }
    if (Array.isArray(source)) {
      if (!Array.isArray(target)) {
        continue;
      }
      baseDefaultsDeep(target, source);
      continue;
    }
    if (!isPlainObject(source)) {
      continue;
    }
    baseDefaultsDeep(target, source);
  }

  return target as T;
}
