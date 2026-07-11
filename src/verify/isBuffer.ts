type BufferLike = {
  isBuffer(value: unknown): boolean;
};

/**
 * 检查 value 是否是 Node.js `Buffer` 对象；非 Node 环境恒为 false。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 Buffer，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * // Node.js 环境
 * isBuffer(Buffer.from('abc'));
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isBuffer(value: unknown): boolean {
  const bufferCtor = (globalThis as { Buffer?: BufferLike }).Buffer;
  return typeof bufferCtor !== 'undefined' && bufferCtor.isBuffer(value);
}
