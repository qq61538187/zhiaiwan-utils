import defer from '../../src/util/defer';

describe('util/defer', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('在当前调用栈清空后调用函数', () => {
    const fn = jest.fn();
    defer(fn, 'deferred');
    expect(fn).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(fn).toHaveBeenCalledWith('deferred');
  });

  it('支持多个参数', () => {
    const fn = jest.fn();
    defer(fn, 'a', 'b');
    jest.advanceTimersByTime(1);
    expect(fn).toHaveBeenCalledWith('a', 'b');
  });
});
