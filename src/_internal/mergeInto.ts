import baseMergeWith, { type MergeCustomizer } from './baseMerge';

/**
 * 内部辅助：将 sources 合并到 object，可选自定义合并器。
 *
 * @internal
 */
export default function mergeInto<T>(
  object: T,
  sources: unknown[],
  customizer?: MergeCustomizer,
): T {
  let target: Record<string, unknown> | unknown[];

  if (object == null) {
    const firstSource = sources.find((source) => source != null);
    target = Array.isArray(firstSource) ? [] : {};
  } else if (Array.isArray(object)) {
    target = object as unknown[];
  } else if (typeof object === 'object') {
    target = object as Record<string, unknown>;
  } else {
    target = {};
  }

  const stack = new Map<unknown, unknown>();

  for (const source of sources) {
    baseMergeWith(target, source, customizer, stack);
  }

  return target as T;
}
