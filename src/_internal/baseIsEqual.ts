export type EqualCustomizer = (
  value: unknown,
  other: unknown,
  key?: string | number | symbol,
  object?: object,
  stack?: WeakMap<object, object>,
) => boolean | undefined;

export interface BaseIsEqualOptions {
  customizer?: EqualCustomizer;
}

function compareArrayBuffer(left: ArrayBufferLike, right: ArrayBufferLike): boolean {
  if (left.byteLength !== right.byteLength) {
    return false;
  }
  const leftView = new Uint8Array(left);
  const rightView = new Uint8Array(right);
  for (let i = 0; i < leftView.length; i++) {
    if (leftView[i] !== rightView[i]) {
      return false;
    }
  }
  return true;
}

function isArrayBufferLike(value: unknown): value is ArrayBufferLike {
  return (
    value instanceof ArrayBuffer ||
    (typeof SharedArrayBuffer !== 'undefined' && value instanceof SharedArrayBuffer)
  );
}

function isBoxedPrimitive(value: unknown): value is object {
  return value instanceof Boolean || value instanceof Number || value instanceof String;
}

/**
 * 深比较实现，对齐 Lodash baseIsEqual 的常见类型与 customizer 语义。
 *
 * @internal
 */
export default function baseIsEqual(
  value: unknown,
  other: unknown,
  seen: WeakMap<object, object>,
  options: BaseIsEqualOptions = {},
  key?: string | number | symbol,
  object?: object,
): boolean {
  const { customizer } = options;

  if (customizer) {
    const customized = customizer(value, other, key, object, seen);
    if (customized !== undefined) {
      return customized;
    }
  }

  if (Object.is(value, other)) {
    return true;
  }
  if (value == null || other == null) {
    return false;
  }

  if (isBoxedPrimitive(value) || isBoxedPrimitive(other)) {
    if (!isBoxedPrimitive(value) || !isBoxedPrimitive(other)) {
      return false;
    }
    return Object.is(
      (value as { valueOf(): unknown }).valueOf(),
      (other as { valueOf(): unknown }).valueOf(),
    );
  }

  if (typeof value !== 'object' || typeof other !== 'object') {
    return false;
  }

  const valueObj = value as object;
  const otherObj = other as object;
  const cached = seen.get(valueObj);
  if (cached === otherObj) {
    return true;
  }
  seen.set(valueObj, otherObj);

  if (value instanceof Date && other instanceof Date) {
    return value.getTime() === other.getTime();
  }

  if (value instanceof RegExp && other instanceof RegExp) {
    return value.source === other.source && value.flags === other.flags;
  }

  if (isArrayBufferLike(value) && isArrayBufferLike(other)) {
    return compareArrayBuffer(value, other);
  }

  if (value instanceof DataView && other instanceof DataView) {
    return (
      value.byteOffset === other.byteOffset &&
      value.byteLength === other.byteLength &&
      compareArrayBuffer(value.buffer, other.buffer)
    );
  }

  if (ArrayBuffer.isView(value) && ArrayBuffer.isView(other)) {
    if (value.constructor !== other.constructor) {
      return false;
    }
    const left = value as Uint8Array;
    const right = other as Uint8Array;
    if (left.byteLength !== right.byteLength) {
      return false;
    }
    for (let i = 0; i < left.byteLength; i++) {
      if (left[i] !== right[i]) {
        return false;
      }
    }
    return true;
  }

  if (Array.isArray(value)) {
    if (!Array.isArray(other) || value.length !== other.length) {
      return false;
    }
    for (let i = 0; i < value.length; i++) {
      if (!baseIsEqual(value[i], other[i], seen, options, i, valueObj)) {
        return false;
      }
    }
    return true;
  }

  if (value instanceof Map && other instanceof Map) {
    if (value.size !== other.size) {
      return false;
    }
    const otherEntries = [...other.entries()];
    const matched = new Set<number>();
    outer: for (const [mapKey, mapValue] of value.entries()) {
      for (let i = 0; i < otherEntries.length; i++) {
        if (matched.has(i)) {
          continue;
        }
        const [otherKey, otherVal] = otherEntries[i];
        if (
          baseIsEqual(mapKey, otherKey, seen, options, undefined, valueObj) &&
          baseIsEqual(mapValue, otherVal, seen, options, undefined, valueObj)
        ) {
          matched.add(i);
          continue outer;
        }
      }
      return false;
    }
    return true;
  }

  if (value instanceof Set && other instanceof Set) {
    if (value.size !== other.size) {
      return false;
    }
    const otherValues = [...other.values()];
    const matched = new Set<number>();
    outer: for (const setValue of value.values()) {
      for (let i = 0; i < otherValues.length; i++) {
        if (matched.has(i)) {
          continue;
        }
        if (baseIsEqual(setValue, otherValues[i], seen, options, undefined, valueObj)) {
          matched.add(i);
          continue outer;
        }
      }
      return false;
    }
    return true;
  }

  if (Object.getPrototypeOf(value) !== Object.getPrototypeOf(other)) {
    return false;
  }

  const valueKeys = Reflect.ownKeys(value as Record<string | symbol, unknown>);
  const otherKeys = Reflect.ownKeys(other as Record<string | symbol, unknown>);
  if (valueKeys.length !== otherKeys.length) {
    return false;
  }

  for (const currentKey of valueKeys) {
    if (!Object.prototype.hasOwnProperty.call(other, currentKey)) {
      return false;
    }
    const left = (value as Record<string | symbol, unknown>)[currentKey];
    const right = (other as Record<string | symbol, unknown>)[currentKey];
    if (!baseIsEqual(left, right, seen, options, currentKey, valueObj)) {
      return false;
    }
  }

  return true;
}
