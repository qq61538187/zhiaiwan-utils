const NAN = 0 / 0;

const RE_IS_BAD_HEX = /^[-+]0x[0-9a-f]+$/i;
const RE_IS_BINARY = /^0b[01]+$/i;
const RE_IS_OCTAL = /^0o[0-7]+$/i;

/**
 * 将 value 转为数值，对齐 Lodash `toNumber` 的解析规则。
 *
 * @param value - 待转换的值
 * @returns 转换后的数值
 *
 * @example
 * ```ts
 * toNumber('3.2');
 * // => 3.2
 *
 * toNumber('0b101');
 * // => 5
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export default function toNumber(value: unknown): number {
  if (typeof value === 'number') {
    return value;
  }
  if (typeof value === 'symbol') {
    return NAN;
  }
  if (value != null && typeof value === 'object') {
    const other =
      typeof (value as { valueOf?: () => unknown }).valueOf === 'function'
        ? (value as { valueOf: () => unknown }).valueOf()
        : value;
    value = typeof other === 'object' && other !== null ? String(other) : other;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed === '') {
      return trimmed.length ? NAN : 0;
    }
    if (RE_IS_BAD_HEX.test(trimmed)) {
      return NAN;
    }
    if (RE_IS_BINARY.test(trimmed)) {
      return parseInt(trimmed.slice(2), 2);
    }
    if (RE_IS_OCTAL.test(trimmed)) {
      return parseInt(trimmed.slice(2), 8);
    }
  }
  return Number(value);
}
