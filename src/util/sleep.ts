/**
 * 返回一个在 ms 毫秒后 resolve 的 Promise，用于异步等待。
 *
 * @param ms - 等待毫秒数
 * @returns Promise
 *
 * @example
 * ```ts
 * await sleep(1000);
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
