/**
 * 创建一个只能调用 func 一次的函数。重复调用返回首次调用的结果。
 *
 * @param func - 要限制的函数
 * @returns 限制后的新函数
 *
 * @example
 * ```ts
 * let count = 0;
 * const init = once(() => ++count);
 * init(); // => 1
 * init(); // => 1
 * ```
 *
 * @since 1.0.0
 * @category Function
 */
export default function once<A extends unknown[], R>(func: (...args: A) => R): (...args: A) => R {
  let called = false;
  let result: R;
  return function (this: unknown, ...args: A): R {
    if (!called) {
      called = true;
      result = func.apply(this, args);
    }
    return result;
  };
}
