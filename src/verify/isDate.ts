/**
 * 检查 value 是否是一个 Date 对象。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 Date 对象，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isDate(new Date()); // => true
 * isDate('2026-01-01'); // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isDate(value: unknown): value is Date {
  return Object.prototype.toString.call(value) === '[object Date]';
}
