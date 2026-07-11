/**
 * 检查 value 是否是合法类数组长度（`0` 到 `Number.MAX_SAFE_INTEGER` 的整数）。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是合法长度，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isLength(3);
 * // => true
 *
 * isLength(-1);
 * // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export { default } from '../_internal/isLength';
