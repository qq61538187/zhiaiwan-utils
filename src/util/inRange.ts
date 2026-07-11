function toFinite(value: unknown): number {
  const result = Number(value);
  if (result === Infinity || result === -Infinity) {
    return result < 0 ? -Number.MAX_VALUE : Number.MAX_VALUE;
  }
  return result === result ? result : 0;
}

/**
 * 检查 number 是否位于 [start, end) 区间内。
 *
 * @param number - 待检查的值
 * @param start - 区间起点；仅传两参时表示 end，start 置 0
 * @param end - 区间终点（不含）
 * @returns 是否在区间内
 *
 * @example
 * ```ts
 * zhiaiwanUtils.inRange(3, 2, 4);
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function inRange(number: number, start?: number, end?: number): boolean {
  let resolvedStart = toFinite(start);
  let resolvedEnd = end;

  if (resolvedEnd === undefined) {
    resolvedEnd = resolvedStart;
    resolvedStart = 0;
  } else {
    resolvedEnd = toFinite(resolvedEnd);
  }

  const resolvedNumber = Number(number);
  return (
    resolvedNumber >= Math.min(resolvedStart, resolvedEnd) &&
    resolvedNumber < Math.max(resolvedStart, resolvedEnd)
  );
}
