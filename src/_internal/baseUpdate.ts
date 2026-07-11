import { getPathValue, setPathValue } from './basePath';
import toPath from './toPath';
import isIndex from './isIndex';

type NestedContainer = Record<string, unknown> | unknown[];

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

function createNestedValue(
  nextKey: string,
  customizer?: (objValue: unknown, key: string, object: object) => unknown,
  parent?: object,
  key?: string,
): NestedContainer {
  if (customizer && parent && key !== undefined) {
    const customized = customizer(getNestedValue(parent as NestedContainer, key), key, parent);
    if (customized !== undefined) {
      return customized as NestedContainer;
    }
  }
  return isIndex(nextKey) ? [] : {};
}

function setPathValueWithCustomizer(
  object: NestedContainer,
  path: ReadonlyArray<string>,
  value: unknown,
  customizer?: (objValue: unknown, key: string, object: object) => unknown,
): void {
  if (path.length === 0) {
    return;
  }

  let current = object;

  for (let index = 0; index < path.length - 1; index++) {
    const key = path[index];
    const nextKey = path[index + 1];
    let next = getNestedValue(current, key);

    if (next == null || typeof next !== 'object') {
      next = createNestedValue(nextKey, customizer, current as object, key);
      assignValue(current, key, next);
    }
    current = next as NestedContainer;
  }

  assignValue(current, path[path.length - 1], value);
}

/**
 * update / updateWith 共享内核。
 *
 * @internal
 */
export default function baseUpdate<T extends object>(
  object: T,
  path: string | ReadonlyArray<string | number>,
  updater: (value: unknown) => unknown,
  customizer?: (objValue: unknown, key: string, object: object) => unknown,
): T {
  const keys = toPath(path);
  const current = getPathValue(object, keys);
  const nextValue = updater(current);

  if (customizer) {
    setPathValueWithCustomizer(object as NestedContainer, keys, nextValue, customizer);
    return object;
  }

  setPathValue(object as NestedContainer, keys, nextValue);
  return object;
}
