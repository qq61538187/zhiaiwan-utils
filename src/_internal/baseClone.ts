export type CloneCustomizer = (
  value: unknown,
  key?: string | number | symbol,
  object?: object,
  stack?: WeakMap<object, unknown>,
) => unknown;

export interface BaseCloneOptions {
  deep?: boolean;
  customizer?: CloneCustomizer;
}

function cloneArrayBuffer(buffer: ArrayBufferLike, deep: boolean, seen: WeakMap<object, unknown>): ArrayBufferLike {
  if (deep) {
    const cached = seen.get(buffer as object);
    if (cached !== undefined) {
      return cached as ArrayBufferLike;
    }
    const result = buffer.slice(0);
    seen.set(buffer as object, result);
    return result;
  }

  const result = new ArrayBuffer(buffer.byteLength);
  new Uint8Array(result).set(new Uint8Array(buffer));
  return result;
}

function cloneDataView(
  dataView: DataView,
  deep: boolean,
  seen: WeakMap<object, unknown>,
  options: BaseCloneOptions,
): DataView {
  const buffer = deep
    ? (baseClone(dataView.buffer, seen, options) as ArrayBufferLike)
    : cloneArrayBuffer(dataView.buffer, false, seen);
  const result = new DataView(buffer, dataView.byteOffset, dataView.byteLength);
  if (deep) {
    seen.set(dataView, result);
  }
  return result;
}

function cloneTypedArray(
  typed: Uint8Array,
  deep: boolean,
  seen: WeakMap<object, unknown>,
  options: BaseCloneOptions,
): Uint8Array {
  const buffer = deep
    ? (baseClone(typed.buffer, seen, options) as ArrayBufferLike)
    : typed.buffer;
  const Ctor = typed.constructor as new (
    buffer: ArrayBufferLike,
    byteOffset: number,
    length: number,
  ) => Uint8Array;
  const result = new Ctor(buffer, typed.byteOffset, typed.byteLength);
  if (deep) {
    seen.set(typed, result);
  }
  return result;
}

function cloneError(value: Error): Error {
  const Ctor = value.constructor as new (message?: string) => Error;
  const result = new Ctor(value.message);
  result.name = value.name;
  if (value.stack) {
    result.stack = value.stack;
  }
  return result;
}

function cloneBoxedPrimitive<T extends object>(value: T): T {
  return Object(value.valueOf()) as T;
}

function cloneProperties(
  source: Record<string | symbol, unknown>,
  result: Record<string | symbol, unknown>,
  deep: boolean,
  seen: WeakMap<object, unknown>,
  options: BaseCloneOptions,
): void {
  const { customizer } = options;
  for (const key of Reflect.ownKeys(source)) {
    const subValue = source[key];
    if (customizer) {
      const customized = customizer(subValue, key, result, seen);
      if (customized !== undefined) {
        result[key] = customized;
        continue;
      }
    }
    result[key] = deep ? baseClone(subValue, seen, options) : subValue;
  }
}

/**
 * 内部共享克隆实现，对齐 Lodash baseClone 的常见类型与 customizer 语义。
 *
 * @internal
 */
export default function baseClone<T>(
  value: T,
  seen = new WeakMap<object, unknown>(),
  options: BaseCloneOptions = {},
): T {
  const { deep = false, customizer } = options;

  if (customizer) {
    const customized = customizer(value, undefined, undefined, seen);
    if (customized !== undefined) {
      return customized as T;
    }
  }

  if (value === null || typeof value !== 'object') {
    return value;
  }

  const objValue = value as object;

  if (deep) {
    const cached = seen.get(objValue);
    if (cached !== undefined) {
      return cached as T;
    }
  }

  if (value instanceof Error) {
    const result = cloneError(value);
    if (deep) {
      seen.set(objValue, result);
    }
    return result as T;
  }

  if (value instanceof WeakMap || value instanceof WeakSet) {
    return value;
  }

  if (
    value instanceof Boolean ||
    value instanceof Number ||
    value instanceof String
  ) {
    return cloneBoxedPrimitive(value);
  }

  if (value instanceof Date) {
    const result = new Date(value.getTime());
    if (deep) {
      seen.set(objValue, result);
    }
    return result as T;
  }

  if (value instanceof RegExp) {
    const cloned = new RegExp(value.source, value.flags);
    cloned.lastIndex = value.lastIndex;
    if (deep) {
      seen.set(objValue, cloned);
    }
    return cloned as T;
  }

  if (value instanceof ArrayBuffer || (typeof SharedArrayBuffer !== 'undefined' && value instanceof SharedArrayBuffer)) {
    return cloneArrayBuffer(value, deep, seen) as T;
  }

  if (value instanceof DataView) {
    return cloneDataView(value, deep, seen, options) as T;
  }

  if (ArrayBuffer.isView(value)) {
    return cloneTypedArray(value as unknown as Uint8Array, deep, seen, options) as T;
  }

  if (Array.isArray(value)) {
    const result: unknown[] = [];
    if (deep) {
      seen.set(objValue, result);
    }
    for (let i = 0; i < value.length; i++) {
      const item = value[i];
      if (customizer) {
        const customized = customizer(item, i, result, seen);
        if (customized !== undefined) {
          result[i] = customized;
          continue;
        }
      }
      result[i] = deep ? baseClone(item, seen, options) : item;
    }
    return result as T;
  }

  if (value instanceof Map) {
    const result = new Map();
    if (deep) {
      seen.set(objValue, result);
    }
    value.forEach((mapValue, mapKey) => {
      let nextKey: unknown = mapKey;
      let nextValue: unknown = mapValue;
      if (customizer) {
        const customizedKey = customizer(mapKey, undefined, result, seen);
        if (customizedKey !== undefined) {
          nextKey = customizedKey;
        }
        const customizedValue = customizer(mapValue, undefined, result, seen);
        if (customizedValue !== undefined) {
          nextValue = customizedValue;
        }
      }
      result.set(
        deep ? baseClone(nextKey, seen, options) : nextKey,
        deep ? baseClone(nextValue, seen, options) : nextValue,
      );
    });
    return result as T;
  }

  if (value instanceof Set) {
    const result = new Set();
    if (deep) {
      seen.set(objValue, result);
    }
    value.forEach((setValue) => {
      let nextValue: unknown = setValue;
      if (customizer) {
        const customized = customizer(setValue, undefined, result, seen);
        if (customized !== undefined) {
          nextValue = customized;
        }
      }
      result.add(deep ? baseClone(nextValue, seen, options) : nextValue);
    });
    return result as T;
  }

  const result = Object.create(Object.getPrototypeOf(value)) as Record<string | symbol, unknown>;
  if (deep) {
    seen.set(objValue, result);
  }
  cloneProperties(value as Record<string | symbol, unknown>, result, deep, seen, options);
  return result as T;
}
