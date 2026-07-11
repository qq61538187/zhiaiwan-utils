import baseForEach from '../_internal/baseForEach';

/**
 * 遍历集合元素；iteratee 返回 `false` 时立即停止。
 *
 * @param collection - 待遍历的集合（数组、对象、字符串或类数组）
 * @param iteratee - 每次迭代调用的函数，接收 `(value, index|key, collection)`
 * @returns 原集合
 *
 * @example
 * ```ts
 * forEach([1, 2, 3], (n) => {
 *   if (n === 2) return false;
 *   console.log(n);
 * });
 * // 输出 1
 *
 * forEach({ a: 1, b: 2 }, (value, key) => console.log(key, value));
 * // => { a: 1, b: 2 }
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function forEach<C>(
  collection: C,
  iteratee: (value: unknown, indexOrKey: number | string, collection: C) => unknown,
): C {
  return baseForEach(collection, iteratee, false);
}
