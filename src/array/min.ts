import baseExtremum from '../_internal/baseExtremum';

/**
 * 计算 array 中的最小值。
 *
 * @param array - 待计算的数组
 * @returns 最小值；空数组返回 undefined
 *
 * @example
 * ```ts
 * zhiaiwanUtils.min([4, 2, 8, 6]);
 * // => 2
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function min(array: unknown[]): unknown {
  return array?.length ? baseExtremum(array, undefined, false) : undefined;
}
