import isMatch from '../../src/verify/isMatch';

describe('verify/isMatch', () => {
  it('部分属性匹配', () => {
    expect(isMatch({ a: 1, b: 2 }, { b: 2 })).toBe(true);
    expect(isMatch({ a: 1, b: 2 }, { b: 3 })).toBe(false);
  });

  it('嵌套对象匹配', () => {
    expect(isMatch({ a: { x: 1, y: 2 } }, { a: { x: 1 } })).toBe(true);
  });

  it('source 为 null 返回 true', () => {
    expect(isMatch({ a: 1 }, null)).toBe(true);
  });

  it('object 为 null 返回 false', () => {
    expect(isMatch(null, { a: 1 })).toBe(false);
  });

  it('NaN 使用 SameValueZero', () => {
    expect(isMatch({ a: NaN }, { a: NaN })).toBe(true);
  });

  it('嵌套 Date 与 RegExp 按值匹配', () => {
    const date = new Date(1000);
    expect(isMatch({ a: date }, { a: new Date(1000) })).toBe(true);
    expect(isMatch({ a: /abc/gi }, { a: /abc/gi })).toBe(true);
  });

  it('嵌套 Map 按结构匹配', () => {
    expect(isMatch({ a: new Map([['k', 1]]) }, { a: new Map([['k', 1]]) })).toBe(true);
  });
});
