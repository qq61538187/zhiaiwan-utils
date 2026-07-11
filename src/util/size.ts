import isArrayLike from '../_internal/isArrayLike';

/**
 * 返回 collection 的长度；Map / Set 返回 size，对象返回自有可枚举键数量。
 *
 * @param collection - 待检查的集合
 * @returns 集合长度
 *
 * @example
 * ```ts
 * zhiaiwanUtils.size([1, 2, 3]);
 * // => 3
 *
 * zhiaiwanUtils.size({ a: 1, b: 2 });
 * // => 2
 *
 * zhiaiwanUtils.size('abc');
 * // => 3
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function size(collection: unknown): number {
  if (collection == null) {
    return 0;
  }

  if (typeof collection === 'string' || Array.isArray(collection)) {
    return collection.length;
  }

  if (isArrayLike(collection)) {
    return (collection as ArrayLike<unknown>).length ?? 0;
  }

  if (collection instanceof Map || collection instanceof Set) {
    return collection.size;
  }

  if (typeof collection === 'object') {
    return Object.keys(collection as object).length;
  }

  return 0;
}
