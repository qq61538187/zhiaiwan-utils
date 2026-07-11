import baseForEach from '../_internal/baseForEach';

/**
 * 从右向左遍历集合元素；iteratee 返回 `false` 时立即停止。
 *
 * @param collection - 待遍历的集合（数组、对象、字符串或类数组）
 * @param iteratee - 每次迭代调用的函数，接收 `(value, index|key, collection)`
 * @returns 原集合
 *
 * @example
 * ```ts
 * forEachRight([1, 2, 3], (n) => console.log(n));
 * // 输出 3, 2, 1
 *
 * forEachRight({ a: 1, b: 2 }, (value, key) => console.log(key, value));
 * // 输出 b 2, a 1
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function forEachRight<C>(
  collection: C,
  iteratee: (value: unknown, indexOrKey: number | string, collection: C) => unknown,
): C {
  return baseForEach(collection, iteratee, true);
}
