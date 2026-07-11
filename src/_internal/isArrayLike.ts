import isLength from './isLength';

/**
 * 判断 value 是否为类数组（含 length 且非函数）。
 *
 * @internal
 */
export default function isArrayLike(value: unknown): boolean {
  return value != null && typeof value !== 'function' && isLength((value as { length?: number }).length);
}
