import kebabCase from '../../src/string/kebabCase';
import snakeCase from '../../src/string/snakeCase';

describe('string/kebabCase', () => {
  it('空格分隔转 kebab-case', () => {
    expect(kebabCase('Foo Bar')).toBe('foo-bar');
  });

  it('camelCase 转 kebab-case', () => {
    expect(kebabCase('fooBar')).toBe('foo-bar');
  });

  it('下划线包裹转 kebab-case', () => {
    expect(kebabCase('__FOO_BAR__')).toBe('foo-bar');
  });

  it('XMLHttpRequest 分词', () => {
    expect(kebabCase('XMLHttpRequest')).toBe('xml-http-request');
  });

  it('去除变音符号', () => {
    expect(kebabCase('déjà vu')).toBe('deja-vu');
  });

  it('空值返回空字符串', () => {
    expect(kebabCase()).toBe('');
    expect(kebabCase(null)).toBe('');
  });
});

describe('string/snakeCase', () => {
  it('空格分隔转 snake_case', () => {
    expect(snakeCase('Foo Bar')).toBe('foo_bar');
  });

  it('camelCase 转 snake_case', () => {
    expect(snakeCase('fooBar')).toBe('foo_bar');
  });

  it('下划线包裹转 snake_case', () => {
    expect(snakeCase('__FOO_BAR__')).toBe('foo_bar');
  });

  it('XMLHttpRequest 分词', () => {
    expect(snakeCase('XMLHttpRequest')).toBe('xml_http_request');
  });

  it('去除变音符号', () => {
    expect(snakeCase('déjà vu')).toBe('deja_vu');
  });

  it('空值返回空字符串', () => {
    expect(snakeCase()).toBe('');
    expect(snakeCase(null)).toBe('');
  });
});
