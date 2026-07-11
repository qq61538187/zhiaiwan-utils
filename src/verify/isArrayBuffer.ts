/**
 * 检查 value 是否是 `ArrayBuffer` 对象。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 ArrayBuffer，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isArrayBuffer(new ArrayBuffer(8));
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isArrayBuffer(value: unknown): value is ArrayBuffer {
  return Object.prototype.toString.call(value) === '[object ArrayBuffer]';
}
