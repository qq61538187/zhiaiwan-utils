import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';
import isArrayLike from '../_internal/isArrayLike';

/**
 * 根据 iteratee 返回值将 collection 转为键值对象，同键保留最后一个元素。
 *
 * @param collection - 待转换的集合
 * @param iteratee - 生成键名的函数或简写
 * @returns 键值映射对象
 *
 * @example
 * ```ts
 * zhiaiwanUtils.keyBy(
 *   [
 *     { dir: 'left', code: 97 },
 *     { dir: 'right', code: 100 },
 *   ],
 *   'dir',
 * );
 * // => { left: { dir: 'left', code: 97 }, right: { dir: 'right', code: 100 } }
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function keyBy(
  collection: unknown,
  iteratee: IterateeShorthand = baseIteratee(),
): Record<string, unknown> {
  const resolvedIteratee = baseIteratee(iteratee);
  const result: Record<string, unknown> = {};

  const assign = (value: unknown, indexOrKey: number | string, coll: unknown): void => {
    const key = resolvedIteratee(value, indexOrKey, coll) as PropertyKey;
    const buckets = result as Record<PropertyKey, unknown>;
    if (key === '__proto__') {
      Object.defineProperty(buckets, key, {
        configurable: true,
        enumerable: true,
        value,
        writable: true,
      });
      return;
    }
    buckets[key] = value;
  };

  if (collection == null) {
    return result;
  }

  if (typeof collection === 'string') {
    const chars = [...collection];
    for (let index = 0; index < chars.length; index++) {
      assign(chars[index], index, collection);
    }
    return result;
  }

  if (Array.isArray(collection)) {
    for (let index = 0; index < collection.length; index++) {
      assign(collection[index], index, collection);
    }
    return result;
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    for (let index = 0; index < length; index++) {
      assign(arrayLike[index], index, collection);
    }
    return result;
  }

  if (typeof collection === 'object') {
    for (const key of Object.keys(collection as object)) {
      assign((collection as Record<string, unknown>)[key], key, collection);
    }
  }

  return result;
}
