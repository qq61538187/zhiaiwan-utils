import pick from '../../src/object/pick';
import omit from '../../src/object/omit';
import merge from '../../src/object/merge';
import mergeWith from '../../src/object/mergeWith';

describe('object/pick', () => {
  const obj = { a: 1, b: 2, c: 3 };

  it('选取指定属性', () => {
    expect(pick(obj, 'a', 'c')).toEqual({ a: 1, c: 3 });
    expect(pick(obj, ['a', 'b'])).toEqual({ a: 1, b: 2 });
  });

  it('仅复制自有属性', () => {
    const inherited = Object.create({ inherited: 1 });
    inherited.a = 1;
    expect(pick(inherited, 'inherited', 'a')).toEqual({ a: 1 });
  });

  it('null 或 undefined 返回空对象', () => {
    expect(pick(null as never, 'a')).toEqual({});
    expect(pick(undefined as never, 'a')).toEqual({});
  });

  it('支持嵌套路径', () => {
    const obj = { a: { b: 1, c: 2 }, d: 3 };
    expect(pick(obj, 'a.b', 'd')).toEqual({ a: { b: 1 }, d: 3 });
    expect(pick(obj, 'a.b')).toEqual({ a: { b: 1 } });
  });

  it('包含 undefined 值', () => {
    const obj = { a: undefined, b: { c: undefined } };
    expect(pick(obj, 'a', 'b.c')).toEqual({ a: undefined, b: { c: undefined } });
  });
});

describe('object/omit', () => {
  const obj = { a: 1, b: 2, c: 3 };

  it('排除指定属性', () => {
    expect(omit(obj, 'a', 'c')).toEqual({ b: 2 });
    expect(omit(obj, ['b'])).toEqual({ a: 1, c: 3 });
  });

  it('null 或 undefined 返回空对象', () => {
    expect(omit(null as never, 'a')).toEqual({});
    expect(omit(undefined as never, 'a')).toEqual({});
  });

  it('支持嵌套路径且不修改原对象', () => {
    const obj = { a: { b: 1, c: 2 }, d: 3 };
    const result = omit(obj, 'a.b');
    expect(result).toEqual({ a: { c: 2 }, d: 3 });
    expect(obj).toEqual({ a: { b: 1, c: 2 }, d: 3 });
  });
});

describe('object/merge', () => {
  it('浅层合并对象', () => {
    const object = { a: 1 };
    const result = merge(object, { b: 2 });
    expect(result).toEqual({ a: 1, b: 2 });
    expect(result).toBe(object);
  });

  it('深层合并普通对象', () => {
    const object = { a: { x: 1, y: 2 }, b: { z: 3 } };
    merge(object, { a: { y: 4, w: 5 }, b: { q: 6 } });
    expect(object).toEqual({ a: { x: 1, y: 4, w: 5 }, b: { z: 3, q: 6 } });
  });

  it('按索引合并数组', () => {
    const object = { a: [{ b: 2 }, { d: 4 }] };
    merge(object, { a: [{ c: 3 }, { e: 5 }] });
    expect(object).toEqual({ a: [{ b: 2, c: 3 }, { d: 4, e: 5 }] });
  });

  it('undefined 不覆盖已有值', () => {
    const object = { a: 1, b: { c: 2 } };
    merge(object, { a: undefined, b: { d: undefined, e: 3 } });
    expect(object).toEqual({ a: 1, b: { c: 2, e: 3 } });
  });

  it('object 为 null 时创建新对象', () => {
    const result = merge(null as never, { a: 1 }, { b: 2 });
    expect(result).toEqual({ a: 1, b: 2 });
  });

  it('支持向非纯对象合并', () => {
    class Foo {
      a = 1;
    }
    const object = new Foo() as Foo & { b?: number };
    merge(object, { b: 2 });
    expect(object.a).toBe(1);
    expect(object.b).toBe(2);
  });

  it('Date 等特殊对象按值覆盖', () => {
    const date = new Date('2020-01-01T00:00:00.000Z');
    const object = { a: date };
    const other = { a: new Date('2021-01-01T00:00:00.000Z') };
    merge(object, other);
    expect(object.a).toEqual(other.a);
  });
});

describe('object/mergeWith', () => {
  it('支持 customizer 定制合并', () => {
    const object = { users: ['a'] };
    mergeWith(object, { users: ['b'] }, (objValue: unknown, srcValue: unknown) => {
      if (Array.isArray(objValue) && Array.isArray(srcValue)) {
        return objValue.concat(srcValue);
      }
      return undefined;
    });
    expect(object).toEqual({ users: ['a', 'b'] });
  });

  it('customizer 返回 undefined 时回退默认合并', () => {
    const object = { a: { x: 1 } };
    mergeWith(object, { a: { y: 2 } }, () => undefined);
    expect(object).toEqual({ a: { x: 1, y: 2 } });
  });
});
