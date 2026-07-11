import isSafeInteger from '../../src/verify/isSafeInteger';

describe('verify/isSafeInteger', () => {
  it('识别安全整数', () => {
    expect(isSafeInteger(3)).toBe(true);
    expect(isSafeInteger(Number.MAX_SAFE_INTEGER)).toBe(true);
    expect(isSafeInteger(Number.MIN_SAFE_INTEGER)).toBe(true);
  });

  it('拒绝非安全整数', () => {
    expect(isSafeInteger(Number.MAX_SAFE_INTEGER + 1)).toBe(false);
    expect(isSafeInteger(3.14)).toBe(false);
    expect(isSafeInteger('3')).toBe(false);
  });
});
