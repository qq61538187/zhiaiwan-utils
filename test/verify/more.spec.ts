import isMap from '../../src/verify/isMap';
import isSet from '../../src/verify/isSet';
import isError from '../../src/verify/isError';

describe('verify/isMap & isSet', () => {
  it('区分 Map 与 Set', () => {
    expect(isMap(new Map())).toBe(true);
    expect(isMap(new Set())).toBe(false);
    expect(isSet(new Set())).toBe(true);
    expect(isSet(new Map())).toBe(false);
  });
});

describe('verify/isError', () => {
  it('识别错误对象', () => {
    expect(isError(new Error('x'))).toBe(true);
    expect(isError(new TypeError('x'))).toBe(true);
    expect(isError('Error')).toBe(false);
  });
});
