import isArrayLikeInternal from '../_internal/isArrayLike';

/**
 * 检查 value 是否为类数组（含 `length` 且非函数）。
 *
 * @param value - 要检查的值
 * @returns 若为类数组返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isArrayLike([1, 2, 3]);
 * // => true
 *
 * isArrayLike('abc');
 * // => true
 *
 * isArrayLike({ length: 0 });
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isArrayLike(value: unknown): value is { length: number } {
  return isArrayLikeInternal(value);
}
