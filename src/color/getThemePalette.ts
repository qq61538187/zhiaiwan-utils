import {
  formatRgbString,
  mixHexColorsToRgb,
  parseHexColor,
  rgbComponentsToHex,
  tintHexColor,
} from '../_internal/colorMath';

const DARK_TARGET = '#141414';

export interface ThemePalette {
  /** 主色，#RRGGBB 大写 */
  primary: string;
  /** light-1 ~ light-9，rgb(r, g, b) 字符串 */
  light: string[];
  /** dark-1 ~ dark-9，rgb(r, g, b) 字符串 */
  dark: string[];
}

/**
 * 根据单个主色生成 Element Plus 风格的主题色板（primary + light/dark 各 9 档）。
 *
 * @param primaryColor - 十六进制主色，支持 `#RGB`、`#RRGGBB` 及不带 `#` 的写法
 * @returns 色板对象；无效输入返回 `null`
 *
 * @example
 * ```ts
 * zhiaiwanUtils.getThemePalette('#405189');
 * // => {
 * //   primary: '#405189',
 * //   light: ['rgb(83, 98, 149)', ...],
 * //   dark: ['rgb(60, 75, 125)', ...],
 * // }
 * ```
 *
 * @since 1.0.0
 * @category Color
 */
export default function getThemePalette(primaryColor: string): ThemePalette | null {
  const parsed = parseHexColor(primaryColor);
  if (!parsed) {
    return null;
  }

  const primary = rgbComponentsToHex(parsed.r, parsed.g, parsed.b);

  const light: string[] = [];
  for (let i = 1; i <= 9; i++) {
    const tinted = tintHexColor(primary, Number((i / 10).toFixed(2)));
    if (!tinted) {
      return null;
    }
    const rgb = parseHexColor(tinted);
    if (!rgb) {
      return null;
    }
    light.push(formatRgbString(rgb.r, rgb.g, rgb.b));
  }

  const dark: string[] = [];
  for (let i = 1; i <= 9; i++) {
    const mixed = mixHexColorsToRgb(primary, DARK_TARGET, i * 10);
    if (!mixed) {
      return null;
    }
    dark.push(mixed);
  }

  return {
    primary,
    light,
    dark,
  };
}
