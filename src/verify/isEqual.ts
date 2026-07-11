import baseIsEqual from '../_internal/baseIsEqual';

/**
 * 执行深比较，判断两个值是否相等。支持数组、普通对象、`Date`、`RegExp`、`Map`、`Set`、
 * `ArrayBuffer`、`DataView`、`TypedArray`、包装对象与循环引用；使用 `SameValueZero` 比较原始值。
 *
 * @param value - 要比较的值
 * @param other - 另一个值
 * @returns 若相等返回 true，否则返回 false
 *
 * @example
 * ```ts
 * isEqual({ a: [1] }, { a: [1] });
 * // => true
 *
 * isEqual(NaN, NaN);
 * // => true
 * ```
 *
 * @since 1.0.0
 * @category Verify
 */
export default function isEqual(value: unknown, other: unknown): boolean {
  return baseIsEqual(value, other, new WeakMap());
}
