import find from '../../src/array/find';
import findIndex from '../../src/array/findIndex';
import findLast from '../../src/array/findLast';
import findLastIndex from '../../src/array/findLastIndex';
import findKey from '../../src/object/findKey';
import findLastKey from '../../src/object/findLastKey';

describe('array/find', () => {
  const users = [
    { user: 'barney', age: 36, active: true },
    { user: 'fred', age: 40, active: false },
    { user: 'pebbles', age: 1, active: true },
  ];

  it('返回第一个匹配元素', () => {
    expect(
      find(users, (value) => (value as { age: number }).age < 40),
    ).toEqual(users[0]);
    expect(find([1, 0, 0], Boolean)).toBe(1);
  });

  it('支持 fromIndex', () => {
    expect(find([1, 2, 3, 4], (n) => (n as number) % 2 === 0, 2)).toBe(4);
  });

  it('对象按自有键查找', () => {
    expect(find({ a: 1, b: 2 }, (value) => value === 2)).toBe(2);
  });

  it('字符串按字符查找', () => {
    expect(find('abc', (char) => char === 'b')).toBe('b');
  });

  it('未找到返回 undefined', () => {
    expect(find([1, 2, 3], (n) => (n as number) > 10)).toBeUndefined();
    expect(find(null, Boolean)).toBeUndefined();
  });
});

describe('array/findLast', () => {
  it('从右往左返回最后一个匹配元素', () => {
    expect(findLast([1, 2, 3, 4], (n) => (n as number) % 2 === 1)).toBe(3);
    expect(findLast([0, 0, 1], Boolean)).toBe(1);
  });

  it('对象按逆序键查找', () => {
    expect(findLastKey({ a: 1, b: 2, c: 3 }, (value) => (value as number) < 3)).toBe('b');
    expect(find({ a: 1, b: 2, c: 3 }, (value) => (value as number) < 3)).toBe(1);
    expect(findLast({ a: 1, b: 2, c: 3 }, (value) => (value as number) < 3)).toBe(2);
  });
});

describe('array/findIndex', () => {
  it('返回第一个匹配下标', () => {
    expect(findIndex([1, 2, 3, 4], (n) => (n as number) % 2 === 0)).toBe(1);
    expect(findIndex([0, 0, 1], Boolean)).toBe(2);
  });

  it('支持负 fromIndex', () => {
    expect(findIndex([1, 2, 3, 4], (n) => (n as number) % 2 === 0, -1)).toBe(3);
  });

  it('未找到返回 -1', () => {
    expect(findIndex([1, 2, 3], (n) => (n as number) > 10)).toBe(-1);
    expect(findIndex(null, Boolean)).toBe(-1);
    expect(findIndex({ a: 1 }, Boolean)).toBe(-1);
  });
});

describe('array/findLastIndex', () => {
  it('从右往左返回最后一个匹配下标', () => {
    expect(findLastIndex([1, 2, 3, 4], (n) => (n as number) % 2 === 1)).toBe(2);
    expect(findLastIndex([0, 1, 0], Boolean)).toBe(1);
  });

  it('未找到返回 -1', () => {
    expect(findLastIndex([1, 2, 3], (n) => (n as number) > 10)).toBe(-1);
  });
});

describe('object/findKey', () => {
  it('返回第一个匹配键名', () => {
    expect(findKey({ a: 1, b: 2 }, (value) => value === 2)).toBe('b');
    expect(findKey({ a: 0, b: 1 }, Boolean)).toBe('b');
  });

  it('未找到返回 undefined', () => {
    expect(findKey({ a: 1 }, (value) => (value as number) > 10)).toBeUndefined();
    expect(findKey(null, Boolean)).toBeUndefined();
  });
});

describe('object/findLastKey', () => {
  it('从右往左返回最后一个匹配键名', () => {
    expect(findLastKey({ a: 1, b: 2, c: 3 }, (value) => (value as number) < 3)).toBe('b');
  });

  it('未找到返回 undefined', () => {
    expect(findLastKey({ a: 1 }, (value) => (value as number) > 10)).toBeUndefined();
  });
});
