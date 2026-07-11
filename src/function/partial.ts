import { mergePartialArgs, partialPlaceholder } from '../_internal/composePartials';

export { partialPlaceholder };

/**
 * 创建一个偏函数，将 partials 参数预置到 func 参数列表前部。
 * 可用 `partial.placeholder` 占位，调用时再填入实参。
 *
 * @param func - 原函数
 * @param partials - 预置参数
 * @returns 偏函数
 *
 * @example
 * ```ts
 * const fn = (a: number, b: number, c: number) => [a, b, c];
 * const preset = partial(fn, partial.placeholder, 2);
 * preset(1, 3);
 * // => [1, 2, 3]
 * ```
 *
 * @since 1.0.0
 * @category Function
 */
export default function partial<A extends unknown[], R>(
  func: (...args: A) => R,
  ...partials: unknown[]
): (...args: unknown[]) => R {
  if (typeof func !== 'function') {
    throw new TypeError('Expected a function');
  }

  return function (this: unknown, ...args: unknown[]): R {
    const composed = mergePartialArgs(args, partials, 'left');
    return func.apply(this, composed as A);
  };
}

partial.placeholder = partialPlaceholder;
