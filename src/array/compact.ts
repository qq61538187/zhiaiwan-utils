/**
 * 移除数组中所有假值（`false`、`null`、`0`、`""`、`undefined`、`NaN`）。
 *
 * @param array - 待处理的数组
 * @returns 过滤后的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.compact([0, 1, false, 2, '', 3]);
 * // => [1, 2, 3]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function compact(array: unknown): unknown[] {
  if (array == null) {
    return [];
  }

  const length = (array as { length?: number }).length ?? 0;
  const result: unknown[] = [];
  const source = array as ArrayLike<unknown>;

  for (let index = 0; index < length; index++) {
    const value = source[index];
    if (value) {
      result.push(value);
    }
  }

  return result;
}
