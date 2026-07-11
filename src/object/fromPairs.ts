/**
 * toPairs 的逆运算，将键值对数组转为对象。
 *
 * @param pairs - 键值对数组
 * @returns 新对象
 *
 * @example
 * ```ts
 * zhiaiwanUtils.fromPairs([['a', 1], ['b', 2]]);
 * // => { a: 1, b: 2 }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function fromPairs(
  pairs: ReadonlyArray<readonly [PropertyKey, unknown]> | null | undefined,
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  if (pairs == null) {
    return result;
  }

  for (const pair of pairs) {
    result[String(pair[0])] = pair[1];
  }

  return result;
}
