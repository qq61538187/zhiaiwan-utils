import baseSum from '../_internal/baseSum';

/**
 * 计算 array 数值的平均值。
 *
 * @param array - 待计算的数组
 * @returns 平均值；空数组返回 NaN
 *
 * @example
 * ```ts
 * zhiaiwanUtils.mean([4, 2, 8, 6]);
 * // => 5
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function mean(array: unknown[]): number {
  const length = array?.length ?? 0;
  return length ? baseSum(array) / length : Number.NaN;
}
