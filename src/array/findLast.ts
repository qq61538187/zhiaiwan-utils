import { baseFind } from '../_internal/baseFind';

/**
 * 从右往左返回集合中最后一个满足 `predicate` 的元素。
 *
 * @param collection - 待查找的集合（数组、对象、字符串或类数组）
 * @param predicate - 匹配函数，接收 `(value, index|key, collection)`，默认匹配真值
 * @param fromIndex - 类数组的起始下标
 * @returns 匹配元素，未找到时返回 `undefined`
 *
 * @example
 * ```ts
 * findLast([1, 2, 3, 4], (n) => n % 2 === 1);
 * // => 3
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function findLast<C>(
  collection: C,
  predicate?: (value: unknown, indexOrKey: number | string, collection: C) => unknown,
  fromIndex?: number,
): unknown {
  return baseFind(collection, predicate, fromIndex, true);
}
