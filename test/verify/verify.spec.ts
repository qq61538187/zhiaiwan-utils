import isString from '../../src/verify/isString';
import isNumber from '../../src/verify/isNumber';
import isBoolean from '../../src/verify/isBoolean';
import isArray from '../../src/verify/isArray';
import isFunction from '../../src/verify/isFunction';
import isObject from '../../src/verify/isObject';
import isPlainObject from '../../src/verify/isPlainObject';
import isUndefined from '../../src/verify/isUndefined';
import isNull from '../../src/verify/isNull';
import isDate from '../../src/verify/isDate';
import isRegExp from '../../src/verify/isRegExp';
import isSymbol from '../../src/verify/isSymbol';
import isInteger from '../../src/verify/isInteger';
import isEmpty from '../../src/verify/isEmpty';

describe('verify/isString', () => {
  it('识别字符串', () => {
    expect(isString('abc')).toBe(true);
    expect(isString(1)).toBe(false);
  });
});

describe('verify/isNumber', () => {
  it('识别数值，含 NaN', () => {
    expect(isNumber(3)).toBe(true);
    expect(isNumber(NaN)).toBe(true);
    expect(isNumber('3')).toBe(false);
  });
});

describe('verify/isBoolean', () => {
  it('识别布尔值', () => {
    expect(isBoolean(false)).toBe(true);
    expect(isBoolean(0)).toBe(false);
  });
});

describe('verify/isArray', () => {
  it('识别数组', () => {
    expect(isArray([1, 2])).toBe(true);
    expect(isArray('ab')).toBe(false);
  });
});

describe('verify/isFunction', () => {
  it('识别函数', () => {
    expect(isFunction(() => undefined)).toBe(true);
    expect(isFunction(/re/)).toBe(false);
  });
});

describe('verify/isObject', () => {
  it('识别广义对象', () => {
    expect(isObject({})).toBe(true);
    expect(isObject([1])).toBe(true);
    expect(isObject(() => undefined)).toBe(true);
    expect(isObject(null)).toBe(false);
    expect(isObject(1)).toBe(false);
  });
});

describe('verify/isPlainObject', () => {
  it('识别普通对象', () => {
    expect(isPlainObject({ a: 1 })).toBe(true);
    expect(isPlainObject(Object.create(null))).toBe(true);
    expect(isPlainObject([1])).toBe(false);
    expect(isPlainObject(new Date())).toBe(false);
  });
});

describe('verify/isUndefined & isNull', () => {
  it('分别识别 undefined 与 null', () => {
    expect(isUndefined(undefined)).toBe(true);
    expect(isUndefined(null)).toBe(false);
    expect(isNull(null)).toBe(true);
    expect(isNull(undefined)).toBe(false);
  });
});

describe('verify/isDate & isRegExp & isSymbol', () => {
  it('识别 Date / RegExp / Symbol', () => {
    expect(isDate(new Date())).toBe(true);
    expect(isDate('2026')).toBe(false);
    expect(isRegExp(/abc/)).toBe(true);
    expect(isRegExp('/abc/')).toBe(false);
    expect(isSymbol(Symbol('x'))).toBe(true);
    expect(isSymbol('x')).toBe(false);
  });
});

describe('verify/isInteger', () => {
  it('识别整数', () => {
    expect(isInteger(3)).toBe(true);
    expect(isInteger(3.14)).toBe(false);
    expect(isInteger('3')).toBe(false);
    expect(isInteger(NaN)).toBe(false);
    expect(isInteger(Object(3) as unknown as number)).toBe(false);
  });
});

describe('verify/isEmpty', () => {
  it('识别各类空值', () => {
    expect(isEmpty(null)).toBe(true);
    expect(isEmpty(undefined)).toBe(true);
    expect(isEmpty('')).toBe(true);
    expect(isEmpty([])).toBe(true);
    expect(isEmpty({})).toBe(true);
    expect(isEmpty(new Map())).toBe(true);
    expect(isEmpty(new Set())).toBe(true);
    expect(isEmpty(1)).toBe(true);
  });

  it('识别非空值', () => {
    expect(isEmpty([1])).toBe(false);
    expect(isEmpty({ a: 1 })).toBe(false);
    expect(isEmpty('ab')).toBe(false);
    expect(isEmpty(new Map([['a', 1]]))).toBe(false);
  });

  it('识别 arguments 对象', () => {
    function emptyArgs(): boolean {
      return isEmpty(arguments);
    }
    const nonEmpty = (function (_a: number) {
      return isEmpty(arguments);
    })(1);

    expect(emptyArgs()).toBe(true);
    expect(nonEmpty).toBe(false);
  });

  it('带 length 的普通对象不按类数组判空', () => {
    expect(isEmpty({ length: 0 })).toBe(false);
  });
});
