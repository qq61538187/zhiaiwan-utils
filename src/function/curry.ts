const FUNC_ERROR_TEXT = 'Expected a function';

export interface CurriedFunction {
  (...args: unknown[]): unknown;
  placeholder: object;
}

export const curryPlaceholder = {};

function mergeArgs(previous: unknown[], next: unknown[]): unknown[] {
  const result = [...previous];
  let nextIndex = 0;

  for (let index = 0; index < result.length; index++) {
    if (result[index] === curryPlaceholder && nextIndex < next.length) {
      result[index] = next[nextIndex++];
    }
  }

  while (nextIndex < next.length) {
    result.push(next[nextIndex++]);
  }

  return result;
}

function countProvided(args: unknown[]): number {
  return args.filter((arg) => arg !== curryPlaceholder).length;
}

/**
 * 创建可柯里化的函数。
 *
 * @param func - 原函数
 * @param arity - 参数个数，默认 func.length
 * @returns 柯里化函数
 *
 * @example
 * ```ts
 * const curried = zhiaiwanUtils.curry((a: number, b: number, c: number) => [a, b, c]);
 * curried(1)(2)(3);
 * // => [1, 2, 3]
 * ```
 *
 * @since 1.0.0
 * @category Function
 */
export default function curry(
  func: (...args: unknown[]) => unknown,
  arity = func.length,
): CurriedFunction {
  if (typeof func !== 'function') {
    throw new TypeError(FUNC_ERROR_TEXT);
  }

  function wrapper(...args: unknown[]): unknown {
    const merged = mergeArgs([], args);
    if (countProvided(merged) >= arity) {
      const finalArgs = merged.slice(0, arity);
      return func(...finalArgs);
    }

    const next = (...nextArgs: unknown[]) => wrapper(...mergeArgs(merged, nextArgs));
    (next as CurriedFunction).placeholder = curryPlaceholder;
    return next;
  }

  wrapper.placeholder = curryPlaceholder;
  return wrapper;
}

curry.placeholder = curryPlaceholder;
