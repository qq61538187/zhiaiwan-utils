import baseExtremum from '../_internal/baseExtremum';

/**
 * 计算 array 中的最大值。
 *
 * @param array - 待计算的数组
 * @returns 最大值；空数组返回 undefined
 *
 * @example
 * ```ts
 * zhiaiwanUtils.max([4, 2, 8, 6]);
 * // => 8
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function max(array: unknown[]): unknown {
  return array?.length ? baseExtremum(array, undefined, true) : undefined;
}
