import isPlainObject from './isPlainObject';

function shouldRecurse(target: unknown, source: unknown): boolean {
  return (
    (isPlainObject(target) && isPlainObject(source)) ||
    (Array.isArray(target) && Array.isArray(source))
  );
}

function defaultsDeepArray(target: unknown[], source: unknown[]): void {
  const length = source.length;
  for (let index = 0; index < length; index++) {
    const srcValue = source[index];
    const objValue = target[index];
    if (objValue === undefined) {
      target[index] = srcValue;
      continue;
    }
    if (shouldRecurse(objValue, srcValue)) {
      baseDefaultsDeep(objValue, srcValue);
    }
  }
}

function defaultsDeepObject(target: Record<string, unknown>, source: Record<string, unknown>): void {
  for (const key of Object.keys(source)) {
    const srcValue = source[key];
    const objValue = target[key];
    if (objValue === undefined) {
      target[key] = srcValue;
      continue;
    }
    if (shouldRecurse(objValue, srcValue)) {
      baseDefaultsDeep(objValue, srcValue);
    }
  }
}

/**
 * 将 source 深合并到 object，仅填充 undefined 属性，语义对齐 Lodash defaultsDeep。
 *
 * @internal
 */
export default function baseDefaultsDeep(object: unknown, source: unknown): void {
  if (source == null || object == null) {
    return;
  }

  if (Array.isArray(source)) {
    if (!Array.isArray(object)) {
      return;
    }
    defaultsDeepArray(object, source);
    return;
  }

  if (!isPlainObject(source) || !isPlainObject(object)) {
    return;
  }

  defaultsDeepObject(object, source);
}
