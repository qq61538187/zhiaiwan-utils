/**
 * 延迟 wait 毫秒后调用 func，并传入 args。wait 会按 Lodash 规则数值化，无效值视为 0。
 *
 * @param func - 要延迟调用的函数
 * @param wait - 延迟毫秒数，默认为 0
 * @param args - 传给 func 的参数
 * @returns `setTimeout` 返回的定时器 ID
 *
 * @example
 * ```ts
 * delay((msg) => console.log(msg), 1000, 'later');
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function delay(
  func: (...args: unknown[]) => unknown,
  wait?: unknown,
  ...args: unknown[]
): ReturnType<typeof setTimeout> {
  const normalizedWait = Number(wait) || 0;
  return setTimeout(() => {
    func(...args);
  }, normalizedWait);
}
