import { baseKeys } from './baseCollectionKeys';
import baseKeysIn from './baseKeysIn';

type ObjectIteratee = (value: unknown, key: string, object: object) => unknown;

function baseFor(
  object: object,
  iteratee: ObjectIteratee,
  keysProvider: (value: object) => string[],
): object {
  for (const key of keysProvider(object)) {
    if (iteratee((object as Record<string, unknown>)[key], key, object) === false) {
      break;
    }
  }
  return object;
}

/**
 * 遍历对象自有可枚举属性，对齐 Lodash baseForOwn。
 *
 * @internal
 */
export function baseForOwn(object: object, iteratee: ObjectIteratee): object {
  return baseFor(object, iteratee, baseKeys);
}

/**
 * 遍历对象自有与继承的可枚举属性，对齐 Lodash forIn 内核。
 *
 * @internal
 */
export function baseForIn(object: object, iteratee: ObjectIteratee): object {
  return baseFor(object, iteratee, baseKeysIn);
}
