import identity from './identity';
import { compareAsc } from './compareValues';

function isComparable(value: unknown): boolean {
  return value != null && typeof value !== 'symbol';
}

/**
 * min / max 共享内核，对齐 Lodash baseExtremum。
 *
 * @internal
 */
export default function baseExtremum(
  array: unknown[],
  iteratee: (value: unknown) => unknown = identity,
  preferMax: boolean,
): unknown {
  let result: unknown;
  let computedResult: unknown;

  for (const value of array) {
    const current = iteratee(value);
    const shouldUpdate =
      current != null &&
      (computedResult === undefined
        ? isComparable(current)
        : preferMax
          ? compareAsc(current, computedResult) > 0
          : compareAsc(current, computedResult) < 0);

    if (shouldUpdate) {
      result = value;
      computedResult = current;
    }
  }

  return result;
}
