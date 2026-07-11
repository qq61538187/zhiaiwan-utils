import createCompounder from '../_internal/createCompounder';

/**
 * 将字符串转换为 snake_case。
 *
 * @param string - 待转换的字符串
 * @returns snake_case 字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.snakeCase('Foo Bar');
 * // => 'foo_bar'
 *
 * zhiaiwanUtils.snakeCase('fooBar');
 * // => 'foo_bar'
 * ```
 *
 * @since 1.0.0
 * @category String
 */
export default createCompounder((result, word, index) => {
  return result + (index ? '_' : '') + word.toLowerCase();
});
