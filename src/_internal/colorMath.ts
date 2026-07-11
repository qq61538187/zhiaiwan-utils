export const HEX_COLOR_RE = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function isHexColor(color: string): boolean {
  return HEX_COLOR_RE.test(color.trim());
}

export function expandHexShorthand(hex: string): string {
  const withHash = hex.startsWith('#') ? hex : `#${hex}`;
  if (withHash.length === 4) {
    return `#${withHash[1]}${withHash[1]}${withHash[2]}${withHash[2]}${withHash[3]}${withHash[3]}`;
  }
  return withHash;
}

export function parseHexColor(hex: string): { r: number; g: number; b: number } | null {
  const trimmed = hex.trim();
  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;
  if (!isHexColor(withHash)) {
    return null;
  }
  const expanded = expandHexShorthand(withHash);
  return {
    r: parseInt(expanded.slice(1, 3), 16),
    g: parseInt(expanded.slice(3, 5), 16),
    b: parseInt(expanded.slice(5, 7), 16),
  };
}

export function clampRgbComponent(value: number): number {
  return Math.max(0, Math.min(255, Math.round(value)));
}

export function formatRgbString(r: number, g: number, b: number): string {
  return `rgb(${clampRgbComponent(r)}, ${clampRgbComponent(g)}, ${clampRgbComponent(b)})`;
}

export function rgbComponentsToHex(r: number, g: number, b: number): string {
  const red = clampRgbComponent(r).toString(16).padStart(2, '0');
  const green = clampRgbComponent(g).toString(16).padStart(2, '0');
  const blue = clampRgbComponent(b).toString(16).padStart(2, '0');
  return `#${red}${green}${blue}`.toUpperCase();
}

/** Element Plus 主题色向白色混合 */
export function tintHexColor(hex: string, tint: number): string | null {
  const rgb = parseHexColor(hex);
  if (!rgb) {
    return null;
  }
  const mixChannel = (channel: number) =>
    clampRgbComponent(channel + Math.round(tint * (255 - channel)));
  return rgbComponentsToHex(mixChannel(rgb.r), mixChannel(rgb.g), mixChannel(rgb.b));
}

/** 两色按百分比混合，返回 rgb(r, g, b) 字符串 */
export function mixHexColorsToRgb(
  primary: string,
  target: string,
  amountPercent: number,
): string | null {
  const from = parseHexColor(primary);
  const to = parseHexColor(target);
  if (!from || !to) {
    return null;
  }
  const ratio = amountPercent / 100;
  const mixChannel = (a: number, b: number) => clampRgbComponent((b - a) * ratio + a);
  return formatRgbString(
    mixChannel(from.r, to.r),
    mixChannel(from.g, to.g),
    mixChannel(from.b, to.b),
  );
}
