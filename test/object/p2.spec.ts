import defaultsDeep from '../../src/object/defaultsDeep';
import keys from '../../src/object/keys';
import values from '../../src/object/values';

describe('object/defaultsDeep', () => {
  it('仅填充 undefined 的嵌套属性', () => {
    const object = { a: { b: 2 } };
    const result = defaultsDeep(object, { a: { b: 3, c: 5 }, d: 4 });
    expect(result).toEqual({ a: { b: 2, c: 5 }, d: 4 });
    expect(result).toBe(object);
  });

  it('数组按索引填充 undefined', () => {
    const object = [undefined, 2] as unknown[];
    defaultsDeep(object, [1, 3, 4]);
    expect(object).toEqual([1, 2, 4]);
  });

  it('object 为 null 时创建新对象', () => {
    expect(defaultsDeep(null as never, { a: { b: 1 } })).toEqual({ a: { b: 1 } });
  });

  it('null 值不会被覆盖', () => {
    const object = { a: null };
    defaultsDeep(object, { a: 1 });
    expect(object).toEqual({ a: null });
  });
});

describe('object/keys', () => {
  it('返回对象键名', () => {
    expect(keys({ a: 1, b: 2 })).toEqual(['a', 'b']);
  });

  it('数组返回下标字符串', () => {
    expect(keys([1, 2, 3])).toEqual(['0', '1', '2']);
  });

  it('null 返回空数组', () => {
    expect(keys(null)).toEqual([]);
  });
});

describe('object/values', () => {
  it('返回对象值', () => {
    expect(values({ a: 1, b: 2 })).toEqual([1, 2]);
  });

  it('数组返回值副本', () => {
    const array = [1, 2, 3];
    expect(values(array)).toEqual([1, 2, 3]);
    expect(values(array)).not.toBe(array);
  });

  it('null 返回空数组', () => {
    expect(values(null)).toEqual([]);
  });
});
