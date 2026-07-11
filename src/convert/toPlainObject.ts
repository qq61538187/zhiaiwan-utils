function keysIn(object: object): string[] {
  const result: string[] = [];
  for (const key in object) {
    result.push(key);
  }
  return result;
}

/**
 * 将 value 转为普通对象，复制可枚举属性（含继承属性）。
 *
 * @param value - 待转换的值
 * @returns 普通对象
 *
 * @example
 * ```ts
 * class Foo {
 *   a = 1;
 * }
 * toPlainObject(new Foo());
 * // => { a: 1 }
 * ```
 *
 * @since 1.0.0
 * @category Convert
 */
export default function toPlainObject(value: unknown): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  if (value == null || typeof value !== 'object') {
    return result;
  }
  const keys = keysIn(value);
  for (const key of keys) {
    result[key] = (value as Record<string, unknown>)[key];
  }
  return result;
}
