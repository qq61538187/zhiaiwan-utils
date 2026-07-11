/**
 * 创建一个最多调用 func `n - 1` 次的函数；达到上限后返回最后一次调用结果。
 *
 * @param n - 调用次数上限（不含第 n 次实际执行）
 * @param func - 要限制的函数
 * @returns 限制后的新函数
 *
 * @example
 * ```ts
 * let count = 0;
 * const limited = before(3, () => ++count);
 * limited(); // => 1
 * limited(); // => 2
 * limited(); // => 2
 * ```
 *
 * @since 1.0.0
 * @category Function
 */
export default function before<A extends unknown[], R>(
  n: number,
  func: (...args: A) => R,
): (...args: A) => R | undefined {
  let remaining = n;
  let result: R | undefined;
  return function (this: unknown, ...args: A): R | undefined {
    if (--remaining > 0) {
      result = func.apply(this, args);
    }
    return result;
  };
}
