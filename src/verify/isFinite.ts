import isNumber from './isNumber';

/**
 * 检查 value 是否为有限数值（非 `NaN`、`Infinity`、`-Infinity`）。
 *
 * @param value - 要检查的值
 * @returns 若 value 为有限数返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isFinite(3);
 * // => true
 *
 * isFinite(Infinity);
 * // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isFinite(value: unknown): value is number {
  return isNumber(value) && Number.isFinite(value);
}
