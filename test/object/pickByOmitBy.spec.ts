import pickBy from '../../src/object/pickBy';
import omitBy from '../../src/object/omitBy';

describe('object/pickBy', () => {
  it('保留 predicate 为真值的属性', () => {
    expect(pickBy({ a: 1, b: 0, c: 3 }, (value) => Boolean(value))).toEqual({ a: 1, c: 3 });
  });

  it('包含继承的可枚举属性', () => {
    const object = Object.create({ inherited: 1 });
    object.own = 2;
    expect(pickBy(object, (value) => Boolean(value))).toEqual({ own: 2, inherited: 1 });
  });

  it('null 返回空对象', () => {
    expect(pickBy(null as never, Boolean)).toEqual({});
  });
});

describe('object/omitBy', () => {
  it('排除 predicate 为真值的属性', () => {
    expect(omitBy({ a: 1, b: 0, c: 3 }, (value) => Boolean(value))).toEqual({ b: 0 });
  });

  it('包含继承的可枚举属性', () => {
    const object = Object.create({ inherited: 1 });
    object.own = 2;
    expect(omitBy(object, (value) => Boolean(value))).toEqual({});
  });

  it('null 返回空对象', () => {
    expect(omitBy(null as never, Boolean)).toEqual({});
  });
});
