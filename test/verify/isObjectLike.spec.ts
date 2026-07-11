import isObjectLike from '../../src/verify/isObjectLike';

describe('verify/isObjectLike', () => {
  it('对象与数组返回 true', () => {
    expect(isObjectLike({})).toBe(true);
    expect(isObjectLike([1, 2])).toBe(true);
  });

  it('null 与函数返回 false', () => {
    expect(isObjectLike(null)).toBe(false);
    expect(isObjectLike(() => {})).toBe(false);
  });

  it('基本类型返回 false', () => {
    expect(isObjectLike(1)).toBe(false);
    expect(isObjectLike('a')).toBe(false);
  });
});
