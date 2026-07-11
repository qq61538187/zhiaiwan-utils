import delay from './delay';

/**
 * 推迟到当前调用栈清空后再调用 func，并传入 args。等效于 `delay(func, 1, ...args)`。
 *
 * @param func - 要推迟调用的函数
 * @param args - 传给 func 的参数
 * @returns `setTimeout` 返回的定时器 ID
 *
 * @example
 * ```ts
 * defer((text) => console.log(text), 'deferred');
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function defer(
  func: (...args: unknown[]) => unknown,
  ...args: unknown[]
): ReturnType<typeof setTimeout> {
  return delay(func, 1, ...args);
}
