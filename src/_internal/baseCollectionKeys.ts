import isArrayLike from './isArrayLike';

/**
 * 返回集合的键名列表，语义对齐 Lodash keys。
 *
 * @internal
 */
export function baseKeys(collection: unknown): string[] {
  if (collection == null) {
    return [];
  }

  if (typeof collection === 'string') {
    return [...collection].map((_, index) => String(index));
  }

  if (Array.isArray(collection)) {
    return collection.map((_, index) => String(index));
  }

  if (isArrayLike(collection)) {
    const length = (collection as ArrayLike<unknown>).length ?? 0;
    return Array.from({ length }, (_, index) => String(index));
  }

  if (typeof collection === 'object') {
    return Object.keys(collection as object);
  }

  return [];
}

/**
 * 返回集合的值列表，语义对齐 Lodash values。
 *
 * @internal
 */
export function baseValues(collection: unknown): unknown[] {
  if (collection == null) {
    return [];
  }

  if (typeof collection === 'string') {
    return [...collection];
  }

  if (Array.isArray(collection)) {
    return [...collection];
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    return Array.from({ length }, (_, index) => arrayLike[index]);
  }

  if (typeof collection === 'object') {
    return Object.values(collection as object);
  }

  return [];
}
