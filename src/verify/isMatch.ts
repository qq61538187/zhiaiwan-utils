import baseIsMatch from '../_internal/baseIsMatch';

/**
 * 判断 object 是否包含 source 定义的全部属性值（部分匹配）。
 * 嵌套对象、`Date`、`RegExp`、`Map`、`Set` 等按值递归匹配。
 *
 * @param object - 被检查的对象
 * @param source - 属性模板
 * @returns 若匹配返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isMatch({ a: 1, b: 2 }, { b: 2 });
 * // => true
 *
 * isMatch({ a: { x: 1 } }, { a: { x: 1 } });
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isMatch(object: unknown, source: unknown): boolean {
  return baseIsMatch(object, source);
}
