import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';
import isArrayLike from '../_internal/isArrayLike';

/**
 * 根据 iteratee 返回值对 collection 分组，返回键为分组值、值为元素数组的对象。
 *
 * @param collection - 待分组的集合
 * @param iteratee - 分组依据的函数或简写
 * @returns 分组结果
 *
 * @example
 * ```ts
 * zhiaiwanUtils.groupBy([6.1, 4.2, 6.3], Math.floor);
 * // => { '4': [4.2], '6': [6.1, 6.3] }
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function groupBy(
  collection: unknown,
  iteratee: IterateeShorthand = baseIteratee(),
): Record<string, unknown[]> {
  const resolvedIteratee = baseIteratee(iteratee);
  const result: Record<string, unknown[]> = {};

  const append = (value: unknown, indexOrKey: number | string, coll: unknown): void => {
    const key = resolvedIteratee(value, indexOrKey, coll) as PropertyKey;
    const buckets = result as Record<PropertyKey, unknown[]>;
    if (!Object.prototype.hasOwnProperty.call(buckets, key)) {
      buckets[key] = [];
    }
    buckets[key].push(value);
  };

  if (collection == null) {
    return result;
  }

  if (typeof collection === 'string') {
    const chars = [...collection];
    for (let index = 0; index < chars.length; index++) {
      append(chars[index], index, collection);
    }
    return result;
  }

  if (Array.isArray(collection)) {
    for (let index = 0; index < collection.length; index++) {
      append(collection[index], index, collection);
    }
    return result;
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    for (let index = 0; index < length; index++) {
      append(arrayLike[index], index, collection);
    }
    return result;
  }

  if (typeof collection === 'object') {
    for (const key of Object.keys(collection as object)) {
      append((collection as Record<string, unknown>)[key], key, collection);
    }
  }

  return result;
}
