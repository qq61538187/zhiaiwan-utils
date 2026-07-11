import { parseHexColor } from '../_internal/colorMath';

/**
 * 将十六进制颜色转换为 CSS `rgb(r, g, b)` 字符串。
 *
 * @param hex - 十六进制颜色，支持 `#RGB`、`#RRGGBB` 及不带 `#` 的写法
 * @returns 解析成功返回 `rgb(r, g, b)`；无效输入返回 `null`
 *
 * @example
 * ```ts
 * zhiaiwanUtils.hexToRgb('#f03');
 * // => 'rgb(255, 0, 51)'
 * ```
 *
 * @since 1.0.0
 * @category Color
 */
export default function hexToRgb(hex: string): string | null {
  const rgb = parseHexColor(hex);
  if (!rgb) {
    return null;
  }

  return `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
}
