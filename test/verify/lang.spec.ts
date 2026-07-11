import isArguments from '../../src/verify/isArguments';
import isArrayBuffer from '../../src/verify/isArrayBuffer';
import isTypedArray from '../../src/verify/isTypedArray';
import isBuffer from '../../src/verify/isBuffer';
import isElement from '../../src/verify/isElement';
import isNil from '../../src/verify/isNil';
import isNative from '../../src/verify/isNative';
import isWeakMap from '../../src/verify/isWeakMap';
import isWeakSet from '../../src/verify/isWeakSet';
import isLength from '../../src/verify/isLength';

describe('verify/isArguments', () => {
  it('识别 arguments 对象', () => {
    function check(): boolean {
      return isArguments(arguments);
    }
    expect(check()).toBe(true);
    expect(isArguments([1, 2, 3])).toBe(false);
  });
});

describe('verify/isArrayBuffer & isTypedArray', () => {
  it('识别二进制类型', () => {
    expect(isArrayBuffer(new ArrayBuffer(2))).toBe(true);
    expect(isArrayBuffer(new Uint8Array(2))).toBe(false);

    const view = new Uint8Array(2);
    expect(isTypedArray(view)).toBe(true);
    expect(isTypedArray(new DataView(new ArrayBuffer(2)))).toBe(false);
  });
});

describe('verify/isBuffer', () => {
  it('非 Node 环境返回 false', () => {
    expect(isBuffer(new Uint8Array(2))).toBe(false);
  });
});

describe('verify/isNil', () => {
  it('识别 null 与 undefined', () => {
    expect(isNil(null)).toBe(true);
    expect(isNil(undefined)).toBe(true);
    expect(isNil('')).toBe(false);
  });
});

describe('verify/isNative', () => {
  it('识别原生函数', () => {
    expect(isNative(Array.prototype.push)).toBe(true);
    expect(isNative(() => undefined)).toBe(false);
  });
});

describe('verify/isWeakMap & isWeakSet', () => {
  it('识别弱集合', () => {
    expect(isWeakMap(new WeakMap())).toBe(true);
    expect(isWeakMap(new Map())).toBe(false);
    expect(isWeakSet(new WeakSet())).toBe(true);
    expect(isWeakSet(new Set())).toBe(false);
  });
});

describe('verify/isLength', () => {
  it('识别合法长度', () => {
    expect(isLength(0)).toBe(true);
    expect(isLength(3)).toBe(true);
    expect(isLength(-1)).toBe(false);
    expect(isLength(1.5)).toBe(false);
  });
});

describe('verify/isElement', () => {
  it('识别 DOM Element', () => {
    const element = { nodeType: 1 };
    expect(isElement(element)).toBe(true);
    expect(isElement({ nodeType: 3 })).toBe(false);
    expect(isElement(null)).toBe(false);
  });
});
