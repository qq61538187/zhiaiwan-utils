import isArrayLike from './isArrayLike';
import baseIteratee, { type IterateeShorthand } from './baseIteratee';

/**
 * 遍历集合并保留 predicate 为真值的元素，语义对齐 Lodash filter。
 *
 * @internal
 */
export default function baseFilter(
  collection: unknown,
  predicate: IterateeShorthand = baseIteratee(),
): unknown[] {
  const resolvedPredicate = baseIteratee(predicate);
  const result: unknown[] = [];

  if (collection == null) {
    return result;
  }

  if (typeof collection === 'string') {
    const chars = [...collection];
    for (let index = 0; index < chars.length; index++) {
      const value = chars[index];
      if (resolvedPredicate(value, index, collection)) {
        result.push(value);
      }
    }
    return result;
  }

  if (Array.isArray(collection)) {
    for (let index = 0; index < collection.length; index++) {
      const value = collection[index];
      if (resolvedPredicate(value, index, collection)) {
        result.push(value);
      }
    }
    return result;
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    for (let index = 0; index < length; index++) {
      const value = arrayLike[index];
      if (resolvedPredicate(value, index, collection)) {
        result.push(value);
      }
    }
    return result;
  }

  if (typeof collection === 'object') {
    const keys = Object.keys(collection as object);
    for (const key of keys) {
      const value = (collection as Record<string, unknown>)[key];
      if (resolvedPredicate(value, key, collection)) {
        result.push(value);
      }
    }
  }

  return result;
}
