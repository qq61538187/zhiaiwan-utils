import debounce, { type DebouncedFunction } from './debounce';

/**
 * 创建一个节流函数，在 wait 毫秒内最多执行 func 一次。
 * 基于 debounce 实现，默认 `leading` 与 `trailing` 均为 true。
 * 返回的函数带有 `cancel` 与 `flush` 方法。
 *
 * @param func - 要节流的函数
 * @param wait - 时间窗口毫秒数，默认为 0
 * @param options - 配置项：`leading` 是否在窗口开始时触发；`trailing` 是否在窗口结束时触发
 * @returns 节流后的新函数
 *
 * @example
 * ```ts
 * const onScroll = throttle(() => update(), 200);
 * window.addEventListener('scroll', onScroll);
 * ```
 *
 * @since 1.0.0
 * @category Function
 */
export interface ThrottleOptions {
  leading?: boolean;
  trailing?: boolean;
}

export type ThrottledFunction<A extends unknown[], R> = DebouncedFunction<A, R>;

export default function throttle<A extends unknown[], R>(
  func: (...args: A) => R,
  wait = 0,
  options: ThrottleOptions = {},
): ThrottledFunction<A, R> {
  if (typeof func !== 'function') {
    throw new TypeError('Expected a function');
  }

  const leading = 'leading' in options ? !!options.leading : true;
  const trailing = 'trailing' in options ? !!options.trailing : true;
  const normalizedWait = Number(wait) || 0;

  return debounce(func, normalizedWait, {
    leading,
    maxWait: normalizedWait,
    trailing,
  });
}
