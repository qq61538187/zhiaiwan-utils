import rgbToHex from './rgbToHex';

const RGBA_REGEX =
  /^(rgb|rgba)\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*(\d+(?:\.\d+)?)\s*)?\)$/i;

/**
 * 将 `rgb()` / `rgba()` 字符串转换为十六进制颜色。
 *
 * @param rgbString - CSS rgb/rgba 字符串
 * @returns 转换成功返回 `#RRGGBB` 或 `#RRGGBBAA`；无法解析时返回 `null`
 *
 * @example
 * ```ts
 * zhiaiwanUtils.rgbStringToHex('rgb(255, 0, 51)');
 * // => '#FF0033'
 * ```
 *
 * @since 1.0.0
 * @category Color
 */
export default function rgbStringToHex(rgbString: string): string | null {
  const match = rgbString.trim().match(RGBA_REGEX);
  if (!match) {
    return null;
  }

  const r = parseInt(match[2], 10);
  const g = parseInt(match[3], 10);
  const b = parseInt(match[4], 10);
  const alpha = match[5] !== undefined ? parseFloat(match[5]) : undefined;
  const hex = rgbToHex(r, g, b);

  if (alpha === undefined) {
    return hex;
  }

  const alphaHex = Math.round(Math.max(0, Math.min(1, alpha)) * 255)
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();

  return `${hex}${alphaHex}`;
}
