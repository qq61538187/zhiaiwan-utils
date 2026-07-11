import isArrayLike from '../_internal/isArrayLike';
import { baseValues } from '../_internal/baseCollectionKeys';

function resolveFromIndex(fromIndex: number, length: number): number {
  return fromIndex < 0 ? Math.max(length + fromIndex, 0) : fromIndex;
}

function includesInArrayLike(
  collection: ArrayLike<unknown> | string,
  value: unknown,
  fromIndex: number,
): boolean {
  const length = collection.length ?? 0;
  const start = resolveFromIndex(fromIndex, length);
  for (let index = start; index < length; index++) {
    if (Object.is(collection[index], value)) {
      return true;
    }
  }
  return false;
}

/**
 * 检查 collection 是否包含 value；数组与字符串支持 fromIndex。
 *
 * @param collection - 待检查的集合
 * @param value - 要查找的值
 * @param fromIndex - 数组或字符串的起始下标
 * @returns 若包含返回 true，否则返回 false
 *
 * @example
 * ```ts
 * zhiaiwanUtils.includes([1, 2, 3], 2);
 * // => true
 *
 * zhiaiwanUtils.includes({ a: 1, b: 2 }, 2);
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function includes(
  collection: unknown,
  value: unknown,
  fromIndex = 0,
): boolean {
  if (collection == null) {
    return false;
  }

  if (typeof collection === 'string') {
    return includesInArrayLike(collection, value, fromIndex);
  }

  if (Array.isArray(collection)) {
    return includesInArrayLike(collection, value, fromIndex);
  }

  if (isArrayLike(collection)) {
    return includesInArrayLike(collection as ArrayLike<unknown>, value, fromIndex);
  }

  if (typeof collection === 'object') {
    return baseValues(collection).some((item) => Object.is(item, value));
  }

  return false;
}
