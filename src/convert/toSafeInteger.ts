import toInteger from './toInteger';

const MIN_SAFE_INTEGER = Number.MIN_SAFE_INTEGER;
const MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;

/**
 * 将 value 转为安全整数，超出范围时截断到边界值。
 *
 * @param value - 待转换的值
 * @returns 安全整数
 *
 * @example
 * ```ts
 * toSafeInteger('3');
 * // => 3
 *
 * toSafeInteger(Number.MAX_SAFE_INTEGER + 1);
 * // => 9007199254740991
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export default function toSafeInteger(value: unknown): number {
  const result = toInteger(value);
  if (result >= MIN_SAFE_INTEGER && result <= MAX_SAFE_INTEGER) {
    return result;
  }
  return result < 0 ? MIN_SAFE_INTEGER : MAX_SAFE_INTEGER;
}
