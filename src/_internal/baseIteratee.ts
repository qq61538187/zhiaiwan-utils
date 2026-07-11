import baseIsMatch from './baseIsMatch';
import identity from './identity';
import toPath from './toPath';

export type IterateeShorthand =
  | ((value: unknown, indexOrKey: number | string, collection: unknown) => unknown)
  | object
  | ReadonlyArray<unknown>
  | string
  | null
  | undefined;

function getProperty(object: unknown, path: unknown): unknown {
  if (object == null) {
    return undefined;
  }
  const keys = toPath(path as string | ReadonlyArray<string | number>);
  let current: unknown = object;
  for (const key of keys) {
    if (current == null) {
      return undefined;
    }
    current = (current as Record<string | number, unknown>)[key];
  }
  return current;
}

/**
 * 将 Lodash 风格 iteratee 简写解析为统一回调。
 *
 * @internal
 */
export default function baseIteratee(
  iteratee: IterateeShorthand = identity,
): (value: unknown, indexOrKey: number | string, collection: unknown) => unknown {
  if (iteratee == null) {
    return identity;
  }

  if (typeof iteratee === 'function') {
    return iteratee as (value: unknown, indexOrKey: number | string, collection: unknown) => unknown;
  }

  if (Array.isArray(iteratee)) {
    const path = iteratee[0];
    const matchValue = iteratee[1];
    return (value) => Object.is(getProperty(value, path), matchValue);
  }

  if (typeof iteratee === 'object') {
    const source = iteratee;
    return (value) => baseIsMatch(value, source);
  }

  return (value) => getProperty(value, iteratee);
}
