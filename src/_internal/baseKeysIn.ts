import { baseKeys } from './baseCollectionKeys';
import isArrayLike from './isArrayLike';

const objectProto = Object.prototype;
const hasOwnProperty = objectProto.hasOwnProperty;

function isPrototype(value: object): boolean {
  const ctor = (value as { constructor?: { prototype?: unknown } }).constructor;
  const proto = ctor?.prototype;
  return value === proto;
}

/**
 * 返回对象自有与继承的可枚举键名，语义对齐 Lodash keysIn。
 *
 * @internal
 */
export default function baseKeysIn(object: unknown): string[] {
  if (object == null) {
    return [];
  }

  if (isArrayLike(object)) {
    return baseKeys(object);
  }

  if (typeof object !== 'object') {
    const result: string[] = [];
    const wrapped = Object(object);
    for (const key in wrapped) {
      result.push(key);
    }
    return result;
  }

  const isProto = isPrototype(object);
  const result: string[] = [];
  for (const key in object) {
    if (!(key === 'constructor' && (isProto || !hasOwnProperty.call(object, key)))) {
      result.push(key);
    }
  }
  return result;
}
