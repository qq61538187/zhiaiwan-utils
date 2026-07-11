import mapValues from '../../src/object/mapValues';
import mapKeys from '../../src/object/mapKeys';
import invert from '../../src/object/invert';
import fromPairs from '../../src/object/fromPairs';
import forOwn from '../../src/object/forOwn';
import forIn from '../../src/object/forIn';
import update from '../../src/object/update';
import updateWith from '../../src/object/updateWith';

describe('object/mapValues', () => {
  it('映射值', () => {
    expect(mapValues({ a: 1, b: 2 }, (n) => (n as number) * 3)).toEqual({ a: 3, b: 6 });
  });
});

describe('object/mapKeys', () => {
  it('映射键', () => {
    expect(mapKeys({ a: 1, b: 2 }, (_v, key) => `${key}${key}`)).toEqual({ aa: 1, bb: 2 });
  });
});

describe('object/invert', () => {
  it('反转键值，后者覆盖', () => {
    expect(invert({ a: 1, b: 2, c: 1 })).toEqual({ '1': 'c', '2': 'b' });
  });
});

describe('object/fromPairs', () => {
  it('键值对转对象', () => {
    expect(fromPairs([['a', 1], ['b', 2]])).toEqual({ a: 1, b: 2 });
  });
});

describe('object/forOwn', () => {
  it('仅遍历自有属性', () => {
    const object = Object.create({ inherited: 1 });
    object.own = 2;
    const keys: string[] = [];
    forOwn(object, (_v, key) => {
      keys.push(key);
      return undefined;
    });
    expect(keys).toEqual(['own']);
  });

  it('返回 false 时中断', () => {
    const keys: string[] = [];
    forOwn({ a: 1, b: 2 }, (_v, key) => {
      keys.push(key);
      return key === 'a' ? false : undefined;
    });
    expect(keys).toEqual(['a']);
  });
});

describe('object/forIn', () => {
  it('遍历继承属性', () => {
    const object = Object.create({ inherited: 1 });
    object.own = 2;
    const keys: string[] = [];
    forIn(object, (_v, key) => {
      keys.push(key);
      return undefined;
    });
    expect(keys).toContain('own');
    expect(keys).toContain('inherited');
  });
});

describe('object/update', () => {
  it('按路径更新值', () => {
    const object = { a: [{ b: 1 }] };
    update(object, 'a[0].b', (n) => (n as number) * 2);
    expect(object).toEqual({ a: [{ b: 2 }] });
  });
});

describe('object/updateWith', () => {
  it('支持 customizer 创建中间节点', () => {
    const object: Record<string, unknown> = {};
    updateWith(object, '[0][1]', () => 'a', Object);
    expect(object).toEqual({ '0': { '1': 'a' } });
  });
});
