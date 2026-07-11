/**
 * 检查 value 是否是一个函数。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是函数，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isFunction(() => {}); // => true
 * isFunction(/abc/);    // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
// eslint-disable-next-line @typescript-eslint/ban-types
export default function isFunction(value: unknown): value is Function {
  return typeof value === 'function';
}
