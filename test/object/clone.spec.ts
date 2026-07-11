import clone from '../../src/object/clone';

describe('object/clone', () => {
  it('原始值原样返回', () => {
    expect(clone(1)).toBe(1);
    expect(clone('a')).toBe('a');
    expect(clone(null)).toBe(null);
  });

  it('浅拷贝对象与数组', () => {
    const nested = { b: 1 };
    const obj = { a: nested, list: [1] };
    const copy = clone(obj);
    expect(copy).toEqual(obj);
    expect(copy).not.toBe(obj);
    expect(copy.a).toBe(nested);
    expect(copy.list).toBe(obj.list);
  });

  it('数组顶层浅拷贝为新引用', () => {
    const list = [1, 2];
    const copy = clone(list);
    expect(copy).toEqual(list);
    expect(copy).not.toBe(list);
  });

  it('拷贝 Date 与 RegExp', () => {
    const date = new Date(1000);
    const re = /abc/gi;
    re.lastIndex = 2;
    const copyDate = clone(date);
    const copyRe = clone(re);
    expect(copyDate).not.toBe(date);
    expect(copyDate.getTime()).toBe(1000);
    expect(copyRe).not.toBe(re);
    expect(copyRe.flags).toBe('gi');
    expect(copyRe.lastIndex).toBe(2);
  });

  it('拷贝 Map 与 Set 为浅拷贝', () => {
    const inner = { v: 1 };
    const map = new Map([['k', inner]]);
    const set = new Set([inner]);
    const copyMap = clone(map);
    const copySet = clone(set);
    expect(copyMap).not.toBe(map);
    expect(copyMap.get('k')).toBe(inner);
    expect(copySet).not.toBe(set);
    expect([...copySet][0]).toBe(inner);
  });

  it('拷贝 ArrayBuffer、TypedArray 与 Error', () => {
    const buffer = new ArrayBuffer(4);
    const view = new Uint8Array(buffer);
    view[0] = 1;

    const copyBuffer = clone(buffer);
    expect(copyBuffer).not.toBe(buffer);
    expect(new Uint8Array(copyBuffer)).toEqual(new Uint8Array(buffer));

    const copyView = clone(view);
    expect(copyView).not.toBe(view);
    expect(copyView.buffer).toBe(buffer);

    const error = new TypeError('bad');
    const copyError = clone(error);
    expect(copyError).not.toBe(error);
    expect(copyError.message).toBe('bad');
    expect(copyError.name).toBe('TypeError');
  });

  it('拷贝包装对象', () => {
    const num = Object(1);
    const copy = clone(num);
    expect(copy).not.toBe(num);
    expect(copy.valueOf()).toBe(1);
  });
});
