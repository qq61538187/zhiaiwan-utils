import isArguments from './isArguments';

/**
 * 判断 value 是否可按 Lodash flatten 规则展开（数组或 arguments）。
 *
 * @internal
 */
export default function isFlattenable(value: unknown): boolean {
  return Array.isArray(value) || isArguments(value);
}
