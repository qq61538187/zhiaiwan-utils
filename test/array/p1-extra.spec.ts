import difference from '../../src/array/difference';
import differenceBy from '../../src/array/differenceBy';
import without from '../../src/array/without';
import head from '../../src/array/head';
import last from '../../src/array/last';
import take from '../../src/array/take';
import drop from '../../src/array/drop';
import min from '../../src/array/min';
import max from '../../src/array/max';
import mean from '../../src/array/mean';

describe('array/difference', () => {
  it('SameValueZero 差集', () => {
    expect(difference([2, 1], [2, 3])).toEqual([1]);
  });

  it('null 返回空数组', () => {
    expect(difference(null as never, [1])).toEqual([]);
  });
});

describe('array/differenceBy', () => {
  it('按 iteratee 排除', () => {
    expect(differenceBy([2.1, 1.2], [2.3, 3.4], Math.floor)).toEqual([1.2]);
  });
});

describe('array/without', () => {
  it('排除指定值', () => {
    expect(without([2, 1, 2, 3], 1, 2)).toEqual([3]);
  });
});

describe('array/head', () => {
  it('返回首元素', () => {
    expect(head([1, 2, 3])).toBe(1);
    expect(head([])).toBeUndefined();
    expect(head(null as never)).toBeUndefined();
  });
});

describe('array/last', () => {
  it('返回尾元素', () => {
    expect(last([1, 2, 3])).toBe(3);
    expect(last([])).toBeUndefined();
  });
});

describe('array/take', () => {
  it('截取前 n 项', () => {
    expect(take([1, 2, 3], 2)).toEqual([1, 2]);
    expect(take([1, 2, 3], 5)).toEqual([1, 2, 3]);
    expect(take([1, 2, 3], 0)).toEqual([]);
    expect(take(null as never)).toEqual([]);
  });
});

describe('array/drop', () => {
  it('跳过前 n 项', () => {
    expect(drop([1, 2, 3], 2)).toEqual([3]);
    expect(drop(null as never)).toEqual([]);
  });
});

describe('array/min', () => {
  it('返回最小值', () => {
    expect(min([4, 2, 8, 6])).toBe(2);
    expect(min([])).toBeUndefined();
  });
});

describe('array/max', () => {
  it('返回最大值', () => {
    expect(max([4, 2, 8, 6])).toBe(8);
    expect(max([])).toBeUndefined();
  });
});

describe('array/mean', () => {
  it('返回平均值', () => {
    expect(mean([4, 2, 8, 6])).toBe(5);
    expect(mean([])).toBeNaN();
  });
});
