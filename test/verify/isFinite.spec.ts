import isFinite from '../../src/verify/isFinite';

describe('verify/isFinite', () => {
  it('识别有限数', () => {
    expect(isFinite(3)).toBe(true);
    expect(isFinite(0)).toBe(true);
  });

  it('Infinity 与 NaN 返回 false', () => {
    expect(isFinite(Infinity)).toBe(false);
    expect(isFinite(NaN)).toBe(false);
  });

  it('非数值返回 false', () => {
    expect(isFinite('3')).toBe(false);
    expect(isFinite(null)).toBe(false);
  });
});
