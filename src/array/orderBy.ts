import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';
import { compareAsc } from '../_internal/compareValues';
import isArrayLike from '../_internal/isArrayLike';

interface SortableItem {
  criteria: unknown[];
  index: number;
  value: unknown;
}

function iterateCollection(
  collection: unknown,
  iteratee: (value: unknown, indexOrKey: number | string, collection: unknown) => void,
): void {
  if (collection == null) {
    return;
  }

  if (typeof collection === 'string') {
    const chars = [...collection];
    for (let index = 0; index < chars.length; index++) {
      iteratee(chars[index], index, collection);
    }
    return;
  }

  if (Array.isArray(collection)) {
    for (let index = 0; index < collection.length; index++) {
      iteratee(collection[index], index, collection);
    }
    return;
  }

  if (isArrayLike(collection)) {
    const arrayLike = collection as ArrayLike<unknown>;
    const length = arrayLike.length ?? 0;
    for (let index = 0; index < length; index++) {
      iteratee(arrayLike[index], index, collection);
    }
    return;
  }

  if (typeof collection === 'object') {
    for (const key of Object.keys(collection as object)) {
      iteratee((collection as Record<string, unknown>)[key], key, collection);
    }
  }
}

/**
 * 按 iteratee 与 orders 对 collection 排序并返回新数组。
 *
 * @param collection - 待排序的集合
 * @param iteratees - 排序依据的函数、简写或数组
 * @param orders - 排序方向 `'asc'` 或 `'desc'`，可为数组
 * @returns 排序后的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.orderBy(
 *   [{ user: 'fred', age: 48 }, { user: 'barney', age: 34 }],
 *   ['user', 'age'],
 *   ['asc', 'desc'],
 * );
 * // => [{ user: 'barney', age: 34 }, { user: 'fred', age: 48 }]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function orderBy(
  collection: unknown,
  iteratees: IterateeShorthand | IterateeShorthand[] = baseIteratee(),
  orders: 'asc' | 'desc' | Array<'asc' | 'desc'> = 'asc',
): unknown[] {
  if (collection == null) {
    return [];
  }

  const iterateeList = (Array.isArray(iteratees) ? iteratees : [iteratees]).map((item) =>
    baseIteratee(item),
  );
  const orderList = Array.isArray(orders)
    ? iterateeList.map((_, index) => orders[index] ?? 'asc')
    : iterateeList.map(() => orders);

  const mapped: SortableItem[] = [];
  let sortIndex = 0;

  iterateCollection(collection, (value) => {
    mapped.push({
      criteria: iterateeList.map((iteratee) => iteratee(value, sortIndex, collection)),
      index: sortIndex++,
      value,
    });
  });

  mapped.sort((left, right) => {
    for (let index = 0; index < iterateeList.length; index++) {
      const order = orderList[index] ?? 'asc';
      let compared = compareAsc(left.criteria[index], right.criteria[index]);
      if (order === 'desc') {
        compared = -compared;
      }
      if (compared !== 0) {
        return compared;
      }
    }
    return left.index - right.index;
  });

  return mapped.map((item) => item.value);
}
