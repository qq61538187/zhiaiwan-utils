/**
 * 创建一个新数组，按顺序拼接各参数；数组参数会展开一层。
 *
 * @param array - 第一个数组或元素
 * @param values - 后续数组或元素
 * @returns 拼接后的新数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.concat([1], 2, [3], [[4]]);
 * // => [1, 2, 3, [4]]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function concat(array: unknown, ...values: unknown[]): unknown[] {
  const result: unknown[] = [];

  if (Array.isArray(array)) {
    result.push(...array);
  } else if (array !== undefined) {
    result.push(array);
  }

  for (const value of values) {
    if (Array.isArray(value)) {
      result.push(...value);
    } else {
      result.push(value);
    }
  }

  return result;
}
