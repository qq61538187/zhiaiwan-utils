import memoize from '../../src/function/memoize';
import MapCache from '../../src/_internal/MapCache';

describe('function/memoize', () => {
  it('缓存函数结果', () => {
    let count = 0;
    const sum = memoize((a: number, b: number) => {
      count += 1;
      return a + b;
    });

    expect(sum(1, 2)).toBe(3);
    expect(sum(1, 2)).toBe(3);
    expect(count).toBe(1);
  });

  it('支持自定义 resolver', () => {
    let count = 0;
    const add = memoize(
      (a: number, b: number) => {
        count += 1;
        return a + b;
      },
      (a, b) => `${a}:${b}`,
    );

    expect(add(1, 2)).toBe(3);
    expect(add(1, 2)).toBe(3);
    expect(add(2, 1)).toBe(3);
    expect(count).toBe(2);
  });

  it('暴露 cache', () => {
    const fn = memoize((value: number) => value * 2);
    fn(2);
    expect(fn.cache.get(2)).toBe(4);
  });

  it('非函数入参抛出 TypeError', () => {
    expect(() => memoize(null as never)).toThrow(TypeError);
  });

  it('支持自定义 Cache 构造器', () => {
    class CustomCache extends MapCache<number> {}
    memoize.Cache = CustomCache;
    const fn = memoize((value: number) => value * 2);
    expect(fn.cache).toBeInstanceOf(CustomCache);
    memoize.Cache = MapCache;
  });

  it('默认使用 MapCache', () => {
    const fn = memoize((value: number) => value * 2);
    expect(fn.cache).toBeInstanceOf(MapCache);
    expect(fn.cache.clear).toBeDefined();
    expect(fn.cache.delete).toBeDefined();
  });
});
