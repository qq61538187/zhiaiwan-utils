import isArrayLike from './isArrayLike';
import baseIteratee, { type IterateeShorthand } from './baseIteratee';

/**
 * 遍历集合并映射为新数组，语义对齐 Lodash map。
 *
 * @internal
 */
export default function baseMap(
  collection: unknown,
  iteratee: IterateeShorthand = baseIteratee(),
): unknown[] {
  const resolvedIteratee = baseIteratee(iteratee);
  const result: unknown[] = [];

  if (collection == null) {
    return result;
  }

  if (typeof collection === 'string') {
    const chars = [...collection];
    for (let index = 0; index < chars.length; index++) {
      result.push(resolvedIteratee(chars[index], index, collection));
    }
    return result;
  }

  if (Array.isArray(collection)) {
    for (let index = 0; index < collection.length; index++) {
      result.push(resolvedIteratee(collection[index], index, collection));
    }
    return result;
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    for (let index = 0; index < length; index++) {
      result.push(resolvedIteratee(arrayLike[index], index, collection));
    }
    return result;
  }

  if (typeof collection === 'object') {
    const keys = Object.keys(collection as object);
    for (const key of keys) {
      result.push(
        resolvedIteratee((collection as Record<string, unknown>)[key], key, collection),
      );
    }
  }

  return result;
}
