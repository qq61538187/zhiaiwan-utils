/**
 * 检查 value 是否是 Error、EvalError、RangeError、ReferenceError、SyntaxError、
 * TypeError 或 URIError 对象。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是错误对象，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isError(new Error());     // => true
 * isError(new TypeError()); // => true
 * isError('Error');         // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isError(value: unknown): value is Error {
  return Object.prototype.toString.call(value) === '[object Error]' || value instanceof Error;
}
