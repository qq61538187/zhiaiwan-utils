import toNumber from './toNumber';

const INFINITY = 1 / 0;
const MAX_FLOAT = Number.MAX_VALUE;

/**
 * 将 value 转为有限数值；`Infinity` 截断为 `Number.MAX_VALUE`，`NaN` 转为 `0`。
 *
 * @param value - 待转换的值
 * @returns 有限数值
 *
 * @example
 * ```ts
 * toFinite('3.2');
 * // => 3.2
 *
 * toFinite(Infinity);
 * // => 1.7976931348623157e+308
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export default function toFinite(value: unknown): number {
  const result = toNumber(value);
  if (result === INFINITY || result === -INFINITY) {
    return result < 0 ? -MAX_FLOAT : MAX_FLOAT;
  }
  return result === result ? result : 0;
}
