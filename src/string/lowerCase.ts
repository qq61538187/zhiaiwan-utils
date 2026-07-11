import createCompounder from '../_internal/createCompounder';

/**
 * 将字符串按单词拆分为空格分隔的小写形式。
 *
 * @param string - 待转换字符串
 * @returns 小写空格分隔字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.lowerCase('--Foo-Bar--');
 * // => 'foo bar'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default createCompounder((result, word, index) => {
  return result + (index ? ' ' : '') + word.toLowerCase();
});
