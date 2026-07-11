import upperFirstInternal from '../_internal/upperFirst';

/**
 * 将字符串首字符转换为大写。
 *
 * @param string - 待转换字符串
 * @returns 首字符大写后的字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.upperFirst('fred');
 * // => 'Fred'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default function upperFirst(string?: unknown): string {
  return upperFirstInternal(String(string ?? ''));
}
