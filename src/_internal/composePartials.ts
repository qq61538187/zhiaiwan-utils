/** partial / partialRight 占位符，行为对齐 Lodash placeholder。 */
export const partialPlaceholder = Symbol('zhiaiwanUtils.partial.placeholder');

function composeArgs(args: unknown[], partials: unknown[]): unknown[] {
  const result: unknown[] = [];
  let argsIndex = 0;

  for (const partial of partials) {
    if (partial === partialPlaceholder) {
      result.push(args[argsIndex++]);
      continue;
    }
    result.push(partial);
  }

  while (argsIndex < args.length) {
    result.push(args[argsIndex++]);
  }

  return result;
}

function composeArgsRight(args: unknown[], partials: unknown[]): unknown[] {
  const result = [...partials];
  let argsIndex = args.length - 1;

  for (let index = result.length - 1; index >= 0; index--) {
    if (result[index] === partialPlaceholder) {
      result[index] = args[argsIndex--];
    }
  }

  return [...args.slice(0, argsIndex + 1), ...result];
}

/**
 * 内部辅助：合并 partial 预置参数与调用参数。
 *
 * @internal
 */
export function mergePartialArgs(
  args: unknown[],
  partials: unknown[],
  side: 'left' | 'right',
): unknown[] {
  return side === 'left' ? composeArgs(args, partials) : composeArgsRight(args, partials);
}
