import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';
import isArrayLike from '../_internal/isArrayLike';

/**
 * 检查 collection 中是否所有元素均满足 predicate。
 *
 * @param collection - 待检查的集合
 * @param predicate - 每次迭代调用的断言函数或简写
 * @returns 若全部通过返回 true；空集合返回 true
 *
 * @example
 * ```ts
 * zhiaiwanUtils.every([true, 1, null, 'yes'], Boolean);
 * // => false
 *
 * zhiaiwanUtils.every([], Boolean);
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function every(
  collection: unknown,
  predicate: IterateeShorthand = baseIteratee(),
): boolean {
  const resolvedPredicate = baseIteratee(predicate);

  if (collection == null) {
    return true;
  }

  if (typeof collection === 'string') {
    const chars = [...collection];
    for (let index = 0; index < chars.length; index++) {
      if (!resolvedPredicate(chars[index], index, collection)) {
        return false;
      }
    }
    return true;
  }

  if (Array.isArray(collection)) {
    for (let index = 0; index < collection.length; index++) {
      if (!resolvedPredicate(collection[index], index, collection)) {
        return false;
      }
    }
    return true;
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    for (let index = 0; index < length; index++) {
      if (!resolvedPredicate(arrayLike[index], index, collection)) {
        return false;
      }
    }
    return true;
  }

  if (typeof collection === 'object') {
    for (const key of Object.keys(collection as object)) {
      if (
        !resolvedPredicate((collection as Record<string, unknown>)[key], key, collection)
      ) {
        return false;
      }
    }
  }

  return true;
}
