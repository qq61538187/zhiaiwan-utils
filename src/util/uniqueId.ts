let idCounter = 0;

/**
 * 生成递增的唯一 ID 字符串，可选前缀 prefix。
 *
 * @param prefix - 可选前缀，null/undefined 视为空字符串
 * @returns 唯一 ID 字符串
 *
 * @example
 * ```ts
 * zhiaiwanUtils.uniqueId();
 * // => '1'
 *
 * zhiaiwanUtils.uniqueId('contact_');
 * // => 'contact_2'
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function uniqueId(prefix?: string | null): string {
  const id = ++idCounter;
  return `${prefix == null ? '' : String(prefix)}${id}`;
}
