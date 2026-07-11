import deburr from '../_internal/deburr';
import upperFirst from '../_internal/upperFirst';
import words from '../_internal/words';

/**
 * 将字符串转换为 camelCase。
 *
 * @param string - 待转换的字符串
 * @returns camelCase 字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.camelCase('Foo Bar');
 * // => 'fooBar'
 *
 * zhiaiwanUtils.camelCase('__FOO_BAR__');
 * // => 'fooBar'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default function camelCase(string?: unknown): string {
  const input = String(string ?? '');
  if (!input) {
    return '';
  }

  return words(deburr(input).replace(/['\u2019]/g, '')).reduce((result, word, index) => {
    const lower = word.toLowerCase();
    return result + (index ? upperFirst(lower) : lower);
  }, '');
}
