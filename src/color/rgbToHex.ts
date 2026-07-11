import { rgbComponentsToHex } from '../_internal/colorMath';

/**
 * 将 RGB 分量转换为 `#RRGGBB` 十六进制颜色字符串。
 *
 * @param r - 红色分量（0–255）
 * @param g - 绿色分量（0–255）
 * @param b - 蓝色分量（0–255）
 * @returns 大写十六进制颜色，如 `#FF0033`
 *
 * @example
 * ```ts
 * zhiaiwanUtils.rgbToHex(255, 0, 51);
 * // => '#FF0033'
 * ```
 *
 * @since 1.0.0
 * @category Color
 */
export default function rgbToHex(r: number, g: number, b: number): string {
  return rgbComponentsToHex(r, g, b);
}
