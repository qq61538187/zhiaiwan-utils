import uniqueId from '../../src/util/uniqueId';

describe('util/uniqueId', () => {
  it('生成递增 ID', () => {
    const first = uniqueId();
    const second = uniqueId();
    expect(Number(second)).toBe(Number(first) + 1);
  });

  it('支持前缀', () => {
    const id = uniqueId('contact_');
    expect(id.startsWith('contact_')).toBe(true);
    expect(Number(id.slice('contact_'.length))).toBeGreaterThan(0);
  });

  it('null 与 undefined 前缀视为空字符串', () => {
    const id = uniqueId(null);
    expect(id).toMatch(/^\d+$/);
  });
});
