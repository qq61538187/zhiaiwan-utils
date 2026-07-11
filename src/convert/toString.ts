/**
 * 将 value 转为字符串；`null` / `undefined` 转为 `''`。
 *
 * @param value - 待转换的值
 * @returns 字符串
 *
 * @example
 * ```ts
 * toString(null);
 * // => ''
 *
 * toString(-0);
 * // => '-0'
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export default function toString(value: unknown): string {
  if (value == null) {
    return '';
  }
  if (typeof value === 'string') {
    return value;
  }
  if (typeof value === 'symbol') {
    return Symbol.prototype.toString.call(value);
  }
  const result = String(value);
  return result === '0' && 1 / (value as number) === -Infinity ? '-0' : result;
}
