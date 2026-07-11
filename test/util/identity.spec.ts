import identity from '../../src/util/identity';

describe('util/identity', () => {
  it('返回第一个参数', () => {
    expect(identity(42)).toBe(42);
    expect(identity(null)).toBe(null);
  });
});
