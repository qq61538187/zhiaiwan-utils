/**
 * 检查 value 是否是普通对象（由 `{}` 或 `new Object()` 创建，或原型为 null）。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是普通对象，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isPlainObject({ a: 1 });      // => true
 * isPlainObject(Object.create(null)); // => true
 * isPlainObject([1, 2, 3]);     // => false
 * isPlainObject(new Date());    // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export { default } from '../_internal/isPlainObject';
