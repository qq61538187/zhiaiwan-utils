import coerceToString from '../_internal/coerceToString';
import toInteger from '../_internal/toInteger';

/**
 * 检查字符串是否以 target 结尾。
 *
 * @param value - 待检查的字符串
 * @param target - 要匹配的后缀
 * @param position - 检索结束位置，默认为字符串长度
 * @returns 若匹配返回 true，否则返回 false
 *
 * @example
 * ```ts
 * zhiaiwanUtils.endsWith('abc', 'c');
 * // => true
 *
 * zhiaiwanUtils.endsWith('abc', 'b');
 * // => false
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default function endsWith(value: unknown, target: unknown, position?: number): boolean {
  const string = coerceToString(value);
  const search = coerceToString(target);
  const normalizedPosition =
    position === undefined
      ? string.length
      : Math.max(0, Math.min(toInteger(position), string.length));
  return string.endsWith(search, normalizedPosition);
}
