function arrayIncludes(array: unknown[], value: unknown): boolean {
  for (const item of array) {
    if (Object.is(item, value)) {
      return true;
    }
  }
  return false;
}

/**
 * 创建各数组按 SameValueZero 取交集后的新数组，保留首次出现顺序。
 *
 * @param arrays - 一个或多个数组
 * @returns 交集数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.intersection([2, 1], [2, 3]);
 * // => [2]
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function intersection(...arrays: unknown[][]): unknown[] {
  if (!arrays.length) {
    return [];
  }

  const first = arrays[0];
  if (!Array.isArray(first)) {
    return [];
  }

  const rest = arrays.slice(1).filter(Array.isArray);
  if (!rest.length) {
    return [...first];
  }

  const seen = new Set<unknown>();
  const result: unknown[] = [];

  for (const value of first) {
    if (seen.has(value)) {
      continue;
    }
    if (rest.every((array) => arrayIncludes(array, value))) {
      result.push(value);
      seen.add(value);
    }
  }

  return result;
}
