import upperFirst from '../_internal/upperFirst';

/**
 * 首字母大写，其余小写。
 *
 * @param string - 待转换字符串
 * @returns 首字母大写后的字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.capitalize('FRED');
 * // => 'Fred'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default function capitalize(string?: unknown): string {
  return upperFirst(String(string ?? '').toLowerCase());
}
