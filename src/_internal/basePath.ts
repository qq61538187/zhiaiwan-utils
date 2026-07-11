import isIndex from './isIndex';
import toPath from './toPath';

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
 * 内部辅助：按路径读取值。
 *
 * @internal
 */
export function getPathValue(
  object: unknown,
  path: string | ReadonlyArray<string | number>,
): unknown {
  const keys = toPath(path);
  let current: unknown = object;
  for (const key of keys) {
    if (current == null) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[key];
  }
  return current;
}

/**
 * 内部辅助：判断路径是否为自有属性链。
 *
 * @internal
 */
export function hasPath(
  object: unknown,
  path: string | ReadonlyArray<string | number>,
): boolean {
  const keys = toPath(path);
  if (keys.length === 0) {
    return false;
  }
  let current: unknown = object;
  for (const key of keys) {
    if (current == null || !Object.prototype.hasOwnProperty.call(Object(current), key)) {
      return false;
    }
    current = (current as Record<string, unknown>)[key];
  }
  return true;
}

/**
 * 内部辅助：按路径写入值，必要时创建中间节点。
 *
 * @internal
 */
export function setPathValue(
  object: NestedContainer,
  path: string | ReadonlyArray<string | number>,
  value: unknown,
): void {
  const keys = toPath(path);
  if (keys.length === 0) {
    return;
  }

  let current = object;

  for (let index = 0; index < keys.length - 1; index++) {
    const key = keys[index];
    const nextKey = keys[index + 1];
    let next = getNestedValue(current, key);

    if (next == null || typeof next !== 'object') {
      next = createNestedValue(nextKey);
      assignValue(current, key, next);
    }
    current = next as NestedContainer;
  }

  assignValue(current, keys[keys.length - 1], value);
}
