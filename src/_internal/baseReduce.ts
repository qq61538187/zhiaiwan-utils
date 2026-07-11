import isArrayLike from './isArrayLike';

export type ReduceIteratee<T> = (
  accumulator: T,
  value: unknown,
  indexOrKey: number | string,
  collection: unknown,
) => T;

function reduceArray<T>(
  array: unknown[],
  iteratee: ReduceIteratee<T>,
  accumulator: T | undefined,
  initAccum: boolean,
  fromRight: boolean,
): T | undefined {
  const length = array.length;
  if (!length) {
    return accumulator;
  }

  let index = fromRight ? length - 1 : 0;
  let init = initAccum;

  if (init) {
    accumulator = array[index] as T;
    index += fromRight ? -1 : 1;
    init = false;
  }

  if (fromRight) {
    while (index >= 0) {
      accumulator = iteratee(accumulator as T, array[index], index, array);
      index -= 1;
    }
  } else {
    while (index < length) {
      accumulator = iteratee(accumulator as T, array[index], index, array);
      index += 1;
    }
  }

  return accumulator;
}

function reduceCollection<T>(
  collection: unknown,
  iteratee: ReduceIteratee<T>,
  accumulator: T | undefined,
  initAccum: boolean,
  fromRight: boolean,
): T | undefined {
  if (collection == null) {
    return accumulator;
  }

  if (typeof collection === 'string') {
    return reduceArray([...collection], iteratee, accumulator, initAccum, fromRight);
  }

  if (Array.isArray(collection)) {
    return reduceArray(collection, iteratee, accumulator, initAccum, fromRight);
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    const array = Array.from({ length }, (_, index) => arrayLike[index]);
    return reduceArray(array, iteratee, accumulator, initAccum, fromRight);
  }

  if (typeof collection === 'object') {
    const keys = Object.keys(collection as object);
    const orderedKeys = fromRight ? [...keys].reverse() : keys;
    let init = initAccum;

    for (const key of orderedKeys) {
      const value = (collection as Record<string, unknown>)[key];
      if (init) {
        accumulator = value as T;
        init = false;
        continue;
      }
      accumulator = iteratee(accumulator as T, value, key, collection);
    }
  }

  return accumulator;
}

/**
 * reduce / reduceRight 共享内核，语义对齐 Lodash baseReduce。
 *
 * @internal
 */
export default function baseReduce<T>(
  collection: unknown,
  iteratee: ReduceIteratee<T>,
  accumulator: T | undefined,
  initAccum: boolean,
  fromRight = false,
): T | undefined {
  if (Array.isArray(collection)) {
    return reduceArray(collection, iteratee, accumulator, initAccum, fromRight);
  }
  return reduceCollection(collection, iteratee, accumulator, initAccum, fromRight);
}
