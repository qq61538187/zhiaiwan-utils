import isArrayLike from '../../src/verify/isArrayLike';

describe('verify/isArrayLike', () => {
  it('数组为真', () => {
    expect(isArrayLike([1, 2, 3])).toBe(true);
  });

  it('字符串为真', () => {
    expect(isArrayLike('abc')).toBe(true);
  });

  it('含 length 的对象为真', () => {
    expect(isArrayLike({ length: 0 })).toBe(true);
  });

  it('函数为假', () => {
    expect(isArrayLike(() => {})).toBe(false);
  });

  it('null 为假', () => {
    expect(isArrayLike(null)).toBe(false);
  });
});
