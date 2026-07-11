import baseIsEqual, { type EqualCustomizer } from '../_internal/baseIsEqual';

/**
 * 执行深比较，并通过 `customizer` 自定义比较结果。
 * 当 `customizer` 返回 `undefined` 时，回退到默认深比较逻辑。
 *
 * @param value - 要比较的值
 * @param other - 另一个值
 * @param customizer - 自定义比较函数
 * @returns 若相等返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isEqualWith({ a: 1 }, { a: 2 }, (left, right) => {
 *   if (typeof left === 'number' && typeof right === 'number') {
 *     return Math.abs(left - right) <= 1;
 *   }
 * });
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isEqualWith(
  value: unknown,
  other: unknown,
  customizer?: EqualCustomizer,
): boolean {
  return baseIsEqual(value, other, new WeakMap(), { customizer });
}

export type { EqualCustomizer };
