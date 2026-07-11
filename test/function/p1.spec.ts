import before from '../../src/function/before';
import after from '../../src/function/after';

describe('function/before', () => {
  it('限制调用次数', () => {
    let count = 0;
    const limited = before(3, () => ++count);
    expect(limited()).toBe(1);
    expect(limited()).toBe(2);
    expect(limited()).toBe(2);
    expect(count).toBe(2);
  });
});

describe('function/after', () => {
  it('延迟执行', () => {
    let count = 0;
    const delayed = after(3, () => ++count);
    expect(delayed()).toBeUndefined();
    expect(delayed()).toBeUndefined();
    expect(delayed()).toBe(1);
    expect(delayed()).toBe(2);
  });
});
