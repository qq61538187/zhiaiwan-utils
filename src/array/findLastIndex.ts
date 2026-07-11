import { baseFindIndex, type MatchPredicate } from '../_internal/baseFind';

/**
 * 从右往左返回数组中最后一个满足 `predicate` 的下标。
 *
 * @param array - 待查找的数组或类数组
 * @param predicate - 匹配函数，接收 `(value, index, array)`，默认匹配真值
 * @param fromIndex - 起始下标
 * @returns 匹配下标，未找到时返回 `-1`
 *
 * @example
 * ```ts
 * findLastIndex([1, 2, 3, 4], (n) => n % 2 === 1);
 * // => 2
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function findLastIndex<T>(
  array: T,
  predicate?: (value: unknown, index: number, array: T) => unknown,
  fromIndex?: number,
): number {
  return baseFindIndex(array, predicate as MatchPredicate<T> | undefined, fromIndex, true);
}
