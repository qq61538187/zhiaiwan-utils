import isNumber from './isNumber';

/**
 * 检查 value 是否为 `NaN`（含 Number 对象包装的 NaN）。
 *
 * @param value - 要检查的值
 * @returns 若 value 为 NaN 返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isNaN(NaN);
 * // => true
 *
 * isNaN('a');
 * // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isNaN(value: unknown): value is number {
  return isNumber(value) && value !== +value;
}
