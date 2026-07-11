import toArray from '../../src/convert/toArray';
import toFinite from '../../src/convert/toFinite';
import toInteger from '../../src/convert/toInteger';
import toLength from '../../src/convert/toLength';
import toLower from '../../src/convert/toLower';
import toNumber from '../../src/convert/toNumber';
import toPairs from '../../src/convert/toPairs';
import toPairsIn from '../../src/convert/toPairsIn';
import toPath from '../../src/convert/toPath';
import toPlainObject from '../../src/convert/toPlainObject';
import toSafeInteger from '../../src/convert/toSafeInteger';
import toString from '../../src/convert/toString';
import toUpper from '../../src/convert/toUpper';

describe('convert/toNumber', () => {
  it('原样返回 number', () => {
    expect(toNumber(3.2)).toBe(3.2);
  });

  it('解析数字字符串', () => {
    expect(toNumber('3.2')).toBe(3.2);
    expect(toNumber('')).toBe(0);
  });

  it('解析进制字符串', () => {
    expect(toNumber('0b101')).toBe(5);
    expect(toNumber('0o10')).toBe(8);
  });

  it('非法十六进制返回 NaN', () => {
    expect(toNumber('-0x1')).toBeNaN();
  });

  it('Symbol 返回 NaN', () => {
    expect(toNumber(Symbol('a'))).toBeNaN();
  });
});

describe('convert/toFinite', () => {
  it('有限值原样返回', () => {
    expect(toFinite(3.2)).toBe(3.2);
    expect(toFinite('3.2')).toBe(3.2);
  });

  it('Infinity 截断为 MAX_VALUE', () => {
    expect(toFinite(Infinity)).toBe(Number.MAX_VALUE);
    expect(toFinite(-Infinity)).toBe(-Number.MAX_VALUE);
  });

  it('NaN 转为 0', () => {
    expect(toFinite(NaN)).toBe(0);
    expect(toFinite('x')).toBe(0);
  });
});

describe('convert/toInteger', () => {
  it('向 0 取整', () => {
    expect(toInteger(3.7)).toBe(3);
    expect(toInteger(-3.7)).toBe(-3);
    expect(toInteger('3.7')).toBe(3);
  });

  it('NaN 转为 0，Infinity 经 toFinite 截断后取整', () => {
    expect(toInteger(NaN)).toBe(0);
    expect(toInteger(Infinity)).toBe(Number.MAX_VALUE);
  });
});

describe('convert/toSafeInteger', () => {
  it('安全范围内原样返回', () => {
    expect(toSafeInteger(3)).toBe(3);
    expect(toSafeInteger('3')).toBe(3);
  });

  it('超出范围截断到边界', () => {
    expect(toSafeInteger(Number.MAX_SAFE_INTEGER + 1)).toBe(Number.MAX_SAFE_INTEGER);
    expect(toSafeInteger(Number.MIN_SAFE_INTEGER - 1)).toBe(Number.MIN_SAFE_INTEGER);
  });
});

describe('convert/toLength', () => {
  it('转为合法长度', () => {
    expect(toLength(3.7)).toBe(3);
    expect(toLength(-1)).toBe(0);
    expect(toLength(4294967296)).toBe(4294967295);
  });
});

describe('convert/toArray', () => {
  it('null/undefined 返回空数组', () => {
    expect(toArray(null)).toEqual([]);
    expect(toArray(undefined)).toEqual([]);
  });

  it('类数组与字符串按元素复制', () => {
    expect(toArray([1, 2])).toEqual([1, 2]);
    expect(toArray('abc')).toEqual(['a', 'b', 'c']);
  });

  it('对象返回 values', () => {
    expect(toArray({ a: 1, b: 2 })).toEqual([1, 2]);
  });

  it('Map/Set 对齐 Lodash', () => {
    expect(toArray(new Map([['a', 1], ['b', 2]]))).toEqual([1, 2]);
    expect(toArray(new Set([1, 2]))).toEqual([1, 2]);
  });

  it('其他值包装为单元素数组', () => {
    expect(toArray(1)).toEqual([1]);
  });
});

describe('convert/toString', () => {
  it('null/undefined 转为空字符串', () => {
    expect(toString(null)).toBe('');
    expect(toString(undefined)).toBe('');
  });

  it('保留 -0 符号', () => {
    expect(toString(-0)).toBe('-0');
  });

  it('Symbol 使用原生 toString', () => {
    const sym = Symbol('a');
    expect(toString(sym)).toBe(Symbol.prototype.toString.call(sym));
  });
});

describe('convert/toPath', () => {
  it('解析点号与方括号路径', () => {
    expect(toPath('a.b[0].c')).toEqual(['a', 'b', '0', 'c']);
    expect(toPath(['a', 0, 'c'])).toEqual(['a', '0', 'c']);
  });
});

describe('convert/toPlainObject', () => {
  it('复制可枚举属性（含继承）', () => {
    const parent = { a: 1 };
    const child = Object.create(parent);
    child.b = 2;
    expect(toPlainObject(child)).toEqual({ a: 1, b: 2 });
  });

  it('非对象返回空对象', () => {
    expect(toPlainObject(null)).toEqual({});
    expect(toPlainObject(1)).toEqual({});
  });
});

describe('convert/toPairs', () => {
  it('自有属性转键值对', () => {
    expect(toPairs({ a: 1, b: 2 })).toEqual([
      ['a', 1],
      ['b', 2],
    ]);
  });

  it('null/undefined 返回空数组', () => {
    expect(toPairs(null)).toEqual([]);
  });
});

describe('convert/toPairsIn', () => {
  it('含继承属性', () => {
    const parent = { a: 1 };
    const child = Object.create(parent);
    child.b = 2;
    expect(toPairsIn(child)).toEqual([
      ['b', 2],
      ['a', 1],
    ]);
  });
});

describe('convert/toLower', () => {
  it('转小写', () => {
    expect(toLower('--Foo-Bar--')).toBe('--foo-bar--');
    expect(toLower(null)).toBe('');
  });
});

describe('convert/toUpper', () => {
  it('转大写', () => {
    expect(toUpper('--Foo-Bar--')).toBe('--FOO-BAR--');
    expect(toUpper(null)).toBe('');
  });
});
