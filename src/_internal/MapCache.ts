/**
 * 内部辅助：memoize 默认缓存，接口对齐 Lodash MapCache。
 *
 * @internal
 */
export default class MapCache<T = unknown> {
  private readonly store = new Map<unknown, T>();

  clear(): void {
    this.store.clear();
  }

  delete(key: unknown): boolean {
    return this.store.delete(key);
  }

  get(key: unknown): T | undefined {
    return this.store.get(key);
  }

  has(key: unknown): boolean {
    return this.store.has(key);
  }

  set(key: unknown, value: T): this {
    this.store.set(key, value);
    return this;
  }
}
