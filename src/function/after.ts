/**
 * 创建一个跳过前 `n - 1` 次调用的函数；从第 n 次起执行 func。
 *
 * @param n - 开始执行的调用序号（从 1 起计）
 * @param func - 要延迟执行的函数
 * @returns 包装后的新函数
 *
 * @example
 * ```ts
 * let count = 0;
 * const delayed = after(3, () => ++count);
 * delayed(); // => undefined
 * delayed(); // => undefined
 * delayed(); // => 1
 * ```
 *
 * @since 1.0.0
 * @category Function
 */
export default function after<A extends unknown[], R>(
  n: number,
  func: (...args: A) => R,
): (...args: A) => R | undefined {
  let remaining = n;
  let result: R | undefined;
  return function (this: unknown, ...args: A): R | undefined {
    if (--remaining < 1) {
      result = func.apply(this, args);
    }
    return result;
  };
}
