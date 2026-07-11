import once from '../../src/function/once';
import debounce from '../../src/function/debounce';
import throttle from '../../src/function/throttle';

describe('function/once', () => {
  it('只执行一次并缓存结果', () => {
    let count = 0;
    const init = once(() => ++count);
    expect(init()).toBe(1);
    expect(init()).toBe(1);
    expect(count).toBe(1);
  });
});

describe('function/debounce', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('在等待结束后仅执行一次', () => {
    const fn = jest.fn();
    const debounced = debounce(fn, 100);
    debounced();
    debounced();
    debounced();
    expect(fn).not.toHaveBeenCalled();
    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('cancel 可取消尚未触发的调用', () => {
    const fn = jest.fn();
    const debounced = debounce(fn, 100);
    debounced();
    debounced.cancel();
    jest.advanceTimersByTime(100);
    expect(fn).not.toHaveBeenCalled();
  });

  it('leading 为 true 且 trailing 为 false 时首次立即触发', () => {
    const fn = jest.fn();
    const debounced = debounce(fn, 100, { leading: true, trailing: false });
    debounced();
    expect(fn).toHaveBeenCalledTimes(1);
    debounced();
    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('flush 立即触发待执行的调用', () => {
    const fn = jest.fn();
    const debounced = debounce(fn, 100);
    debounced('a');
    expect(fn).not.toHaveBeenCalled();
    debounced.flush();
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith('a');
  });

  it('maxWait 保证持续调用时最长延迟后必定执行', () => {
    const fn = jest.fn();
    const debounced = debounce(fn, 100, { maxWait: 200 });
    debounced();
    jest.advanceTimersByTime(50);
    debounced();
    jest.advanceTimersByTime(50);
    debounced();
    jest.advanceTimersByTime(50);
    debounced();
    expect(fn).not.toHaveBeenCalled();
    jest.advanceTimersByTime(50);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('重复调用返回上次执行结果', () => {
    const debounced = debounce((n: number) => n * 2, 100);
    expect(debounced(1)).toBeUndefined();
    jest.advanceTimersByTime(100);
    expect(debounced(2)).toBe(2);
    expect(debounced(3)).toBe(2);
    jest.advanceTimersByTime(100);
    expect(debounced(4)).toBe(6);
  });

  it('非函数入参抛出 TypeError', () => {
    expect(() => debounce(null as never, 100)).toThrow(TypeError);
  });
});

describe('function/throttle', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('时间窗口内最多执行一次', () => {
    const fn = jest.fn();
    const throttled = throttle(fn, 100);
    throttled();
    throttled();
    throttled();
    expect(fn).toHaveBeenCalledTimes(1);
    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it('cancel 可取消尾部调用', () => {
    const fn = jest.fn();
    const throttled = throttle(fn, 100);
    throttled();
    throttled();
    throttled.cancel();
    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('flush 立即触发尾部调用', () => {
    const fn = jest.fn();
    const throttled = throttle(fn, 100);
    throttled('a');
    throttled('b');
    throttled.flush();
    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenLastCalledWith('b');
  });

  it('leading 为 false 时首次不立即执行', () => {
    const fn = jest.fn();
    const throttled = throttle(fn, 100, { leading: false });
    throttled();
    expect(fn).not.toHaveBeenCalled();
    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('trailing 为 false 时窗口结束不触发尾部调用', () => {
    const fn = jest.fn();
    const throttled = throttle(fn, 100, { trailing: false });
    throttled();
    expect(fn).toHaveBeenCalledTimes(1);
    throttled();
    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('非函数入参抛出 TypeError', () => {
    expect(() => throttle(null as never, 100)).toThrow(TypeError);
  });
});
