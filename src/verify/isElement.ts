import isObjectLike from './isObjectLike';

/**
 * 检查 value 是否是 DOM Element 节点（`nodeType === 1`）。
 *
 * @param value - 要检查的值
 * @returns 如果 value 是 DOM 元素，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * // 浏览器环境
 * isElement(document.body);
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isElement(value: unknown): value is Element {
  return isObjectLike(value) && (value as Node).nodeType === 1;
}
