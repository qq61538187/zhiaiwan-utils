import trim from '../../src/string/trim';
import trimStart from '../../src/string/trimStart';
import trimEnd from '../../src/string/trimEnd';
import startsWith from '../../src/string/startsWith';
import endsWith from '../../src/string/endsWith';

describe('string/trim', () => {
  it('移除两端空白', () => {
    expect(trim('  abc  ')).toBe('abc');
    expect(trim(null)).toBe('');
  });

  it('按 chars 移除两端字符', () => {
    expect(trim('-_-abc-_-', '_-')).toBe('abc');
  });
});

describe('string/trimStart', () => {
  it('移除开头空白', () => {
    expect(trimStart('  abc  ')).toBe('abc  ');
  });

  it('按 chars 移除开头字符', () => {
    expect(trimStart('-_-abc-_-', '_-')).toBe('abc-_-');
  });
});

describe('string/trimEnd', () => {
  it('移除末尾空白', () => {
    expect(trimEnd('  abc  ')).toBe('  abc');
  });

  it('按 chars 移除末尾字符', () => {
    expect(trimEnd('-_-abc-_-', '_-')).toBe('-_-abc');
  });
});

describe('string/startsWith', () => {
  it('检测前缀', () => {
    expect(startsWith('abc', 'a')).toBe(true);
    expect(startsWith('abc', 'b')).toBe(false);
    expect(startsWith('abc', 'ab')).toBe(true);
  });

  it('支持 position', () => {
    expect(startsWith('abc', 'b', 1)).toBe(true);
    expect(startsWith('abc', 'a', 1)).toBe(false);
  });

  it('position 使用 toInteger 归一化', () => {
    expect(startsWith('abc', 'a', Number.NaN)).toBe(true);
    expect(startsWith('abc', 'ab', 3.7)).toBe(false);
  });

  it('非字符串入参会转为字符串', () => {
    expect(startsWith(12345, '12')).toBe(true);
  });
});

describe('string/endsWith', () => {
  it('检测后缀', () => {
    expect(endsWith('abc', 'c')).toBe(true);
    expect(endsWith('abc', 'b')).toBe(false);
    expect(endsWith('abc', 'bc')).toBe(true);
  });

  it('支持 position', () => {
    expect(endsWith('abc', 'b', 2)).toBe(true);
    expect(endsWith('abc', 'c', 2)).toBe(false);
  });

  it('position 使用 toInteger 归一化', () => {
    expect(endsWith('abc', 'bc', Number.NaN)).toBe(false);
    expect(endsWith('abc', 'ab', 2.9)).toBe(true);
  });

  it('非字符串入参会转为字符串', () => {
    expect(endsWith(12345, '45')).toBe(true);
  });
});
