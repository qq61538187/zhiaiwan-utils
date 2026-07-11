import { getPathValue } from '../_internal/basePath';
import toPath from '../_internal/toPath';

function isKey(value: string): boolean {
  return value !== '' && !value.includes('.') && !value.includes('[');
}

/**
 * 创建读取 object 指定路径值的访问器函数。
 *
 * @param path - 属性路径
 * @returns 访问器函数
 *
 * @example
 * ```ts
 * zhiaiwanUtils.property('a')({ a: 1 });
 * // => 1
 * ```
 *
 * @since 1.0.0
 * @category Util
 */
export default function property(
  path: string | ReadonlyArray<string | number>,
): (object: unknown) => unknown {
  if (typeof path === 'string' && isKey(path)) {
    return (object: unknown) =>
      object == null ? undefined : (object as Record<string, unknown>)[path];
  }

  const keys = toPath(path);
  return (object: unknown) => getPathValue(object, keys);
}
