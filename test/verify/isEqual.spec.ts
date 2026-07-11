import isEqual from '../../src/verify/isEqual';

describe('verify/isEqual', () => {
  it('原始值使用 SameValueZero', () => {
    expect(isEqual(1, 1)).toBe(true);
    expect(isEqual(NaN, NaN)).toBe(true);
    expect(isEqual(+0, -0)).toBe(false);
    expect(isEqual(1, 2)).toBe(false);
  });

  it('深比较对象与数组', () => {
    expect(isEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })).toBe(true);
    expect(isEqual({ a: 1 }, { a: 2 })).toBe(false);
  });

  it('比较 Date 与 RegExp', () => {
    expect(isEqual(new Date(1000), new Date(1000))).toBe(true);
    expect(isEqual(/a/gi, /a/gi)).toBe(true);
    expect(isEqual(/a/g, /a/i)).toBe(false);
  });

  it('比较 Map 与 Set', () => {
    expect(isEqual(new Map([['k', 1]]), new Map([['k', 1]]))).toBe(true);
    expect(isEqual(new Set([1, 2]), new Set([2, 1]))).toBe(true);
    expect(isEqual(new Set([1]), new Set([2]))).toBe(false);
  });

  it('处理循环引用', () => {
    const a: Record<string, unknown> = { x: 1 };
    const b: Record<string, unknown> = { x: 1 };
    a.self = a;
    b.self = b;
    expect(isEqual(a, b)).toBe(true);
  });

  it('null 与 undefined 不相等', () => {
    expect(isEqual(null, undefined)).toBe(false);
  });

  it('比较 ArrayBuffer 与 TypedArray', () => {
    const buffer = new ArrayBuffer(2);
    new Uint8Array(buffer).set([1, 2]);
    const other = new ArrayBuffer(2);
    new Uint8Array(other).set([1, 2]);
    expect(isEqual(buffer, other)).toBe(true);

    const view = new Uint8Array([1, 2, 3]);
    expect(isEqual(view, new Uint8Array([1, 2, 3]))).toBe(true);
    expect(isEqual(view, new Uint8Array([1, 2, 4]))).toBe(false);
  });

  it('比较包装对象', () => {
    expect(isEqual(Object(1), Object(1))).toBe(true);
    expect(isEqual(Object('a'), Object('b'))).toBe(false);
  });
});
