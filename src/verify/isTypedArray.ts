const TYPED_ARRAY_TAGS = new Set([
  '[object Int8Array]',
  '[object Uint8Array]',
  '[object Uint8ClampedArray]',
  '[object Int16Array]',
  '[object Uint16Array]',
  '[object Int32Array]',
  '[object Uint32Array]',
  '[object Float32Array]',
  '[object Float64Array]',
  '[object BigInt64Array]',
  '[object BigUint64Array]',
]);

/**
 * 检查 value 是否是 TypedArray 对象（不含 DataView）。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 TypedArray，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isTypedArray(new Uint8Array(8));
 * // => true
 *
 * isTypedArray(new DataView(new ArrayBuffer(8)));
 * // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isTypedArray(value: unknown): value is ArrayBufferView {
  const tag = Object.prototype.toString.call(value);
  return TYPED_ARRAY_TAGS.has(tag);
}
