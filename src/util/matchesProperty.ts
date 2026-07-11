import baseClone from '../_internal/baseClone';
import baseIsEqual from '../_internal/baseIsEqual';
import { getPathValue, hasPath } from '../_internal/basePath';
import toPath from '../_internal/toPath';

/**
 * 创建比较 object 指定路径值与 srcValue 的断言函数。
 *
 * @param path - 属性路径
 * @param srcValue - 期望值
 * @returns 断言函数
 *
 * @example
 * ```ts
 * zhiaiwanUtils.matchesProperty('a', 1)({ a: 1, b: 2 });
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function matchesProperty(
  path: string | ReadonlyArray<string | number>,
  srcValue: unknown,
): (object: unknown) => boolean {
  const keys = toPath(path);
  const cloned = baseClone(srcValue, new WeakMap(), { deep: true });

  return (object: unknown) => {
    const value = getPathValue(object, keys);
    if (value === undefined && value === srcValue) {
      return hasPath(object, keys);
    }
    return baseIsEqual(cloned, value, new WeakMap());
  };
}
