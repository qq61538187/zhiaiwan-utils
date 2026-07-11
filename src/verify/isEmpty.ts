import isArguments from '../_internal/isArguments';
import isArrayLike from '../_internal/isArrayLike';

/**
 * 检查 value 是否为空。判定规则：`null` / `undefined`、长度为 0 的数组/字符串/`arguments`、
 * size 为 0 的 Map / Set、没有自身可枚举属性的对象，均视为空；布尔值与数字等原始值同样视为空。
 *
 * @param value - 要检查的值
 * @returns 如果 value 为空，返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isEmpty(null);      // => true
 * isEmpty('');        // => true
 * isEmpty([]);        // => true
 * isEmpty({});        // => true
 * isEmpty([1, 2, 3]); // => false
 * isEmpty({ a: 1 });  // => false
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isEmpty(value: unknown): boolean {
  if (value == null) {
    return true;
  }

  if (
    isArrayLike(value) &&
    (Array.isArray(value) || typeof value === 'string' || isArguments(value))
  ) {
    return (value as ArrayLike<unknown>).length === 0;
  }

  if (value instanceof Map || value instanceof Set) {
    return value.size === 0;
  }

  if (typeof value === 'object') {
    return Object.keys(value as Record<string, unknown>).length === 0;
  }

  return true;
}
