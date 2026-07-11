import flow from '../../src/function/flow';
import flowRight from '../../src/function/flowRight';
import curry, { curryPlaceholder } from '../../src/function/curry';

describe('function/flow', () => {
  it('从左到右组合函数', () => {
    const addOne = (a: unknown) => (a as number) + 1;
    const double = (a: unknown) => (a as number) * 2;
    expect(flow([addOne, double])(1)).toBe(4);
  });
});

describe('function/flowRight', () => {
  it('从右到左组合函数', () => {
    const addOne = (a: unknown) => (a as number) + 1;
    const double = (a: unknown) => (a as number) * 2;
    expect(flowRight([addOne, double])(1)).toBe(3);
  });
});

describe('function/curry', () => {
  const abc = (...args: unknown[]) => args as number[];

  it('支持分步传参', () => {
    const curried = curry(abc, 3);
    expect(curried(1, 2, 3)).toEqual([1, 2, 3]);
    const step1 = curried(1) as (...args: unknown[]) => unknown;
    const step2 = step1(2) as (...args: unknown[]) => unknown;
    expect(step2(3)).toEqual([1, 2, 3]);
  });

  it('支持 placeholder', () => {
    const curried = curry(abc, 3) as (...args: unknown[]) => unknown;
    expect(
      ((curried(1) as (...args: unknown[]) => unknown)(curryPlaceholder, 3) as (
        ...args: unknown[]
      ) => unknown)(2),
    ).toEqual([1, 2, 3]);
  });
});
