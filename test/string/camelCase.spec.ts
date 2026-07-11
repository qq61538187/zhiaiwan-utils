import camelCase from '../../src/string/camelCase';

describe('string/camelCase', () => {
  it('空格分隔转 camelCase', () => {
    expect(camelCase('Foo Bar')).toBe('fooBar');
  });

  it('下划线分隔转 camelCase', () => {
    expect(camelCase('__FOO_BAR__')).toBe('fooBar');
  });

  it('已是 camelCase 保持语义', () => {
    expect(camelCase('fooBar')).toBe('fooBar');
  });

  it('XMLHttpRequest 分词', () => {
    expect(camelCase('XMLHttpRequest')).toBe('xmlHttpRequest');
  });

  it('空值返回空字符串', () => {
    expect(camelCase()).toBe('');
  });
});
