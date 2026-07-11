/**
 * 内部辅助：将值转为字符串，语义对齐 convert/toString。
 *
 * @internal
 */
export default function coerceToString(value: unknown): string {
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
