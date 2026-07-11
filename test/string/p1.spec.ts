import pad from '../../src/string/pad';
import padStart from '../../src/string/padStart';
import padEnd from '../../src/string/padEnd';
import escape from '../../src/string/escape';
import unescape from '../../src/string/unescape';
import repeat from '../../src/string/repeat';

describe('string/pad', () => {
  it('两端填充到目标长度', () => {
    expect(pad('abc', 8)).toBe('  abc   ');
    expect(pad('abc', 8, '_-')).toBe('_-abc_-_');
  });

  it('长度不足时原样返回', () => {
    expect(pad('abcdef', 3)).toBe('abcdef');
  });

  it('length 归一化对齐 toLength', () => {
    expect(pad('abc', -1)).toBe('abc');
    expect(pad('abc', 3.7)).toBe('abc');
  });
});

describe('string/padStart', () => {
  it('开头填充到目标长度', () => {
    expect(padStart('abc', 6)).toBe('   abc');
    expect(padStart('abc', 6, '_-')).toBe('_-_abc');
  });
});

describe('string/padEnd', () => {
  it('末尾填充到目标长度', () => {
    expect(padEnd('abc', 6)).toBe('abc   ');
    expect(padEnd('abc', 6, '_-')).toBe('abc_-_');
  });
});

describe('string/escape', () => {
  it('转义 HTML 特殊字符', () => {
    expect(escape('a & b < c > d "e" \'f\'')).toBe('a &amp; b &lt; c &gt; d &quot;e&quot; &#39;f&#39;');
  });
});

describe('string/unescape', () => {
  it('反转义 HTML 实体', () => {
    expect(unescape('a &amp; b &lt; c &gt; d &quot;e&quot; &#39;f&#39;')).toBe('a & b < c > d "e" \'f\'');
  });
});

describe('string/repeat', () => {
  it('重复字符串', () => {
    expect(repeat('*', 3)).toBe('***');
    expect(repeat('abc', 2)).toBe('abcabc');
  });

  it('次数小于 1 返回空字符串', () => {
    expect(repeat('abc', 0)).toBe('');
    expect(repeat('abc', -1)).toBe('');
  });

  it('支持 -0 转字符串', () => {
    expect(repeat(-0, 1)).toBe('-0');
  });
});
