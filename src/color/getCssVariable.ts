/**
 * 读取元素上的 CSS 自定义属性（变量）值。
 *
 * @param element - DOM 元素；浏览器环境默认 `document.body`
 * @param property - CSS 变量名，如 `--primary-color`
 * @param fallback - 无法读取时的回退值
 * @returns 变量值或回退值
 *
 * @example
 * ```ts
 * zhiaiwanUtils.getCssVariable(document.body, '--primary-color', '#3370FF');
 * // => '#3370FF'
 * ```
 *
 * @since 1.0.0
 * @category Color
 */
export default function getCssVariable(
  element?: Element | null,
  property = '--ed-color-primary',
  fallback = '#3370FF',
): string {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return fallback;
  }

  const target = element ?? document.body;
  if (!target) {
    return fallback;
  }

  const value = window.getComputedStyle(target).getPropertyValue(property).trim();
  return value || fallback;
}
