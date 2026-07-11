import partial from '../../src/function/partial';
import partialRight from '../../src/function/partialRight';
import { partialPlaceholder } from '../../src/function/partial';

describe('function/partial', () => {
  it('预置参数到函数前部', () => {
    const greet = (greeting: string, name: string) => `${greeting}, ${name}!`;
    const sayHello = partial(greet, 'hello');
    expect(sayHello('fred')).toBe('hello, fred!');
  });

  it('保留 this', () => {
    const ctx = { prefix: 'hi' };
    function greet(this: { prefix: string }, name: string) {
      return `${this.prefix}, ${name}`;
    }
    const bound = partial(greet, 'there');
    expect(bound.call(ctx)).toBe('hi, there');
  });

  it('非函数入参抛出 TypeError', () => {
    expect(() => partial(null as never)).toThrow(TypeError);
  });

  it('支持 placeholder 占位', () => {
    const fn = (a: number, b: number, c: number) => [a, b, c];
    const preset = partial(fn, partialPlaceholder, 2);
    expect(preset(1, 3)).toEqual([1, 2, 3]);
  });
});

describe('function/partialRight', () => {
  it('预置参数到函数尾部', () => {
    const greet = (greeting: string, name: string) => `${greeting}, ${name}!`;
    const greetFred = partialRight(greet, 'fred');
    expect(greetFred('hi')).toBe('hi, fred!');
  });

  it('非函数入参抛出 TypeError', () => {
    expect(() => partialRight(null as never)).toThrow(TypeError);
  });

  it('支持 placeholder 占位', () => {
    const fn = (a: number, b: number, c: number) => [a, b, c];
    const preset = partialRight(fn, 2, partialPlaceholder);
    expect(preset(1, 3)).toEqual([1, 2, 3]);
  });
});
