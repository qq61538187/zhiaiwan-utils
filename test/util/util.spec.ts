import noop from '../../src/util/noop';

describe('util/noop', () => {
  it('返回 undefined', () => {
    expect(noop()).toBeUndefined();
  });
});
