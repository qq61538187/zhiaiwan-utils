import baseClone, { type CloneCustomizer } from '../_internal/baseClone';

/**
 * 递归创建 `value` 的深拷贝，并通过 `customizer` 自定义克隆结果。
 * 当 `customizer` 返回 `undefined` 时，回退到默认深拷贝逻辑。
 *
 * @param value - 要深拷贝的值
 * @param customizer - 自定义克隆函数，签名为 `(value, key?, object?, stack?)`
 * @returns 深拷贝后的新值
 *
 * @example
 * ```ts
 * const copy = zhiaiwanUtils.cloneDeepWith({ a: { b: 1 } }, (val) => {
 *   if (typeof val === 'number') {
 *     return 0;
 *   }
 * });
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function cloneDeepWith<T>(
  value: T,
  customizer?: CloneCustomizer,
): T {
  return baseClone(value, new WeakMap(), { deep: true, customizer });
}

export type { CloneCustomizer };
