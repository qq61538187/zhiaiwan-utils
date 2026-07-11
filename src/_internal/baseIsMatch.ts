import baseIsEqual from './baseIsEqual';

export type MatchCustomizer = (
  objectValue: unknown,
  sourceValue: unknown,
  key?: string | number | symbol,
  object?: object,
  source?: object,
) => boolean | undefined;

export interface BaseIsMatchOptions {
  customizer?: MatchCustomizer;
}

function isMatchableObject(value: unknown): value is object {
  return typeof value === 'object' && value !== null;
}

function matchValues(
  objectValue: unknown,
  sourceValue: unknown,
  options: BaseIsMatchOptions,
  key?: string | number | symbol,
  object?: object,
  source?: object,
): boolean {
  const { customizer } = options;

  if (customizer) {
    const customized = customizer(objectValue, sourceValue, key, object, source);
    if (customized !== undefined) {
      return customized;
    }
  }

  if (sourceValue == null) {
    return objectValue == null;
  }

  if (!isMatchableObject(sourceValue)) {
    return Object.is(objectValue, sourceValue);
  }

  if (Array.isArray(sourceValue)) {
    if (!Array.isArray(objectValue) || sourceValue.length !== objectValue.length) {
      return false;
    }
    for (let i = 0; i < sourceValue.length; i++) {
      if (!matchValues(objectValue[i], sourceValue[i], options, i, objectValue, sourceValue)) {
        return false;
      }
    }
    return true;
  }

  if (sourceValue instanceof Date) {
    return objectValue instanceof Date && objectValue.getTime() === sourceValue.getTime();
  }

  if (sourceValue instanceof RegExp) {
    return (
      objectValue instanceof RegExp &&
      objectValue.source === sourceValue.source &&
      objectValue.flags === sourceValue.flags
    );
  }

  if (sourceValue instanceof Map || sourceValue instanceof Set) {
    return baseIsEqual(objectValue, sourceValue, new WeakMap());
  }

  if (isMatchableObject(objectValue)) {
    return baseIsMatch(objectValue, sourceValue, options);
  }

  return Object.is(objectValue, sourceValue);
}

/**
 * 判断 object 是否包含 source 定义的全部属性值（部分匹配）。
 *
 * @internal
 */
export default function baseIsMatch(
  object: unknown,
  source: unknown,
  options: BaseIsMatchOptions = {},
): boolean {
  if (source == null) {
    return true;
  }
  if (object == null) {
    return false;
  }
  if (!isMatchableObject(source)) {
    return Object.is(object, source);
  }
  if (Array.isArray(source)) {
    return matchValues(object, source, options);
  }

  const sourceObj = source as Record<string | symbol, unknown>;
  const objectObj = object as Record<string | symbol, unknown>;
  for (const key of Reflect.ownKeys(sourceObj)) {
    const sourceValue = sourceObj[key];
    const objectValue = objectObj[key];
    if (!matchValues(objectValue, sourceValue, options, key, objectObj, sourceObj)) {
      return false;
    }
  }
  return true;
}
