import filter from '../../src/array/filter';
import map from '../../src/array/map';
import union from '../../src/array/union';
import groupBy from '../../src/array/groupBy';
import orderBy from '../../src/array/orderBy';
import uniqBy from '../../src/array/uniqBy';
import concat from '../../src/array/concat';
import each from '../../src/array/each';
import includes from '../../src/array/includes';
import intersection from '../../src/array/intersection';
import maxBy from '../../src/array/maxBy';
import minBy from '../../src/array/minBy';
import sortBy from '../../src/array/sortBy';
import some from '../../src/array/some';
import sum from '../../src/array/sum';
import sumBy from '../../src/array/sumBy';
import meanBy from '../../src/array/meanBy';
import partition from '../../src/array/partition';

describe('array/filter', () => {
  it('筛选数组元素', () => {
    expect(filter([1, 2, 3, 4], (n) => (n as number) % 2 === 0)).toEqual([2, 4]);
  });

  it('null 返回空数组', () => {
    expect(filter(null, Boolean)).toEqual([]);
  });
});

describe('array/map', () => {
  it('映射数组元素', () => {
    expect(map([1, 2, 3], (n) => (n as number) * 2)).toEqual([2, 4, 6]);
  });

  it('支持 property 简写', () => {
    expect(map([{ a: 1 }, { a: 2 }], 'a')).toEqual([1, 2]);
  });
});

describe('array/union', () => {
  it('去重并集', () => {
    expect(union([2], [1, 2], [2, 3])).toEqual([2, 1, 3]);
  });
});

describe('array/groupBy', () => {
  it('按 iteratee 分组', () => {
    expect(groupBy([6.1, 4.2, 6.3], Math.floor)).toEqual({
      '4': [4.2],
      '6': [6.1, 6.3],
    });
  });

  it('null / undefined 分组键与 Lodash 一致', () => {
    expect(groupBy([{ a: null }, { a: undefined }], 'a')).toEqual({
      null: [{ a: null }],
      undefined: [{ a: undefined }],
    });
  });
});

describe('array/orderBy', () => {
  it('多字段排序', () => {
    const users = [
      { user: 'fred', age: 48 },
      { user: 'barney', age: 34 },
      { user: 'fred', age: 40 },
    ];
    expect(orderBy(users, ['user', 'age'], ['asc', 'desc'])).toEqual([
      { user: 'barney', age: 34 },
      { user: 'fred', age: 48 },
      { user: 'fred', age: 40 },
    ]);
  });

  it('相等时保持原顺序（稳定排序）', () => {
    const items = [{ n: 1, id: 'a' }, { n: 1, id: 'b' }, { n: 2, id: 'c' }];
    expect(orderBy(items, 'n')).toEqual([
      { n: 1, id: 'a' },
      { n: 1, id: 'b' },
      { n: 2, id: 'c' },
    ]);
  });
});

describe('array/uniqBy', () => {
  it('按 iteratee 去重', () => {
    expect(uniqBy([2.1, 1.2, 2.3], Math.floor)).toEqual([2.1, 1.2]);
  });

  it('NaN iteratee 结果按 SameValueZero 去重', () => {
    expect(uniqBy([{ x: Number.NaN }, { x: Number.NaN }], 'x')).toHaveLength(1);
  });
});

describe('array/concat', () => {
  it('拼接数组与元素', () => {
    expect(concat([1], 2, [3], [[4]])).toEqual([1, 2, 3, [4]]);
  });
});

describe('array/each', () => {
  it('是 forEach 别名', () => {
    const collected: number[] = [];
    const array = [1, 2, 3];
    expect(each(array, (n) => collected.push(n as number))).toBe(array);
    expect(collected).toEqual([1, 2, 3]);
  });
});

describe('array/includes', () => {
  it('检测数组成员', () => {
    expect(includes([1, 2, 3], 2)).toBe(true);
    expect(includes([1, 2, 3], 4)).toBe(false);
  });

  it('支持 fromIndex', () => {
    expect(includes([1, 2, 3, 1], 1, 2)).toBe(true);
    expect(includes([1, 2, 3, 1], 1, 1)).toBe(true);
  });

  it('检测对象值', () => {
    expect(includes({ a: 1, b: 2 }, 2)).toBe(true);
  });
});

describe('array/intersection', () => {
  it('返回交集', () => {
    expect(intersection([2, 1], [2, 3])).toEqual([2]);
  });
});

describe('array/maxBy', () => {
  it('返回最大值元素', () => {
    expect(maxBy([{ n: 1 }, { n: 2 }], 'n')).toEqual({ n: 2 });
  });
});

describe('array/minBy', () => {
  it('返回最小值元素', () => {
    expect(minBy([{ n: 1 }, { n: 2 }], 'n')).toEqual({ n: 1 });
  });
});

describe('array/sortBy', () => {
  it('升序排序', () => {
    expect(sortBy([{ x: 2 }, { x: 1 }], 'x')).toEqual([{ x: 1 }, { x: 2 }]);
  });
});

describe('array/some', () => {
  it('存在匹配元素', () => {
    expect(some([null, 0, 1], Boolean)).toBe(true);
    expect(some([null, 0], Boolean)).toBe(false);
  });
});

describe('array/sum', () => {
  it('数值求和', () => {
    expect(sum([4, 2, 8, 6])).toBe(20);
  });

  it('字符串连续相加遵循 + coercion', () => {
    expect(sum(['1', '2'])).toBe('12');
  });

  it('跳过 undefined 元素', () => {
    expect(sum([1, undefined, 2])).toBe(3);
  });

  it('非数组返回 0', () => {
    expect(sum(null)).toBe(0);
  });
});

describe('array/sumBy', () => {
  it('按 iteratee 求和', () => {
    expect(sumBy([{ n: 4 }, { n: 2 }, { n: 8 }], 'n')).toBe(14);
  });
});

describe('array/meanBy', () => {
  it('按 iteratee 求平均', () => {
    expect(meanBy([{ n: 4 }, { n: 2 }, { n: 8 }], 'n')).toBe(4.666666666666667);
  });

  it('空数组返回 NaN', () => {
    expect(meanBy([], 'n')).toBeNaN();
  });
});

describe('array/partition', () => {
  it('拆分为匹配与未匹配', () => {
    expect(partition([1, 2, 3, 4], (n) => (n as number) % 2)).toEqual([
      [1, 3],
      [2, 4],
    ]);
  });
});
