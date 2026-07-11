import toInteger from '../_internal/toInteger';
import identity from '../_internal/identity';

const MAX_SAFE_INTEGER = 9007199254740991;
const MAX_ARRAY_LENGTH = 4294967295;

/**
 * 调用 iteratee n 次并收集结果。
 *
 * @param n - 调用次数
 * @param iteratee - 每次调用函数，接收 index
 * @returns 结果数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.times(3, String);
 * // => ['0', '1', '2']
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function times(
  n?: number,
  iteratee: (index: number) => unknown = identity,
): unknown[] {
  const resolved = toInteger(n);
  if (resolved < 1 || resolved > MAX_SAFE_INTEGER) {
    return [];
  }

  const length = Math.min(resolved, MAX_ARRAY_LENGTH);
  const result = new Array<unknown>(length);

  for (let index = 0; index < length; index++) {
    result[index] = iteratee(index);
  }

  for (let index = MAX_ARRAY_LENGTH; index < resolved; index++) {
    iteratee(index);
  }

  return result;
}
