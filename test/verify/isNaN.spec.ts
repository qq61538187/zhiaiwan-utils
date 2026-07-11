import isNaN from '../../src/verify/isNaN';

describe('verify/isNaN', () => {
  it('识别 NaN', () => {
    expect(isNaN(NaN)).toBe(true);
    expect(isNaN(Number('a'))).toBe(true);
  });

  it('非 NaN 数值返回 false', () => {
    expect(isNaN(1)).toBe(false);
    expect(isNaN(Infinity)).toBe(false);
  });

  it('非数值返回 false', () => {
    expect(isNaN('a')).toBe(false);
    expect(isNaN(null)).toBe(false);
  });
});
