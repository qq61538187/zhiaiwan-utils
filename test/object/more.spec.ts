import get from '../../src/object/get';
import has from '../../src/object/has';

describe('object/get', () => {
  const obj = { a: [{ b: { c: 3 } }] };

  it('按字符串路径取值', () => {
    expect(get(obj, 'a[0].b.c')).toBe(3);
  });

  it('按数组路径取值', () => {
    expect(get(obj, ['a', '0', 'b', 'c'])).toBe(3);
  });

  it('路径不存在返回默认值', () => {
    expect(get(obj, 'a.b.c', 'default')).toBe('default');
    expect(get(obj, 'x.y.z')).toBeUndefined();
  });
});

describe('object/has', () => {
  const obj = { a: { b: 2 } };

  it('检测路径是否存在', () => {
    expect(has(obj, 'a.b')).toBe(true);
    expect(has(obj, 'a.c')).toBe(false);
    expect(has(obj, ['a', 'b'])).toBe(true);
    expect(has(obj, '')).toBe(false);
  });

  it('不检测继承属性', () => {
    const inherited = Object.create({ inherited: 1 });
    expect(has(inherited, 'inherited')).toBe(false);
  });

  it('检测数组路径', () => {
    const arrObj = { a: [{ b: 1 }] };
    expect(has(arrObj, 'a[0].b')).toBe(true);
    expect(has(arrObj, 'a[1].b')).toBe(false);
  });
});
