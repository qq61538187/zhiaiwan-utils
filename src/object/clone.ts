import baseClone from '../_internal/baseClone';

/**
 * 创建 `value` 的浅拷贝。数组、Map、Set 会复制一层容器；
 * `ArrayBuffer` 会复制字节；`TypedArray` 共享底层 buffer；嵌套引用仍与源值共享。
 *
 * @param value - 要拷贝的值
 * @returns 浅拷贝后的新值
 *
 * @example
 * ```ts
 * const obj = { a: { b: 1 } };
 * const copy = zhiaiwanUtils.clone(obj);
 * copy.a.b = 2;
 * obj.a.b;
 * // => 2
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function clone<T>(value: T): T {
  return baseClone(value);
}
