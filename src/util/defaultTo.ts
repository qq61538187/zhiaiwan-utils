/**
 * 若 value 为 `null` 或 `undefined`，返回 defaultValue，否则返回 value。
 *
 * @param value - 待检查的值
 * @param defaultValue - 默认值
 * @returns value 或 defaultValue
 *
 * @example
 * ```ts
 * zhiaiwanUtils.defaultTo(null, 42);
 * // => 42
 *
 * zhiaiwanUtils.defaultTo(undefined, 42);
 * // => 42
 *
 * zhiaiwanUtils.defaultTo(0, 42);
 * // => 0
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function defaultTo<T>(value: T | null | undefined, defaultValue: T): T {
  return value == null ? defaultValue : value;
}
