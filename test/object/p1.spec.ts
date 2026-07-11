import unset from '../../src/object/unset';
import defaults from '../../src/object/defaults';
import assign from '../../src/object/assign';

describe('object/unset', () => {
  it('按路径删除属性', () => {
    const obj = { a: [{ b: 2 }, { b: 3 }] };
    expect(unset(obj, 'a[0].b')).toBe(true);
    expect(obj).toEqual({ a: [{}, { b: 3 }] });
  });

  it('删除顶层属性', () => {
    const obj = { a: 1, b: 2 };
    expect(unset(obj, 'a')).toBe(true);
    expect(obj).toEqual({ b: 2 });
  });

  it('路径不存在时返回 true', () => {
    const obj = { a: 1 };
    expect(unset(obj, 'b')).toBe(true);
  });

  it('路径无法到达时返回 false', () => {
    const obj = { a: 1 };
    expect(unset(obj, 'a.b.c')).toBe(false);
  });

  it('数组下标删除保留空洞', () => {
    const arr = [1, 2, 3];
    expect(unset(arr, '1')).toBe(true);
    expect(arr.length).toBe(3);
    expect(arr[0]).toBe(1);
    expect(arr[1]).toBeUndefined();
    expect(1 in arr).toBe(false);
    expect(arr[2]).toBe(3);
  });
});

describe('object/defaults', () => {
  it('仅填充 undefined 属性', () => {
    const object = { a: 1 };
    const result = defaults(object, { b: 2 }, { a: 3, b: 4 });
    expect(result).toEqual({ a: 1, b: 2 });
    expect(result).toBe(object);
  });

  it('object 为 null 时创建新对象', () => {
    expect(defaults(null as never, { a: 1 })).toEqual({ a: 1 });
  });

  it('null 值不会被覆盖', () => {
    const object = { a: null };
    defaults(object, { a: 1 });
    expect(object).toEqual({ a: null });
  });
});

describe('object/assign', () => {
  it('浅合并 sources 到 object', () => {
    const object = { a: 1 };
    const result = assign(object, { b: 2 }, { b: 3, c: 4 });
    expect(result).toEqual({ a: 1, b: 3, c: 4 });
    expect(result).toBe(object);
  });

  it('object 为 null 时创建新对象', () => {
    expect(assign(null as never, { a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 });
  });
});
