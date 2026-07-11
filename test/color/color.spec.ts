import rgbToHex from '../../src/color/rgbToHex';
import hexToRgb from '../../src/color/hexToRgb';
import rgbStringToHex from '../../src/color/rgbStringToHex';
import getCssVariable from '../../src/color/getCssVariable';

import getThemePalette from '../../src/color/getThemePalette';

describe('color', () => {
  describe('rgbToHex', () => {
    it('converts rgb to uppercase hex', () => {
      expect(rgbToHex(255, 0, 51)).toBe('#FF0033');
    });

    it('clamps out-of-range channels', () => {
      expect(rgbToHex(300, -10, 128)).toBe('#FF0080');
    });
  });

  describe('hexToRgb', () => {
    it('converts 6-digit hex', () => {
      expect(hexToRgb('#ff0033')).toBe('rgb(255, 0, 51)');
    });

    it('expands 3-digit shorthand', () => {
      expect(hexToRgb('#f03')).toBe('rgb(255, 0, 51)');
    });

    it('accepts hex without hash prefix', () => {
      expect(hexToRgb('336699')).toBe('rgb(51, 102, 153)');
    });

    it('returns null for invalid input', () => {
      expect(hexToRgb('not-a-color')).toBeNull();
    });
  });

  describe('rgbStringToHex', () => {
    it('parses rgb string', () => {
      expect(rgbStringToHex('rgb(255, 0, 51)')).toBe('#FF0033');
    });

    it('parses rgba string with alpha', () => {
      expect(rgbStringToHex('rgba(255, 0, 51, 0.5)')).toBe('#FF003380');
    });

    it('returns null for unsupported format', () => {
      expect(rgbStringToHex('#FF0033')).toBeNull();
    });
  });

  describe('getCssVariable', () => {
    it('returns fallback outside browser', () => {
      expect(getCssVariable(null, '--primary', '#123456')).toBe('#123456');
    });
  });

  describe('getThemePalette', () => {
    it('generates element-plus style palette', () => {
      const palette = getThemePalette('#405189');
      expect(palette).not.toBeNull();
      expect(palette!.primary).toBe('#405189');
      expect(palette!.light).toHaveLength(9);
      expect(palette!.dark).toHaveLength(9);
      expect(palette!.light[0]).toBe('rgb(83, 98, 149)');
      expect(palette!.dark[0]).toBe('rgb(60, 75, 125)');
    });

    it('accepts 3-digit shorthand', () => {
      const palette = getThemePalette('#f03');
      expect(palette!.primary).toBe('#FF0033');
      expect(palette!.light[0]).toBe('rgb(255, 26, 71)');
    });

    it('returns null for invalid input', () => {
      expect(getThemePalette('invalid')).toBeNull();
    });
  });
});
