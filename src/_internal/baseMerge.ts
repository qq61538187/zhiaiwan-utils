import isPlainObject from './isPlainObject';

type NestedContainer = Record<string, unknown> | unknown[];

export type MergeCustomizer = (
  objValue: unknown,
  srcValue: unknown,
  key: string | number,
  object: object,
  source: object,
  stack: Map<unknown, unknown>,
) => unknown;

function createMergeTarget(value: unknown): NestedContainer {
  return Array.isArray(value) ? [] : {};
}

function setNestedValue(container: NestedContainer, key: string | number, value: unknown): void {
  if (Array.isArray(container)) {
    const index = Number(key);
    container[index] = value;
    if (index >= container.length) {
      container.length = index + 1;
    }
    return;
  }
  (container as Record<string, unknown>)[String(key)] = value;
}

function applyCustomizer(
  target: NestedContainer,
  key: string | number,
  objValue: unknown,
  srcValue: unknown,
  source: object,
  customizer: MergeCustomizer | undefined,
  stack: Map<unknown, unknown>,
): boolean {
  if (!customizer) {
    return false;
  }
  const customized = customizer(objValue, srcValue, key, target, source, stack);
  if (customized === undefined) {
    return false;
  }
  setNestedValue(target, key, customized);
  return true;
}

function assignMergeValue(
  target: Record<string, unknown>,
  key: string,
  objValue: unknown,
  srcValue: unknown,
  source: object,
  customizer: MergeCustomizer | undefined,
  stack: Map<unknown, unknown>,
): void {
  if (applyCustomizer(target, key, objValue, srcValue, source, customizer, stack)) {
    return;
  }
  if (objValue === undefined) {
    target[key] = srcValue;
    return;
  }
  if (isPlainObject(objValue) && isPlainObject(srcValue)) {
    baseMergeWith(objValue, srcValue, customizer, stack);
    return;
  }
  if (Array.isArray(objValue) && Array.isArray(srcValue)) {
    baseMergeWith(objValue, srcValue, customizer, stack);
    return;
  }
  target[key] = srcValue;
}

/**
 * 内部辅助：深合并 source 到 object，行为对齐 Lodash merge / mergeWith。
 *
 * @internal
 */
export default function baseMergeWith(
  object: unknown,
  source: unknown,
  customizer?: MergeCustomizer,
  stack: Map<unknown, unknown> = new Map(),
): void {
  if (source == null) {
    return;
  }

  if (Array.isArray(source)) {
    if (!Array.isArray(object)) {
      return;
    }
    const target = object as unknown[];
    const srcArray = source as unknown[];
    for (let index = 0; index < srcArray.length; index++) {
      const srcValue = srcArray[index];
      if (srcValue === undefined) {
        continue;
      }
      const objValue = target[index];
      if (applyCustomizer(target, index, objValue, srcValue, source as object, customizer, stack)) {
        continue;
      }
      if (isPlainObject(srcValue)) {
        const nextTarget = isPlainObject(objValue) ? objValue : createMergeTarget(srcValue);
        if (nextTarget !== objValue) {
          target[index] = nextTarget;
        }
        baseMergeWith(nextTarget, srcValue, customizer, stack);
        continue;
      }
      if (Array.isArray(srcValue)) {
        const nextTarget = Array.isArray(objValue) ? objValue : createMergeTarget(srcValue);
        if (nextTarget !== objValue) {
          target[index] = nextTarget;
        }
        baseMergeWith(nextTarget, srcValue, customizer, stack);
        continue;
      }
      target[index] = srcValue;
    }
    return;
  }

  if (!isPlainObject(source)) {
    return;
  }

  if (typeof object !== 'object' || object === null || Array.isArray(object)) {
    return;
  }

  const target = object as Record<string, unknown>;
  const srcObject = source as Record<string, unknown>;

  for (const key of Object.keys(srcObject)) {
    const srcValue = srcObject[key];
    if (srcValue === undefined) {
      continue;
    }
    const objValue = target[key];
    if (applyCustomizer(target, key, objValue, srcValue, source as object, customizer, stack)) {
      continue;
    }
    if (isPlainObject(srcValue)) {
      const nextTarget = isPlainObject(objValue) ? objValue : createMergeTarget(srcValue);
      if (nextTarget !== objValue) {
        target[key] = nextTarget;
      }
      baseMergeWith(nextTarget, srcValue, customizer, stack);
      continue;
    }
    if (Array.isArray(srcValue)) {
      const nextTarget = Array.isArray(objValue) ? objValue : createMergeTarget(srcValue);
      if (nextTarget !== objValue) {
        target[key] = nextTarget;
      }
      baseMergeWith(nextTarget, srcValue, customizer, stack);
      continue;
    }
    assignMergeValue(target, key, objValue, srcValue, source as object, customizer, stack);
  }
}

/**
 * 内部辅助：无自定义合并器的深合并。
 *
 * @internal
 */
export function baseMerge(object: unknown, source: unknown): void {
  baseMergeWith(object, source);
}
