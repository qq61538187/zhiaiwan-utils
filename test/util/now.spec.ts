import now from '../../src/util/now';

describe('util/now', () => {
  it('返回 Date.now() 毫秒时间戳', () => {
    const timestamp = 1_700_000_000_000;
    jest.spyOn(Date, 'now').mockReturnValue(timestamp);
    expect(now()).toBe(timestamp);
    expect(now()).toBe(Date.now());
  });
});
