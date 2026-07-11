import baseIteratee, { type IterateeShorthand } from './baseIteratee';
import { compareAsc } from './compareValues';
import isArrayLike from './isArrayLike';

/**
 * 按 iteratee 返回值查找最大或最小元素。
 *
 * @internal
 */
export default function baseExtremumBy(
  collection: unknown,
  iteratee: IterateeShorthand,
  preferMax: boolean,
): unknown {
  const resolvedIteratee = baseIteratee(iteratee);
  let result: unknown;
  let computedResult: unknown;

  const compare = (value: unknown, indexOrKey: number | string, coll: unknown): void => {
    const computed = resolvedIteratee(value, indexOrKey, coll);
    if (computedResult === undefined) {
      result = value;
      computedResult = computed;
      return;
    }
    const compared = compareAsc(computed, computedResult);
    if (preferMax ? compared > 0 : compared < 0) {
      result = value;
      computedResult = computed;
    }
  };

  if (collection == null) {
    return undefined;
  }

  if (typeof collection === 'string') {
    const chars = [...collection];
    for (let index = 0; index < chars.length; index++) {
      compare(chars[index], index, collection);
    }
    return result;
  }

  if (Array.isArray(collection)) {
    for (let index = 0; index < collection.length; index++) {
      compare(collection[index], index, collection);
    }
    return result;
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    for (let index = 0; index < length; index++) {
      compare(arrayLike[index], index, collection);
    }
    return result;
  }

  if (typeof collection === 'object') {
    for (const key of Object.keys(collection as object)) {
      compare((collection as Record<string, unknown>)[key], key, collection);
    }
  }

  return result;
}
