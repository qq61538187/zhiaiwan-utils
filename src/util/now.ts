/**
 * 返回当前时间的毫秒时间戳，等效于 `Date.now()`。
 *
 * @returns 毫秒时间戳
 *
 * @example
 * ```ts
 * zhiaiwanUtils.now();
 * // => 1700000000000
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function now(): number {
  return Date.now();
}
