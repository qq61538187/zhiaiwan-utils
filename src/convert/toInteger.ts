import toFinite from './toFinite';

/**
 * 将 value 转为整数（向 0 取整）；`NaN` / 非有限值转为 `0`。
 *
 * @param value - 待转换的值
 * @returns 整数
 *
 * @example
 * ```ts
 * toInteger(3.7);
 * // => 3
 *
 * toInteger('3.7');
 * // => 3
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export default function toInteger(value: unknown): number {
  const result = toFinite(value);
  if (result === 0) {
    return result;
  }
  const remainder = result % 1;
  return remainder ? result - remainder : result;
}
