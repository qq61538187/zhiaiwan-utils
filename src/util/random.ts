function toFinite(value: unknown): number {
  const result = Number(value);
  if (result === Infinity || result === -Infinity) {
    return result < 0 ? -Number.MAX_VALUE : Number.MAX_VALUE;
  }
  return result === result ? result : 0;
}

function baseRandom(lower: number, upper: number): number {
  return lower + Math.floor(Math.random() * (upper - lower + 1));
}

/**
 * 生成 [lower, upper] 范围内的随机数。
 *
 * @param lower - 下界，默认 0
 * @param upper - 上界，默认 1
 * @param floating - 是否返回浮点数
 * @returns 随机数
 *
 * @example
 * ```ts
 * zhiaiwanUtils.random(0, 5);
 * // => 0 到 5 的整数
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function random(
  lower: number | boolean = 0,
  upper?: number | boolean,
  floating?: boolean,
): number {
  let resolvedLower: number | boolean = lower;
  let resolvedUpper: number | boolean | undefined = upper;
  let resolvedFloating = floating;

  if (typeof resolvedUpper === 'boolean' && resolvedFloating === undefined) {
    resolvedFloating = resolvedUpper;
    resolvedUpper = undefined;
  } else if (typeof resolvedLower === 'boolean' && resolvedFloating === undefined) {
    resolvedFloating = resolvedLower;
    resolvedLower = 0;
    resolvedUpper = 1;
  }

  if (resolvedLower === undefined && resolvedUpper === undefined) {
    resolvedLower = 0;
    resolvedUpper = 1;
  } else {
    resolvedLower = toFinite(resolvedLower);
    if (resolvedUpper === undefined) {
      resolvedUpper = resolvedLower;
      resolvedLower = 0;
    } else {
      resolvedUpper = toFinite(resolvedUpper);
    }
  }

  let lowerBound = resolvedLower as number;
  let upperBound = resolvedUpper as number;

  if (lowerBound > upperBound) {
    const temp = lowerBound;
    lowerBound = upperBound;
    upperBound = temp;
  }

  if (resolvedFloating || lowerBound % 1 || upperBound % 1) {
    const rand = Math.random();
    return Math.min(
      lowerBound +
        rand * (upperBound - lowerBound + Number.parseFloat(`1e-${String(rand).length - 1}`)),
      upperBound,
    );
  }

  return baseRandom(lowerBound, upperBound);
}
