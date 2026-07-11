import forEach from '../../src/array/forEach';
import forEachRight from '../../src/array/forEachRight';

describe('array/forEach', () => {
  it('正序遍历数组', () => {
    const collected: number[] = [];
    const array = [1, 2, 3];
    expect(    forEach(array, (value) => {
      collected.push(value as number);
    })).toBe(array);
    expect(collected).toEqual([1, 2, 3]);
  });

  it('返回 false 中断遍历', () => {
    const collected: number[] = [];
    forEach([1, 2, 3], (value) => {
      collected.push(value as number);
      if (value === 2) {
        return false;
      }
    });
    expect(collected).toEqual([1, 2]);
  });

  it('返回 undefined 不中断', () => {
    const collected: number[] = [];
    forEach([1, 2, 3], (value) => {
      collected.push(value as number);
      return undefined;
    });
    expect(collected).toEqual([1, 2, 3]);
  });

  it('遍历对象自有属性', () => {
    const collected: Array<[string, number]> = [];
    const object = { a: 1, b: 2 };
    expect(forEach(object, (value, key) => {
      collected.push([key as string, value as number]);
    })).toBe(object);
    expect(collected).toEqual([
      ['a', 1],
      ['b', 2],
    ]);
  });

  it('遍历字符串按 code point', () => {
    const collected: string[] = [];
    forEach('a😀b', (char) => {
      collected.push(char as string);
    });
    expect(collected).toEqual(['a', '😀', 'b']);
  });

  it('null 原样返回', () => {
    const iteratee = jest.fn();
    expect(forEach(null, iteratee)).toBeNull();
    expect(iteratee).not.toHaveBeenCalled();
  });
});

describe('array/forEachRight', () => {
  it('逆序遍历数组', () => {
    const collected: number[] = [];
    forEachRight([1, 2, 3], (value) => {
      collected.push(value as number);
    });
    expect(collected).toEqual([3, 2, 1]);
  });

  it('返回 false 中断遍历', () => {
    const collected: number[] = [];
    forEachRight([1, 2, 3], (value) => {
      collected.push(value as number);
      if (value === 2) {
        return false;
      }
    });
    expect(collected).toEqual([3, 2]);
  });

  it('逆序遍历对象键', () => {
    const collected: string[] = [];
    forEachRight({ a: 1, b: 2, c: 3 }, (_, key) => {
      collected.push(key as string);
    });
    expect(collected).toEqual(['c', 'b', 'a']);
  });

  it('逆序遍历字符串', () => {
    const collected: string[] = [];
    forEachRight('abc', (char) => {
      collected.push(char as string);
    });
    expect(collected).toEqual(['c', 'b', 'a']);
  });
});
