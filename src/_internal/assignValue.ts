/**
 * 安全赋值，避免 __proto__ 污染，对齐 Lodash assignValue。
 *
 * @internal
 */
export default function assignValue(
  object: Record<PropertyKey, unknown>,
  key: PropertyKey,
  value: unknown,
): void {
  if (key === '__proto__') {
    Object.defineProperty(object, key, {
      configurable: true,
      enumerable: true,
      value,
      writable: true,
    });
    return;
  }
  object[key] = value;
}
