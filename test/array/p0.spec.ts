import every from '../../src/array/every';
import reduce from '../../src/array/reduce';
import reduceRight from '../../src/array/reduceRight';
import compact from '../../src/array/compact';
import flatten from '../../src/array/flatten';
import flattenDeep from '../../src/array/flattenDeep';
import uniq from '../../src/array/uniq';
import keyBy from '../../src/array/keyBy';
import chunk from '../../src/array/chunk';

describe('array/every', () => {
  it('全部满足时返回 true', () => {
    expect(every([2, 4, 6], (n) => (n as number) % 2 === 0)).toBe(true);
  });

  it('存在不满足时返回 false', () => {
    expect(every([true, 1, null, 'yes'], Boolean)).toBe(false);
  });

  it('空集合返回 true（vacuous truth）', () => {
    expect(every([], Boolean)).toBe(true);
  });

  it('null / undefined 返回 true', () => {
    expect(every(null, Boolean)).toBe(true);
    expect(every(undefined, Boolean)).toBe(true);
  });

  it('支持 matchesProperty 简写', () => {
    const users = [
      { user: 'barney', age: 36, active: false },
      { user: 'fred', age: 40, active: false },
    ];
    expect(every(users, ['active', false])).toBe(true);
  });
});

describe('array/reduce', () => {
  it('带初始值累加', () => {
    expect(reduce([1, 2], (sum, n) => (sum as number) + (n as number), 0)).toBe(3);
  });

  it('无初始值时使用首元素', () => {
    expect(reduce([1, 2, 3], (sum, n) => (sum as number) + (n as number))).toBe(6);
  });

  it('单元素无初始值返回该元素', () => {
    expect(reduce([5], (sum, n) => (sum as number) + (n as number))).toBe(5);
  });

  it('空数组无初始值返回 undefined', () => {
    expect(reduce([], (sum, n) => (sum as number) + (n as number))).toBeUndefined();
  });

  it('显式传入 undefined 作为初始值', () => {
    expect(reduce([1, 2, 3], (acc, value) => [acc, value], undefined)).toEqual([
      [[undefined, 1], 2],
      3,
    ]);
  });

  it('对象累加', () => {
    expect(
      reduce(
        { a: 1, b: 2 },
        (result, value, key) => ({ ...result as object, [key as string]: (value as number) * 2 }),
        {},
      ),
    ).toEqual({ a: 2, b: 4 });
  });

  it('null 无初始值返回 undefined', () => {
    expect(reduce(null, (sum, n) => (sum as number) + (n as number))).toBeUndefined();
  });
});

describe('array/reduceRight', () => {
  it('从右向左累加', () => {
    expect(
      reduceRight(
        [
          [0, 1],
          [2, 3],
          [4, 5],
        ],
        (flat: unknown, other: unknown) => (flat as unknown[]).concat(other as unknown[]),
        [],
      ),
    ).toEqual([4, 5, 2, 3, 0, 1]);
  });

  it('无初始值时以末尾元素为起点', () => {
    expect(reduceRight([1, 2, 3], (acc, value) => (acc as number) - (value as number))).toBe(0);
  });
});

describe('array/compact', () => {
  it('移除假值', () => {
    expect(compact([0, 1, false, 2, '', 3])).toEqual([1, 2, 3]);
  });

  it('跳过稀疏数组空位', () => {
    expect(compact([1, , 3])).toEqual([1, 3]);
  });

  it('null 返回空数组', () => {
    expect(compact(null)).toEqual([]);
  });

  it('非数组返回空数组', () => {
    expect(compact({ 0: 'a', 1: '', 2: 'b' })).toEqual([]);
  });
});

describe('array/flatten', () => {
  it('展平一层', () => {
    expect(flatten([1, [2, [3, [4]], 5]])).toEqual([1, 2, [3, [4]], 5]);
  });

  it('字符串按字符展开', () => {
    expect(flatten('abc')).toEqual(['a', 'b', 'c']);
  });

  it('null 返回空数组', () => {
    expect(flatten(null)).toEqual([]);
  });
});

describe('array/flattenDeep', () => {
  it('递归展平', () => {
    expect(flattenDeep([1, [2, [3, [4]], 5]])).toEqual([1, 2, 3, 4, 5]);
  });

  it('null 返回空数组', () => {
    expect(flattenDeep(null)).toEqual([]);
  });
});

describe('array/uniq', () => {
  it('SameValueZero 去重', () => {
    expect(uniq([2, 1, 2])).toEqual([2, 1]);
    expect(uniq([1, NaN, NaN, +0, -0])).toEqual([1, NaN, 0]);
  });

  it('空数组 / null 返回空数组', () => {
    expect(uniq([])).toEqual([]);
    expect(uniq(null as never)).toEqual([]);
  });
});

describe('array/keyBy', () => {
  it('按 iteratee 生成键值对象', () => {
    expect(keyBy([{ x: 1 }, { x: 2 }, { x: 1 }], 'x')).toEqual({
      '1': { x: 1 },
      '2': { x: 2 },
    });
  });

  it('同键保留最后一个元素', () => {
    expect(
      keyBy(
        [
          { n: 'first', k: 1 },
          { n: 'second', k: 1 },
        ],
        'k',
      ),
    ).toEqual({ '1': { n: 'second', k: 1 } });
  });

  it('Math.floor 分组键后者覆盖', () => {
    expect(keyBy([6.1, 4.2, 6.3], Math.floor)).toEqual({ '4': 4.2, '6': 6.3 });
  });

  it('null 返回空对象', () => {
    expect(keyBy(null, 'x')).toEqual({});
  });
});

describe('array/chunk', () => {
  it('按 size 切分', () => {
    expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([
      ['a', 'b'],
      ['c', 'd'],
    ]);
    expect(chunk([1, 2, 3], 2)).toEqual([[1, 2], [3]]);
  });

  it('size 为 0 或负数返回空数组', () => {
    expect(chunk([1, 2], 0)).toEqual([]);
    expect(chunk([1, 2, 3], -1)).toEqual([]);
  });

  it('null / 空数组返回空数组', () => {
    expect(chunk(null, 2)).toEqual([]);
    expect(chunk([], 3)).toEqual([]);
  });
});
