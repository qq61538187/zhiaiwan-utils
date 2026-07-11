import delay from '../../src/util/delay';

describe('util/delay', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('延迟调用函数', () => {
    const fn = jest.fn();
    delay(fn, 1000, 'a');
    expect(fn).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1000);
    expect(fn).toHaveBeenCalledWith('a');
  });

  it('支持多个参数', () => {
    const fn = jest.fn();
    delay(fn, 100, 'a', 'b');
    jest.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledWith('a', 'b');
  });

  it('wait 字符串会数值化', () => {
    const fn = jest.fn();
    delay(fn, '500');
    jest.advanceTimersByTime(499);
    expect(fn).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(fn).toHaveBeenCalled();
  });

  it('无效 wait 视为 0', () => {
    const fn = jest.fn();
    delay(fn, 'abc');
    jest.advanceTimersByTime(0);
    expect(fn).toHaveBeenCalled();
  });

  it('省略 wait 时立即调度', () => {
    const fn = jest.fn();
    delay(fn);
    jest.advanceTimersByTime(0);
    expect(fn).toHaveBeenCalled();
  });
});
