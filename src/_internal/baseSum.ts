import identity from './identity';

/**
 * 按 iteratee 返回值累加，跳过 `undefined`；使用 `+` 做 Lodash 式 coercion。
 *
 * @internal
 */
export default function baseSum(
  array: unknown[] | null | undefined,
  iteratee: (value: unknown, index: number, collection: unknown[]) => unknown = identity,
): number {
  if (array == null || array.length === 0) {
    return 0;
  }

  let result: number | undefined;

  for (let index = 0; index < array.length; index++) {
    const current = iteratee(array[index], index, array);
    if (current === undefined) {
      continue;
    }
    const numeric = current as number;
    result = result === undefined ? numeric : result + numeric;
  }

  return result ?? 0;
}
