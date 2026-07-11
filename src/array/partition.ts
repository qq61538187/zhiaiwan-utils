import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';
import isArrayLike from '../_internal/isArrayLike';

/**
 * 根据 predicate 将 collection 拆分为 `[匹配项, 未匹配项]` 两个数组。
 *
 * @param collection - 待拆分的集合
 * @param predicate - 每次迭代调用的断言函数或简写
 * @returns 二元组 `[truthy, falsy]`
 *
 * @example
 * ```ts
 * zhiaiwanUtils.partition([1, 2, 3, 4], (n) => n % 2);
 * // => [[1, 3], [2, 4]]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function partition(
  collection: unknown,
  predicate: IterateeShorthand = baseIteratee(),
): [unknown[], unknown[]] {
  const resolvedPredicate = baseIteratee(predicate);
  const truthy: unknown[] = [];
  const falsy: unknown[] = [];

  const append = (value: unknown, indexOrKey: number | string, coll: unknown): void => {
    if (resolvedPredicate(value, indexOrKey, coll)) {
      truthy.push(value);
    } else {
      falsy.push(value);
    }
  };

  if (collection == null) {
    return [truthy, falsy];
  }

  if (typeof collection === 'string') {
    const chars = [...collection];
    for (let index = 0; index < chars.length; index++) {
      append(chars[index], index, collection);
    }
    return [truthy, falsy];
  }

  if (Array.isArray(collection)) {
    for (let index = 0; index < collection.length; index++) {
      append(collection[index], index, collection);
    }
    return [truthy, falsy];
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    for (let index = 0; index < length; index++) {
      append(arrayLike[index], index, collection);
    }
    return [truthy, falsy];
  }

  if (typeof collection === 'object') {
    for (const key of Object.keys(collection as object)) {
      append((collection as Record<string, unknown>)[key], key, collection);
    }
  }

  return [truthy, falsy];
}
