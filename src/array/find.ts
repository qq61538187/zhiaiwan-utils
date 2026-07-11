import { baseFind } from '../_internal/baseFind';

/**
 * 返回集合中第一个满足 `predicate` 的元素。
 *
 * @param collection - 待查找的集合（数组、对象、字符串或类数组）
 * @param predicate - 匹配函数，接收 `(value, index|key, collection)`，默认匹配真值
 * @param fromIndex - 类数组的起始下标
 * @returns 匹配元素，未找到时返回 `undefined`
 *
 * @example
 * ```ts
 * const users = [
 *   { user: 'barney', age: 36, active: true },
 *   { user: 'fred', age: 40, active: false },
 * ];
 *
 * find(users, ({ age }) => age < 40);
 * // => { user: 'barney', age: 36, active: true }
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function find<C>(
  collection: C,
  predicate?: (value: unknown, indexOrKey: number | string, collection: C) => unknown,
  fromIndex = 0,
): unknown {
  return baseFind(collection, predicate, fromIndex, false);
}
