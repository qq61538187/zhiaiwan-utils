import coerceToString from '../_internal/coerceToString';
import toInteger from '../_internal/toInteger';

/**
 * 检查字符串是否以 target 开头。
 *
 * @param value - 待检查的字符串
 * @param target - 要匹配的前缀
 * @param position - 开始匹配的位置，默认为 0
 * @returns 若匹配返回 true，否则返回 false
 *
 * @example
 * ```ts
 * zhiaiwanUtils.startsWith('abc', 'a');
 * // => true
 *
 * zhiaiwanUtils.startsWith('abc', 'b');
 * // => false
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default function startsWith(value: unknown, target: unknown, position = 0): boolean {
  const string = coerceToString(value);
  const search = coerceToString(target);
  const normalizedPosition = Math.max(0, Math.min(toInteger(position), string.length));
  return string.startsWith(search, normalizedPosition);
}
