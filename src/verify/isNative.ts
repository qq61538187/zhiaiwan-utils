const NATIVE_CODE = /\{\s*\[native code\]\s*\}$/;

/**
 * 检查 value 是否是原生函数（`toString` 结果为 `[native code]`）。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是原生函数，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isNative(Array.prototype.push);
 * // => true
 *
 * isNative(() => {});
 * // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isNative(value: unknown): boolean {
  return typeof value === 'function' && NATIVE_CODE.test(Function.prototype.toString.call(value));
}
