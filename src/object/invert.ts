import { baseForOwn } from '../_internal/baseForOwn';

/**
 * 反转 object 的键值；重复值时后者覆盖前者。
 *
 * @param object - 源对象
 * @returns 键值反转后的新对象
 *
 * @example
 * ```ts
 * zhiaiwanUtils.invert({ a: 1, b: 2, c: 1 });
 * // => { '1': 'c', '2': 'b' }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function invert(object: object | null | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (object == null) {
    return result;
  }

  baseForOwn(object, (value, key) => {
    let normalized = value;
    if (value != null && typeof (value as { toString?: () => string }).toString !== 'function') {
      normalized = Object.prototype.toString.call(value);
    }
    result[String(normalized)] = key;
    return undefined;
  });

  return result;
}
