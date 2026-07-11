import MapCache from '../_internal/MapCache';

/**
 * 创建一个记忆化函数，缓存 func 的计算结果。默认以第一个参数作为缓存键，
 * 可通过 resolver 自定义键生成逻辑。
 *
 * @param func - 要记忆化的函数
 * @param resolver - 自定义缓存键生成函数
 * @returns 带 cache 属性的记忆化函数
 *
 * @example
 * ```ts
 * let count = 0;
 * const sum = memoize((a: number, b: number) => {
 *   count += 1;
 *   return a + b;
 * });
 * sum(1, 2); // => 3, count === 1
 * sum(1, 2); // => 3, count === 1
 * ```
 *
 * @since 1.0.0
 * @category Function
 */
export interface MemoizeCache<R> {
  clear(): void;
  delete(key: unknown): boolean;
  get(key: unknown): R | undefined;
  has(key: unknown): boolean;
  set(key: unknown, value: R): MemoizeCache<R>;
}

export interface MemoizedFunction<A extends unknown[], R> {
  (...args: A): R;
  cache: MemoizeCache<R>;
}

export interface MemoizeCacheConstructor<R> {
  new (): MemoizeCache<R>;
}

export default function memoize<A extends unknown[], R>(
  func: (...args: A) => R,
  resolver?: (...args: A) => unknown,
): MemoizedFunction<A, R> {
  if (typeof func !== 'function') {
    throw new TypeError('Expected a function');
  }

  const Cache = memoize.Cache as MemoizeCacheConstructor<R>;
  const cache = new Cache();

  const memoized = function (this: unknown, ...args: A): R {
    const key = resolver ? resolver.apply(this, args) : args[0];
    if (cache.has(key)) {
      return cache.get(key)!;
    }
    const result = func.apply(this, args);
    cache.set(key, result);
    return result;
  } as MemoizedFunction<A, R>;

  memoized.cache = cache;
  return memoized;
}

memoize.Cache = MapCache as MemoizeCacheConstructor<unknown>;
