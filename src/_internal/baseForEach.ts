import isArrayLike from './isArrayLike';

/**
 * iteratee 仅在为 false 时中断，与 Lodash forEach 语义一致。
 *
 * @internal
 */
function shouldBreak(result: unknown): boolean {
  return result === false;
}

/**
 * 集合遍历内核；fromRight 控制逆序。
 *
 * @internal
 */
export default function baseForEach<T>(
  collection: T,
  iteratee: (value: unknown, indexOrKey: number | string, collection: T) => unknown,
  fromRight = false,
): T {
  if (collection == null) {
    return collection;
  }

  if (typeof collection === 'string') {
    const chars = [...collection];
    const length = chars.length;
    if (fromRight) {
      for (let i = length - 1; i >= 0; i--) {
        if (shouldBreak(iteratee(chars[i], i, collection))) {
          break;
        }
      }
    } else {
      for (let i = 0; i < length; i++) {
        if (shouldBreak(iteratee(chars[i], i, collection))) {
          break;
        }
      }
    }
    return collection;
  }

  if (Array.isArray(collection)) {
    const length = collection.length;
    if (fromRight) {
      for (let i = length - 1; i >= 0; i--) {
        if (shouldBreak(iteratee(collection[i], i, collection))) {
          break;
        }
      }
    } else {
      for (let i = 0; i < length; i++) {
        if (shouldBreak(iteratee(collection[i], i, collection))) {
          break;
        }
      }
    }
    return collection;
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as unknown as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    if (fromRight) {
      for (let i = length - 1; i >= 0; i--) {
        if (shouldBreak(iteratee(arrayLike[i], i, collection))) {
          break;
        }
      }
    } else {
      for (let i = 0; i < length; i++) {
        if (shouldBreak(iteratee(arrayLike[i], i, collection))) {
          break;
        }
      }
    }
    return collection;
  }

  if (typeof collection === 'object') {
    const keys = Object.keys(collection as object);
    const orderedKeys = fromRight ? [...keys].reverse() : keys;
    for (const key of orderedKeys) {
      if (
        shouldBreak(
          iteratee((collection as Record<string, unknown>)[key], key, collection),
        )
      ) {
        break;
      }
    }
  }

  return collection;
}
