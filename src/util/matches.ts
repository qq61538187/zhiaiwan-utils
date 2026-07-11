import baseClone from '../_internal/baseClone';
import baseIsMatch from '../_internal/baseIsMatch';

/**
 * 创建部分深度匹配 source 属性的断言函数。
 *
 * @param source - 要匹配的属性对象
 * @returns 断言函数
 *
 * @example
 * ```ts
 * zhiaiwanUtils.matches({ a: 1 })({ a: 1, b: 2 });
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function matches(source: object): (object: unknown) => boolean {
  const cloned = baseClone(source, new WeakMap(), { deep: true }) as object;
  return (object: unknown) => baseIsMatch(object, cloned);
}
