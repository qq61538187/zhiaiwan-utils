import isArrayLike from '../_internal/isArrayLike';

function arrayLikeToArray(value: ArrayLike<unknown>, length: number): unknown[] {
  const result = new Array<unknown>(length);
  for (let index = 0; index < length; index++) {
    result[index] = value[index];
  }
  return result;
}

/**
 * 将 value 转为数组。
 *
 * @param value - 待转换的值
 * @returns 新数组
 *
 * @example
 * ```ts
 * toArray({ a: 1, b: 2 });
 * // => [1, 2]
 *
 * toArray('abc');
 * // => ['a', 'b', 'c']
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export default function toArray<T>(value: T): unknown[] {
  if (value == null) {
    return [];
  }
  if (isArrayLike(value)) {
    const arrayLike = value as unknown as ArrayLike<unknown>;
    return arrayLikeToArray(arrayLike, arrayLike.length);
  }
  if (typeof value === 'object') {
    const tag = Object.prototype.toString.call(value);
    if (tag === '[object Map]') {
      const result: unknown[] = [];
      (value as unknown as Map<unknown, unknown>).forEach((item) => {
        result.push(item);
      });
      return result;
    }
    if (tag === '[object Set]') {
      return Array.from(value as unknown as Set<unknown>);
    }
    return Object.values(value as object);
  }
  return [value];
}
