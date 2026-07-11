import isMatchWith from '../../src/verify/isMatchWith';

describe('verify/isMatchWith', () => {
  it('customizer 可覆盖匹配结果', () => {
    const customizer = (left: unknown, right: unknown) => {
      if (typeof left === 'number' && typeof right === 'number') {
        return Math.floor(left) === right;
      }
    };
    expect(isMatchWith({ a: 1.9 }, { a: 1 }, customizer)).toBe(true);
    expect(isMatchWith({ a: 2.9 }, { a: 1 }, customizer)).toBe(false);
  });

  it('customizer 返回 undefined 时走默认逻辑', () => {
    expect(isMatchWith({ a: 1 }, { a: 1 }, () => undefined)).toBe(true);
    expect(isMatchWith({ a: 1 }, { a: 2 }, () => undefined)).toBe(false);
  });
});
