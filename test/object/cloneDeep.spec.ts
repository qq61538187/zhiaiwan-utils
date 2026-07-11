import cloneDeep from '../../src/object/cloneDeep';

describe('object/cloneDeep', () => {
  it('原始值原样返回', () => {
    expect(cloneDeep(1)).toBe(1);
    expect(cloneDeep('a')).toBe('a');
    expect(cloneDeep(null)).toBe(null);
    expect(cloneDeep(undefined)).toBe(undefined);
  });

  it('深拷贝嵌套对象与数组', () => {
    const obj = { a: [{ b: 1 }], c: { d: 2 } };
    const copy = cloneDeep(obj);
    expect(copy).toEqual(obj);
    expect(copy).not.toBe(obj);
    expect(copy.a).not.toBe(obj.a);
    expect(copy.a[0]).not.toBe(obj.a[0]);
    copy.a[0].b = 99;
    expect(obj.a[0].b).toBe(1);
  });

  it('拷贝 Date 与 RegExp', () => {
    const date = new Date(1000);
    const re = /abc/gi;
    re.lastIndex = 2;
    const copyDate = cloneDeep(date);
    const copyRe = cloneDeep(re);
    expect(copyDate).not.toBe(date);
    expect(copyDate.getTime()).toBe(1000);
    expect(copyRe).not.toBe(re);
    expect(copyRe.source).toBe('abc');
    expect(copyRe.flags).toBe('gi');
    expect(copyRe.lastIndex).toBe(2);
  });

  it('拷贝 Map 与 Set', () => {
    const map = new Map<string, { v: number }>([['k', { v: 1 }]]);
    const set = new Set([{ v: 2 }]);
    const copyMap = cloneDeep(map);
    const copySet = cloneDeep(set);
    expect(copyMap).not.toBe(map);
    expect(copyMap.get('k')).not.toBe(map.get('k'));
    expect(copyMap.get('k')).toEqual({ v: 1 });
    expect(copySet).not.toBe(set);
    expect([...copySet][0]).not.toBe([...set][0]);
    expect([...copySet][0]).toEqual({ v: 2 });
  });

  it('处理循环引用', () => {
    const obj: Record<string, unknown> = { a: 1 };
    obj.self = obj;
    const copy = cloneDeep(obj);
    expect(copy).not.toBe(obj);
    expect(copy.self).toBe(copy);
    expect(copy.a).toBe(1);
  });

  it('保留 Symbol 键', () => {
    const sym = Symbol('s');
    const obj = { [sym]: { n: 1 } };
    const copy = cloneDeep(obj);
    expect(copy[sym]).toEqual({ n: 1 });
    expect(copy[sym]).not.toBe(obj[sym]);
  });

  it('函数原样返回', () => {
    const fn = () => 1;
    expect(cloneDeep(fn)).toBe(fn);
  });

  it('拷贝 ArrayBuffer、DataView 与 TypedArray', () => {
    const buffer = new ArrayBuffer(4);
    const view = new Uint8Array(buffer);
    view[0] = 1;
    view[3] = 4;

    const copyBuffer = cloneDeep(buffer);
    expect(copyBuffer).not.toBe(buffer);
    expect(new Uint8Array(copyBuffer)).toEqual(new Uint8Array(buffer));

    const copyView = cloneDeep(view);
    expect(copyView).not.toBe(view);
    expect(copyView).toEqual(view);
    copyView[0] = 9;
    expect(view[0]).toBe(1);

    const dataView = new DataView(buffer);
    const copyDataView = cloneDeep(dataView);
    expect(copyDataView).not.toBe(dataView);
    expect(copyDataView.byteLength).toBe(dataView.byteLength);
    expect(copyDataView.getUint8(3)).toBe(4);
  });

  it('拷贝 Error', () => {
    const error = new Error('boom');
    const copy = cloneDeep(error);
    expect(copy).not.toBe(error);
    expect(copy.message).toBe('boom');
    expect(copy.name).toBe('Error');
  });

  it('WeakMap 与 WeakSet 原样返回', () => {
    const weakMap = new WeakMap([[{}, 1]]);
    const weakSet = new WeakSet([{}]);
    expect(cloneDeep(weakMap)).toBe(weakMap);
    expect(cloneDeep(weakSet)).toBe(weakSet);
  });
});
