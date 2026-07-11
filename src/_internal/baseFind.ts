import isArrayLike from './isArrayLike';

type MatchPredicate<T> = (
  value: unknown,
  indexOrKey: number | string,
  collection: T,
) => unknown;

export type { MatchPredicate };

function defaultPredicate(value: unknown): boolean {
  return Boolean(value);
}

function resolveFromIndex(fromIndex: number, length: number): number {
  return fromIndex < 0 ? Math.max(length + fromIndex, 0) : fromIndex;
}

function resolveFromLastIndex(fromIndex: number | undefined, length: number): number {
  if (fromIndex == null) {
    return length - 1;
  }
  const index = fromIndex < 0 ? length + fromIndex : fromIndex;
  return Math.min(Math.max(index, 0), Math.max(length - 1, 0));
}

/**
 * 在集合中查找首个匹配元素；fromIndex 仅对类数组生效。
 *
 * @internal
 */
export function baseFind<T>(
  collection: T,
  predicate: MatchPredicate<T> = defaultPredicate,
  fromIndex?: number,
  fromRight = false,
): unknown {
  if (collection == null) {
    return undefined;
  }

  if (typeof collection === 'string') {
    const chars = [...collection];
    const length = chars.length;
    if (fromRight) {
      const start = resolveFromLastIndex(fromIndex, length);
      for (let index = start; index >= 0; index--) {
        if (predicate(chars[index], index, collection)) {
          return chars[index];
        }
      }
      return undefined;
    }
    const start = resolveFromIndex(fromIndex ?? 0, length);
    for (let index = start; index < length; index++) {
      if (predicate(chars[index], index, collection)) {
        return chars[index];
      }
    }
    return undefined;
  }

  if (Array.isArray(collection)) {
    const length = collection.length;
    if (fromRight) {
      const start = resolveFromLastIndex(fromIndex, length);
      for (let index = start; index >= 0; index--) {
        if (predicate(collection[index], index, collection)) {
          return collection[index];
        }
      }
      return undefined;
    }
    const start = resolveFromIndex(fromIndex ?? 0, length);
    for (let index = start; index < length; index++) {
      if (predicate(collection[index], index, collection)) {
        return collection[index];
      }
    }
    return undefined;
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as unknown as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    if (fromRight) {
      const start = resolveFromLastIndex(fromIndex, length);
      for (let index = start; index >= 0; index--) {
        if (predicate(arrayLike[index], index, collection)) {
          return arrayLike[index];
        }
      }
      return undefined;
    }
    const start = resolveFromIndex(fromIndex ?? 0, length);
    for (let index = start; index < length; index++) {
      if (predicate(arrayLike[index], index, collection)) {
        return arrayLike[index];
      }
    }
    return undefined;
  }

  if (typeof collection === 'object') {
    const keys = Object.keys(collection as object);
    const orderedKeys = fromRight ? [...keys].reverse() : keys;
    for (const key of orderedKeys) {
      const value = (collection as Record<string, unknown>)[key];
      if (predicate(value, key, collection)) {
        return value;
      }
    }
  }

  return undefined;
}

/**
 * 在类数组中查找首个匹配下标。
 *
 * @internal
 */
export function baseFindIndex<T>(
  array: T,
  predicate: MatchPredicate<T> = defaultPredicate,
  fromIndex?: number,
  fromRight = false,
): number {
  if (array == null || !isArrayLike(array)) {
    return -1;
  }

  const arrayLike = array as unknown as ArrayLike<unknown>;
  const length = arrayLike.length ?? 0;
  if (!length) {
    return -1;
  }

  if (fromRight) {
    const start = resolveFromLastIndex(fromIndex, length);
    for (let index = start; index >= 0; index--) {
      if (predicate(arrayLike[index], index, array)) {
        return index;
      }
    }
    return -1;
  }

  const start = resolveFromIndex(fromIndex ?? 0, length);
  for (let index = start; index < length; index++) {
    if (predicate(arrayLike[index], index, array)) {
      return index;
    }
  }
  return -1;
}

/**
 * 在对象中查找首个匹配键名。
 *
 * @internal
 */
export function baseFindKey<T extends object>(
  object: T,
  predicate: MatchPredicate<T> = defaultPredicate,
  fromRight = false,
): string | undefined {
  if (object == null) {
    return undefined;
  }

  const keys = Object.keys(object);
  const orderedKeys = fromRight ? [...keys].reverse() : keys;
  for (const key of orderedKeys) {
    if (predicate((object as Record<string, unknown>)[key], key, object)) {
      return key;
    }
  }
  return undefined;
}
