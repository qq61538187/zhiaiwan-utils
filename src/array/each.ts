import forEach from './forEach';

/**
 * `forEach` 的别名，遍历集合元素；iteratee 返回 `false` 时立即停止。
 *
 * @param collection - 待遍历的集合（数组、对象、字符串或类数组）
 * @param iteratee - 每次迭代调用的函数，接收 `(value, index|key, collection)`
 * @returns 原集合
 *
 * @example
 * ```ts
 * zhiaiwanUtils.each([1, 2, 3], (n) => console.log(n));
 * // => [1, 2, 3]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default forEach;
