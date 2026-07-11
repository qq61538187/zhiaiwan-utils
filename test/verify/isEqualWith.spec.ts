import isEqualWith from '../../src/verify/isEqualWith';

describe('verify/isEqualWith', () => {
  it('customizer 可覆盖比较结果', () => {
    const customizer = (left: unknown, right: unknown) => {
      if (typeof left === 'number' && typeof right === 'number') {
        return Math.abs(left - right) <= 1;
      }
    };
    expect(isEqualWith({ a: 1 }, { a: 2 }, customizer)).toBe(true);
    expect(isEqualWith({ a: 1 }, { a: 4 }, customizer)).toBe(false);
  });

  it('customizer 返回 undefined 时走默认逻辑', () => {
    expect(isEqualWith({ a: 1 }, { a: 1 }, () => undefined)).toBe(true);
    expect(isEqualWith({ a: 1 }, { a: 2 }, () => undefined)).toBe(false);
  });
});
