import baseRange from '../_internal/baseRange';

function toFinite(value: unknown): number {
  const result = Number(value);
  if (result === Infinity || result === -Infinity) {
    return result < 0 ? -Number.MAX_VALUE : Number.MAX_VALUE;
  }
  return result === result ? result : 0;
}

/**
 * 创建从 start 到 end（不含）按 step 递增的数字数组。
 *
 * @param start - 起始值；仅传一个参数时表示 end，start 置 0
 * @param end - 结束值（不含）
 * @param step - 步长，默认 1 或 -1
 * @returns 数字数组
 *
 * @example
 * ```ts
 * zhiaiwanUtils.range(4);
 * // => [0, 1, 2, 3]
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function range(start?: number, end?: number, step?: number): number[] {
  let resolvedStart = toFinite(start);
  let resolvedEnd = end;
  let resolvedStep = step;

  if (resolvedEnd === undefined) {
    resolvedEnd = resolvedStart;
    resolvedStart = 0;
  } else {
    resolvedEnd = toFinite(resolvedEnd);
  }

  resolvedStep =
    resolvedStep === undefined ? (resolvedStart < resolvedEnd ? 1 : -1) : toFinite(resolvedStep);

  return baseRange(resolvedStart, resolvedEnd, resolvedStep, false);
}
