function toFinite(value: unknown): number {
  const result = Number(value);
  if (result === Infinity || result === -Infinity) {
    return result < 0 ? -Number.MAX_VALUE : Number.MAX_VALUE;
  }
  return result === result ? result : 0;
}

function baseClamp(number: number, lower?: number, upper?: number): number {
  let result = number;
  if (result === result) {
    if (upper !== undefined) {
      result = result <= upper ? result : upper;
    }
    if (lower !== undefined) {
      result = result >= lower ? result : lower;
    }
  }
  return result;
}

/**
 * 将 number 限制在 [lower, upper] 闭区间内。
 *
 * @param number - 待限制的数
 * @param lower - 下界
 * @param upper - 上界
 * @returns 限制后的数
 *
 * @example
 * ```ts
 * zhiaiwanUtils.clamp(-10, -5, 5);
 * // => -5
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function clamp(number: number, lower?: number, upper?: number): number {
  let resolvedLower = lower;
  let resolvedUpper = upper;

  if (resolvedUpper === undefined) {
    resolvedUpper = resolvedLower;
    resolvedLower = undefined;
  }

  if (resolvedUpper !== undefined) {
    resolvedUpper = toFinite(resolvedUpper);
    resolvedUpper = resolvedUpper === resolvedUpper ? resolvedUpper : 0;
  }

  if (resolvedLower !== undefined) {
    resolvedLower = toFinite(resolvedLower);
    resolvedLower = resolvedLower === resolvedLower ? resolvedLower : 0;
  }

  return baseClamp(toFinite(number), resolvedLower, resolvedUpper);
}
