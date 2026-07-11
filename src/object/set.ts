import isIndex from '../_internal/isIndex';
import toPath from '../_internal/toPath';

type NestedContainer = Record<string, unknown> | unknown[];

function createNestedValue(nextKey: string): NestedContainer {
  return isIndex(nextKey) ? [] : {};
}

function assignValue(container: NestedContainer, key: string, value: unknown): void {
  if (Array.isArray(container) && isIndex(key)) {
    const index = Number(key);
    container[index] = value;
    if (index >= container.length) {
      container.length = index + 1;
    }
    return;
  }
  (container as Record<string, unknown>)[key] = value;
}

function getNestedValue(container: NestedContainer, key: string): unknown {
  return (container as Record<string, unknown>)[key];
}

/**
 * 设置 object 上 path 路径对应的值。若中间路径不存在会自动创建对象或数组
 * （下一级为数字下标时创建数组）；当 object 为 null 或 undefined 时会创建并返回新对象。
 *
 * @param object - 要修改的对象
 * @param path - 属性路径，支持 `'a.b[0].c'` 字符串或键数组
 * @param value - 要设置的值
 * @returns 修改后的 object（可能与入参为同一引用）
 *
 * @example
 * ```ts
 * const obj = { a: [{ b: 2 }] };
 * set(obj, 'a[0].b', 3);
 * // => { a: [{ b: 3 }] }
 *
 * set({}, 'a.b.c', 4);
 * // => { a: { b: { c: 4 } } }
 * ```
 *
 * @since 1.0.0
 * @category Object
 */
export default function set<T extends object>(
  object: T,
  path: string | ReadonlyArray<string | number>,
  value: unknown,
): T {
  const keys = toPath(path);
  if (keys.length === 0) {
    return object;
  }

  const root: NestedContainer =
    object == null ? createNestedValue(keys[0]) : (object as NestedContainer);
  let current = root;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const nextKey = keys[i + 1];
    let next = getNestedValue(current, key);

    if (next == null || typeof next !== 'object') {
      next = createNestedValue(nextKey);
      assignValue(current, key, next);
    }
    current = next as NestedContainer;
  }

  assignValue(current, keys[keys.length - 1], value);
  return root as T;
}
