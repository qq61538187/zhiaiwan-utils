/**
 * 检查 value 是否是一个 RegExp 对象。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是正则对象，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isRegExp(/abc/);   // => true
 * isRegExp('/abc/'); // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isRegExp(value: unknown): value is RegExp {
  return Object.prototype.toString.call(value) === '[object RegExp]';
}
