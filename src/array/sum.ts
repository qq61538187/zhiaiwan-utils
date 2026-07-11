import baseSum from '../_internal/baseSum';

/**
 * 对 array 中的值求和（使用 `+` 做 Lodash 式数值 coercion）。
 *
 * @param array - 待求和的数组
 * @returns 总和
 *
 * @example
 * ```ts
 * zhiaiwanUtils.sum([4, 2, 8, 6]);
 * // => 20
 * ```
 *
 * @since 1.0.0
 * @category Array
 */
export default function sum(array: unknown[] | null | undefined): number {
  return baseSum(array);
}
