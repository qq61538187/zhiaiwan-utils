import isInteger from './isInteger';

const MAX_SAFE_INTEGER = 9007199254740991;
const MIN_SAFE_INTEGER = -9007199254740991;

/**
 * 检查 value 是否是安全整数（在 `Number.MIN_SAFE_INTEGER` 与 `Number.MAX_SAFE_INTEGER` 之间）。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是安全整数，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isSafeInteger(3);
 * // => true
 *
 * isSafeInteger(Number.MAX_SAFE_INTEGER + 1);
 * // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isSafeInteger(value: unknown): value is number {
  return isInteger(value) && value >= MIN_SAFE_INTEGER && value <= MAX_SAFE_INTEGER;
}
