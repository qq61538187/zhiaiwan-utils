import capitalize from '../../src/string/capitalize';
import lowerCase from '../../src/string/lowerCase';
import upperFirst from '../../src/string/upperFirst';

describe('string/capitalize', () => {
  it('首字母大写其余小写', () => {
    expect(capitalize('FRED')).toBe('Fred');
  });
});

describe('string/lowerCase', () => {
  it('转空格小写', () => {
    expect(lowerCase('--Foo-Bar--')).toBe('foo bar');
    expect(lowerCase('fooBar')).toBe('foo bar');
  });
});

describe('string/upperFirst', () => {
  it('首字符大写', () => {
    expect(upperFirst('fred')).toBe('Fred');
    expect(upperFirst()).toBe('');
  });
});
