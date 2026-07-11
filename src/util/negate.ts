const FUNC_ERROR_TEXT = 'Expected a function';

/**
 * 创建一个对 predicate 结果取反的函数。
 *
 * @param predicate - 原断言函数
 * @returns 取反后的函数
 *
 * @example
 * ```ts
 * zhiaiwanUtils.negate(Boolean)(1);
 * // => false
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function negate(
  predicate: (...args: unknown[]) => unknown,
): (...args: unknown[]) => boolean {
  if (typeof predicate !== 'function') {
    throw new TypeError(FUNC_ERROR_TEXT);
  }

  return (...args: unknown[]) => !predicate(...args);
}
