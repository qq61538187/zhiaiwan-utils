import createCompounder from '../_internal/createCompounder';

/**
 * 将字符串转换为 kebab-case。
 *
 * @param string - 待转换的字符串
 * @returns kebab-case 字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.kebabCase('Foo Bar');
 * // => 'foo-bar'
 *
 * zhiaiwanUtils.kebabCase('fooBar');
 * // => 'foo-bar'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default createCompounder((result, word, index) => {
  return result + (index ? '-' : '') + word.toLowerCase();
});
