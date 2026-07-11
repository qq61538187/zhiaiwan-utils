/**
 * 检查 value 是否是 `arguments` 对象。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 arguments 对象，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * (function () {
 *   return zhiaiwanUtils.isArguments(arguments);
 * })();
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export { default } from '../_internal/isArguments';
