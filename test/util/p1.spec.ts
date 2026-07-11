import defaultTo from '../../src/util/defaultTo';
import size from '../../src/util/size';

describe('util/defaultTo', () => {
  it('null 或 undefined 返回默认值', () => {
    expect(defaultTo(null, 42)).toBe(42);
    expect(defaultTo(undefined, 42)).toBe(42);
  });

  it('其他值原样返回', () => {
    expect(defaultTo(0, 42)).toBe(0);
    expect(defaultTo('', 'default')).toBe('');
  });
});

describe('util/size', () => {
  it('返回数组长度', () => {
    expect(size([1, 2, 3])).toBe(3);
  });

  it('返回对象键数量', () => {
    expect(size({ a: 1, b: 2 })).toBe(2);
  });

  it('返回字符串长度', () => {
    expect(size('abc')).toBe(3);
  });

  it('null 返回 0', () => {
    expect(size(null)).toBe(0);
  });

  it('Map / Set 返回 size', () => {
    expect(size(new Map([['a', 1]]))).toBe(1);
    expect(size(new Set([1, 2]))).toBe(2);
  });
});
