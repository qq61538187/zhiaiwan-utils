import baseClone from '../_internal/baseClone';

/**
 * 递归创建 `value` 的深拷贝。支持数组、普通对象、`Date`、`RegExp`、`Map`、`Set`、
 * `ArrayBuffer`、`DataView`、`TypedArray`、`Error`、包装对象以及循环引用；
 * `WeakMap`/`WeakSet` 与函数会原样返回。
 *
 * @param value - 要深拷贝的值
 * @returns 深拷贝后的新值
 *
 * @example
 * ```ts
 * const obj = { a: [{ b: 1 }] };
 * const copy = zhiaiwanUtils.cloneDeep(obj);
 * copy.a[0].b = 2;
 * obj.a[0].b;
 * // => 1
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function cloneDeep<T>(value: T): T {
  return baseClone(value, new WeakMap(), { deep: true });
}
