/**
 * 检查 value 是否是一个整数（仅原始 number，不含 Number 对象）。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是整数，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isInteger(3);    // => true
 * isInteger(3.14); // => false
 * isInteger('3');  // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isInteger(value: unknown): value is number {
  return typeof value === 'number' && value === value && value % 1 === 0;
}
