import { baseFindKey, type MatchPredicate } from '../_internal/baseFind';

/**
 * 从右往左返回对象中最后一个满足 `predicate` 的键名。
 *
 * @param object - 待查找的对象
 * @param predicate - 匹配函数，接收 `(value, key, object)`，默认匹配真值
 * @returns 匹配键名，未找到时返回 `undefined`
 *
 * @example
 * ```ts
 * findLastKey({ a: 1, b: 2, c: 3 }, (value) => value < 3);
 * // => 'b'
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function findLastKey<T extends object>(
  object: T | null | undefined,
  predicate?: (value: unknown, key: string, object: T) => unknown,
): string | undefined {
  if (object == null) {
    return undefined;
  }
  return baseFindKey(object, predicate as MatchPredicate<T> | undefined, true);
}
