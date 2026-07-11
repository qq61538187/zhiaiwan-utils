import baseIsMatch, { type MatchCustomizer } from '../_internal/baseIsMatch';

/**
 * 判断 object 是否包含 source 定义的全部属性值，并通过 `customizer` 自定义匹配逻辑。
 * 当 `customizer` 返回 `undefined` 时，回退到默认匹配逻辑。
 *
 * @param object - 被检查的对象
 * @param source - 属性模板
 * @param customizer - 自定义匹配函数
 * @returns 若匹配返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isMatchWith({ a: 1.1 }, { a: 1 }, (left, right) => {
 *   if (typeof left === 'number' && typeof right === 'number') {
 *     return Math.floor(left) === right;
 *   }
 * });
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isMatchWith(
  object: unknown,
  source: unknown,
  customizer?: MatchCustomizer,
): boolean {
  return baseIsMatch(object, source, { customizer });
}

export type { MatchCustomizer };
