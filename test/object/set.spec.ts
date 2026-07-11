import set from '../../src/object/set';

describe('object/set', () => {
  it('设置嵌套路径', () => {
    const obj = { a: [{ b: 2 }] };
    set(obj, 'a[0].b', 3);
    expect(obj).toEqual({ a: [{ b: 3 }] });
  });

  it('支持数组形式路径', () => {
    const obj = { a: { b: 1 } };
    set(obj, ['a', 'b'], 2);
    expect(obj.a.b).toBe(2);
  });

  it('自动创建中间对象', () => {
    const result = set({} as Record<string, unknown>, 'a.b.c', 4);
    expect(result).toEqual({ a: { b: { c: 4 } } });
  });

  it('数字下标自动创建数组', () => {
    const result = set({} as Record<string, unknown>, 'a[0].b', 3);
    expect(result).toEqual({ a: [{ b: 3 }] });
    expect(Array.isArray((result as { a: unknown[] }).a)).toBe(true);
  });

  it('支持稀疏数组下标', () => {
    const result = set({} as Record<string, unknown>, 'a[2]', 1);
    expect(result).toEqual({ a: [, , 1] });
  });

  it('object 为 null 时创建并返回新对象', () => {
    const result = set(null as unknown as object, 'a.b', 1);
    expect(result).toEqual({ a: { b: 1 } });
  });

  it('空路径原样返回', () => {
    const obj = { a: 1 };
    expect(set(obj, '', 2)).toBe(obj);
  });
});
