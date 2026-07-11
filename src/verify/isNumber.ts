/**
 * 检查 value 是否是原始数值或 Number 对象。
 *
 * 注意：`NaN` 也会返回 true，与 lodash 行为一致。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是数值，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isNumber(3);      // => true
 * isNumber(NaN);    // => true
 * isNumber('3');    // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isNumber(value: unknown): value is number {
  return typeof value === 'number' || Object.prototype.toString.call(value) === '[object Number]';
}
