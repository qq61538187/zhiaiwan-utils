import toInteger from './toInteger';

const MAX_ARRAY_LENGTH = 4294967295;

/**
 * 将 value 转为合法类数组长度（`0` 到 `2^32 - 1`）。
 *
 * @param value - 待转换的值
 * @returns 合法长度
 *
 * @example
 * ```ts
 * toLength(3.7);
 * // => 3
 *
 * toLength(-1);
 * // => 0
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export default function toLength(value: unknown): number {
  const result = toInteger(value);
  return result < 0 ? 0 : Math.min(result, MAX_ARRAY_LENGTH);
}
