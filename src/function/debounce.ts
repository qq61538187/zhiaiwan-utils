/**
 * 创建一个防抖函数，在最后一次调用后等待 wait 毫秒才执行 func。
 * 返回的函数带有 `cancel` 与 `flush` 方法；在 trailing 触发前重复调用会返回上次 func 的执行结果。
 *
 * @param func - 要防抖的函数
 * @param wait - 延迟毫秒数，默认为 0
 * @param options - 配置项：`leading` 是否在超时前沿触发；`trailing` 是否在超时后沿触发；`maxWait` 允许延迟的最长时间
 * @returns 防抖后的新函数
 *
 * @example
 * ```ts
 * const save = debounce(() => persist(), 300);
 * window.addEventListener('resize', save);
 *
 * const sendMail = debounce(send, 300, { leading: true, trailing: false });
 * ```
 *
 * @since 1.0.0
 * @category Function
 */
export interface DebounceOptions {
  leading?: boolean;
  maxWait?: number;
  trailing?: boolean;
}

export interface DebouncedFunction<A extends unknown[], R> {
  (...args: A): R | undefined;
  cancel(): void;
  flush(): R | undefined;
}

export default function debounce<A extends unknown[], R>(
  func: (...args: A) => R,
  wait = 0,
  options: DebounceOptions = {},
): DebouncedFunction<A, R> {
  if (typeof func !== 'function') {
    throw new TypeError('Expected a function');
  }

  let lastArgs: A | undefined;
  let lastThis: unknown;
  let maxWait = 0;
  let result: R | undefined;
  let timerId: ReturnType<typeof setTimeout> | undefined;
  let lastCallTime: number | undefined;
  let lastInvokeTime = 0;
  let leading = false;
  let maxing = false;
  let trailing = true;

  const normalizedWait = Number(wait) || 0;

  if (options && typeof options === 'object') {
    leading = !!options.leading;
    maxing = 'maxWait' in options;
    maxWait = maxing ? Math.max(Number(options.maxWait) || 0, normalizedWait) : 0;
    trailing = 'trailing' in options ? !!options.trailing : trailing;
  }

  function invokeFunc(time: number): R | undefined {
    const args = lastArgs;
    const thisArg = lastThis;

    lastArgs = lastThis = undefined;
    lastInvokeTime = time;
    if (args) {
      result = func.apply(thisArg, args);
    }
    return result;
  }

  function leadingEdge(time: number): R | undefined {
    lastInvokeTime = time;
    timerId = setTimeout(timerExpired, normalizedWait);
    return leading ? invokeFunc(time) : result;
  }

  function remainingWait(time: number): number {
    const timeSinceLastCall = time - (lastCallTime ?? 0);
    const timeSinceLastInvoke = time - lastInvokeTime;
    const timeWaiting = normalizedWait - timeSinceLastCall;

    return maxing ? Math.min(timeWaiting, maxWait - timeSinceLastInvoke) : timeWaiting;
  }

  function shouldInvoke(time: number): boolean {
    const timeSinceLastCall = time - (lastCallTime ?? 0);
    const timeSinceLastInvoke = time - lastInvokeTime;

    return (
      lastCallTime === undefined ||
      timeSinceLastCall >= normalizedWait ||
      timeSinceLastCall < 0 ||
      (maxing && timeSinceLastInvoke >= maxWait)
    );
  }

  function timerExpired(): void {
    const time = Date.now();
    if (shouldInvoke(time)) {
      trailingEdge(time);
    } else {
      timerId = setTimeout(timerExpired, remainingWait(time));
    }
  }

  function trailingEdge(time: number): R | undefined {
    timerId = undefined;

    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    lastArgs = lastThis = undefined;
    return result;
  }

  function cancel(): void {
    if (timerId !== undefined) {
      clearTimeout(timerId);
    }
    lastInvokeTime = 0;
    lastArgs = lastCallTime = lastThis = timerId = undefined;
  }

  function flush(): R | undefined {
    return timerId === undefined ? result : trailingEdge(Date.now());
  }

  function debounced(this: unknown, ...args: A): R | undefined {
    const time = Date.now();
    const isInvoking = shouldInvoke(time);

    lastArgs = args;
    // 延迟执行需保留调用方 this，与 Lodash debounce 行为一致
    // eslint-disable-next-line @typescript-eslint/no-this-alias -- 异步 invoke 须缓存调用方 this
    lastThis = this;
    lastCallTime = time;

    if (isInvoking) {
      if (timerId === undefined) {
        return leadingEdge(lastCallTime);
      }
      if (maxing) {
        clearTimeout(timerId);
        timerId = setTimeout(timerExpired, normalizedWait);
        return invokeFunc(lastCallTime);
      }
    }
    if (timerId === undefined) {
      timerId = setTimeout(timerExpired, normalizedWait);
    }
    return result;
  }

  debounced.cancel = cancel;
  debounced.flush = flush;

  return debounced;
}
