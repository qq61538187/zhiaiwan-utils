import baseDifference from '../_internal/baseDifference';
import isArrayLikeObject from '../_internal/isArrayLikeObject';

function flattenValueArrays(values: unknown[]): unknown[] {
  const result: unknown[] = [];
  for (const value of values) {
    if (isArrayLikeObject(value)) {
      const arrayLike = value as ArrayLike<unknown>;
      const length = arrayLike.length ?? 0;
      for (let index = 0; index < length; index++) {
        result.push(arrayLike[index]);
      }
    }
  }
  return result;
}

/**
 * 创建按 SameValueZero 排除其余数组元素后的新数组。
 *
 * @param array - 待处理的数组
 * @param values - 要排除的数组（可传多个）
 * @returns 差集数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.difference([2, 1], [2, 3]);
 * // => [1]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function difference(array: unknown[], ...values: unknown[][]): unknown[] {
  if (!isArrayLikeObject(array)) {
    return [];
  }
  return baseDifference(array, flattenValueArrays(values));
}
