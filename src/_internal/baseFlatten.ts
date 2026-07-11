import isFlattenable from './isFlattenable';

/**
 * 按指定深度展平数组，语义对齐 Lodash baseFlatten。
 *
 * @internal
 */
export default function baseFlatten(
  array: unknown[],
  depth: number,
  result: unknown[] = [],
): unknown[] {
  for (let index = 0; index < array.length; index++) {
    const value = array[index];
    if (depth > 0 && isFlattenable(value)) {
      const nested = value as unknown[];
      if (depth > 1) {
        baseFlatten(nested, depth - 1, result);
      } else {
        for (let nestedIndex = 0; nestedIndex < nested.length; nestedIndex++) {
          result.push(nested[nestedIndex]);
        }
      }
    } else {
      result.push(value);
    }
  }
  return result;
}
