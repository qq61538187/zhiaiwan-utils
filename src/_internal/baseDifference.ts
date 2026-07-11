/**
 * difference / without / differenceBy 共享内核。
 *
 * @internal
 */
export default function baseDifference(
  array: unknown[],
  values: unknown[],
  iteratee?: (value: unknown) => unknown,
): unknown[] {
  if (!array.length) {
    return [];
  }

  const mappedValues = iteratee ? values.map(iteratee) : values;
  const result: unknown[] = [];

  outer: for (const value of array) {
    const computed = iteratee ? iteratee(value) : value;
    for (const excluded of mappedValues) {
      if (Object.is(excluded, computed)) {
        continue outer;
      }
    }
    result.push(value);
  }

  return result;
}
