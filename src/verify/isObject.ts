/**
 * 检查 value 是否为语言意义上的 Object（如数组、函数、对象、正则、`new Number(0)` 等）。
 * `null` 返回 false。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是对象，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isObject({});        // => true
 * isObject([1, 2, 3]); // => true
 * isObject(() => {});  // => true
 * isObject(null);      // => false
 * isObject(1);         // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isObject(value: unknown): value is object {
  const type = typeof value;
  return value != null && (type === 'object' || type === 'function');
}
