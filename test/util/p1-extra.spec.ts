import range from '../../src/util/range';
import times from '../../src/util/times';
import constant from '../../src/util/constant';
import negate from '../../src/util/negate';
import iteratee from '../../src/util/iteratee';
import property from '../../src/util/property';
import matches from '../../src/util/matches';
import matchesProperty from '../../src/util/matchesProperty';
import clamp from '../../src/util/clamp';
import inRange from '../../src/util/inRange';
import random from '../../src/util/random';

describe('util/range', () => {
  it('生成数字范围', () => {
    expect(range(4)).toEqual([0, 1, 2, 3]);
    expect(range(0, 20, 5)).toEqual([0, 5, 10, 15]);
    expect(range(0)).toEqual([]);
  });
});

describe('util/times', () => {
  it('调用 iteratee 收集结果', () => {
    expect(times(3, String)).toEqual(['0', '1', '2']);
    expect(times(0)).toEqual([]);
  });
});

describe('util/constant', () => {
  it('返回常量函数', () => {
    expect(constant(5)()).toBe(5);
  });
});

describe('util/negate', () => {
  it('取反 predicate', () => {
    expect(negate(Boolean)(1)).toBe(false);
    expect(negate(Boolean)(0)).toBe(true);
  });
});

describe('util/iteratee', () => {
  it('property 简写', () => {
    expect(iteratee('a')({ a: 1 })).toBe(1);
  });
});

describe('util/property', () => {
  it('读取路径值', () => {
    expect(property('a')({ a: 1 })).toBe(1);
    expect(property('a.b')({ a: { b: 2 } })).toBe(2);
  });
});

describe('util/matches', () => {
  it('部分匹配', () => {
    expect(matches({ a: 1 })({ a: 1, b: 2 })).toBe(true);
    expect(matches({ a: 2 })({ a: 1 })).toBe(false);
  });
});

describe('util/matchesProperty', () => {
  it('路径值匹配', () => {
    expect(matchesProperty('a', 1)({ a: 1, b: 2 })).toBe(true);
    expect(matchesProperty('a', 2)({ a: 1 })).toBe(false);
  });
});

describe('util/clamp', () => {
  it('限制上下界', () => {
    expect(clamp(-10, -5, 5)).toBe(-5);
    expect(clamp(10, 5)).toBe(5);
  });
});

describe('util/inRange', () => {
  it('半开区间判断', () => {
    expect(inRange(3, 2, 4)).toBe(true);
    expect(inRange(4, 8)).toBe(true);
    expect(inRange(4, 2)).toBe(false);
    expect(inRange(2, 2)).toBe(false);
  });
});

describe('util/random', () => {
  it('返回 number', () => {
    expect(typeof random(0, 5)).toBe('number');
    const value = random(3, 3);
    expect(value).toBe(3);
  });
});
