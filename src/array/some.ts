import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';
import isArrayLike from '../_internal/isArrayLike';

/**
 * 检查 collection 中是否存在 predicate 为真值的元素。
 *
 * @param collection - 待检查的集合
 * @param predicate - 每次迭代调用的断言函数或简写
 * @returns 若存在匹配元素返回 true，否则返回 false
 *
 * @example
 * ```ts
 * zhiaiwanUtils.some([null, 0, 1], Boolean);
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function some(
  collection: unknown,
  predicate: IterateeShorthand = baseIteratee(),
): boolean {
  const resolvedPredicate = baseIteratee(predicate);

  if (collection == null) {
    return false;
  }

  if (typeof collection === 'string') {
    const chars = [...collection];
    for (let index = 0; index < chars.length; index++) {
      if (resolvedPredicate(chars[index], index, collection)) {
        return true;
      }
    }
    return false;
  }

  if (Array.isArray(collection)) {
    for (let index = 0; index < collection.length; index++) {
      if (resolvedPredicate(collection[index], index, collection)) {
        return true;
      }
    }
    return false;
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    for (let index = 0; index < length; index++) {
      if (resolvedPredicate(arrayLike[index], index, collection)) {
        return true;
      }
    }
    return false;
  }

  if (typeof collection === 'object') {
    for (const key of Object.keys(collection as object)) {
      if (
        resolvedPredicate((collection as Record<string, unknown>)[key], key, collection)
      ) {
        return true;
      }
    }
  }

  return false;
}
