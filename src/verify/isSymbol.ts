/**
 * 检查 value 是否是一个 Symbol。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 Symbol，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isSymbol(Symbol.iterator); // => true
 * isSymbol('abc');           // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isSymbol(value: unknown): value is symbol {
  return typeof value === 'symbol' || Object.prototype.toString.call(value) === '[object Symbol]';
}
