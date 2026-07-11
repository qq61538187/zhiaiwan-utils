import baseClone, { type CloneCustomizer } from '../_internal/baseClone';

/**
 * 创建 `value` 的浅拷贝，并通过 `customizer` 自定义克隆结果。
 * 当 `customizer` 返回 `undefined` 时，回退到默认克隆逻辑。
 *
 * @param value - 要拷贝的值
 * @param customizer - 自定义克隆函数，签名为 `(value, key?, object?, stack?)`
 * @returns 浅拷贝后的新值
 *
 * @example
 * ```ts
 * const copy = zhiaiwanUtils.cloneWith({ a: 1 }, (val) => {
 *   if (typeof val === 'number') {
 *     return val + 1;
 *   }
 * });
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function cloneWith<T>(
  value: T,
  customizer?: CloneCustomizer,
): T {
  return baseClone(value, new WeakMap(), { customizer });
}

export type { CloneCustomizer };
