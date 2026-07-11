import baseDifference from '../_internal/baseDifference';
import isArrayLikeObject from '../_internal/isArrayLikeObject';

/**
 * 创建排除指定值后的新数组，使用 SameValueZero 比较。
 *
 * @param array - 待处理的数组
 * @param values - 要排除的值
 * @returns 过滤后的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.without([2, 1, 2, 3], 1, 2);
 * // => [3]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function without(array: unknown[], ...values: unknown[]): unknown[] {
  if (!isArrayLikeObject(array)) {
    return [];
  }
  return baseDifference(array, values);
}
