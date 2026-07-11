import isIndex from './isIndex';
import toPath from './toPath';

type NestedContainer = Record<string, unknown> | unknown[];

function getNestedValue(container: NestedContainer, key: string): unknown {
  return (container as Record<string, unknown>)[key];
}

function deleteNestedValue(container: NestedContainer, key: string): void {
  if (Array.isArray(container) && isIndex(key)) {
    delete container[Number(key)];
    return;
  }
  delete (container as Record<string, unknown>)[key];
}

/**
 * 内部辅助：删除 object 上 path 对应属性，行为对齐 Lodash unset。
 *
 * @internal
 */
export default function baseUnset(
  object: unknown,
  path: string | ReadonlyArray<string | number>,
): boolean {
  const keys = toPath(path);
  if (keys.length === 0 || object == null) {
    return true;
  }

  let current: unknown = object;

  for (let index = 0; index < keys.length; index++) {
    const key = keys[index];
    if (current == null) {
      return false;
    }

    if (index === keys.length - 1) {
      if (!Object.prototype.hasOwnProperty.call(Object(current), key)) {
        return true;
      }
      deleteNestedValue(current as NestedContainer, key);
      return true;
    }

    const next = getNestedValue(current as NestedContainer, key);
    if (next == null || typeof next !== 'object') {
      return false;
    }
    current = next;
  }

  return false;
}
