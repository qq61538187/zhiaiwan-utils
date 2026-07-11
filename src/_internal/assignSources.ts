/**
 * 内部辅助：将 sources 的自有可枚举属性浅拷贝到 object。
 *
 * @internal
 */
export function assignSources<T extends object>(object: T, sources: unknown[], onlyUndefined: boolean): T {
  const target = (object == null ? {} : object) as Record<string, unknown>;

  for (const source of sources) {
    if (source == null || typeof source !== 'object') {
      continue;
    }
    for (const key of Object.keys(source)) {
      const value = (source as Record<string, unknown>)[key];
      if (onlyUndefined && target[key] !== undefined) {
        continue;
      }
      target[key] = value;
    }
  }

  return target as T;
}
