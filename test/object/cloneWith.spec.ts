import cloneWith from '../../src/object/cloneWith';
import cloneDeepWith from '../../src/object/cloneDeepWith';

describe('object/cloneWith', () => {
  it('customizer 可覆盖浅拷贝结果', () => {
    const source = { a: 1, b: { c: 2 } };
    const copy = cloneWith(source, (value) => {
      if (typeof value === 'number') {
        return value + 10;
      }
    });
    expect(copy).toEqual({ a: 11, b: { c: 2 } });
    expect(copy.b).toBe(source.b);
  });

  it('customizer 返回 undefined 时走默认逻辑', () => {
    const source = { a: [1] };
    const copy = cloneWith(source, () => undefined);
    expect(copy).toEqual(source);
    expect(copy).not.toBe(source);
    expect(copy.a).toBe(source.a);
  });
});

describe('object/cloneDeepWith', () => {
  it('customizer 可覆盖深拷贝结果', () => {
    const source = { a: { b: 1 }, c: 2 };
    const copy = cloneDeepWith(source, (value) => {
      if (typeof value === 'number') {
        return 0;
      }
    });
    expect(copy).toEqual({ a: { b: 0 }, c: 0 });
    expect(copy.a).not.toBe(source.a);
  });

  it('customizer 返回 undefined 时走默认深拷贝', () => {
    const source = { a: { b: 1 } };
    const copy = cloneDeepWith(source, () => undefined);
    expect(copy).toEqual(source);
    expect(copy.a).not.toBe(source.a);
  });
});
