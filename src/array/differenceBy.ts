import baseDifference from '../_internal/baseDifference';
import baseIteratee, { type IterateeShorthand } from '../_internal/baseIteratee';
import isArrayLikeObject from '../_internal/isArrayLikeObject';

function flattenValueArrays(values: unknown[]): unknown[] {
  const result: unknown[] = [];
  for (const value of values) {
    if (isArrayLikeObject(value)) {
      const arrayLike = value as ArrayLike<unknown>;
      const length = arrayLike.length ?? 0;
      for (let index = 0; index < length; index++) {
        result.push(arrayLike[index]);
      }
    }
  }
  return result;
}

/**
 * 类似 difference，但按 iteratee 返回值比较排除项。
 *
 * @param array - 待处理的数组
 * @param values - 要排除的数组（可传多个），最后一项可为 iteratee
 * @param iteratee - 比较依据的函数或简写
 * @returns 差集数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.differenceBy([2.1, 1.2], [2.3, 3.4], Math.floor);
 * // => [1.2]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function differenceBy(
  array: unknown[],
  ...args: unknown[]
): unknown[] {
  if (!isArrayLikeObject(array)) {
    return [];
  }

  let iteratee: IterateeShorthand = baseIteratee();
  let valueGroups = args as unknown[];

  const last = valueGroups[valueGroups.length - 1];
  if (!isArrayLikeObject(last)) {
    iteratee = last as IterateeShorthand;
    valueGroups = valueGroups.slice(0, -1);
  }

  const resolvedIteratee = baseIteratee(iteratee);
  const mapper = (value: unknown) => resolvedIteratee(value, 0, array);

  return baseDifference(array, flattenValueArrays(valueGroups as unknown[][]), mapper);
}
