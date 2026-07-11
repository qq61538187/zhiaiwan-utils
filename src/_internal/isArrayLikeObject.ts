import isArrayLike from './isArrayLike';

/**
 * 判断 value 是否为类数组对象（排除字符串与函数）。
 *
 * @internal
 */
export default function isArrayLikeObject(value: unknown): value is ArrayLike<unknown> {
  return typeof value === 'object' && value !== null && isArrayLike(value);
}
