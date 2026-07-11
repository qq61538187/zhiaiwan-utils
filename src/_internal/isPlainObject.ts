/**
 * 内部辅助：判断值是否为“纯对象”（由 `{}` 或 `new Object()` 创建，或原型为 null）。
 *
 * 该函数仅供库内部复用，不作为公共 API 导出。
 *
 * @internal
 */
export default function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}
