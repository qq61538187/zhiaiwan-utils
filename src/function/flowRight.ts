const FUNC_ERROR_TEXT = 'Expected a function';

type FlowFunction = (...args: unknown[]) => unknown;

function flattenFlowArgs(funcs: Array<FlowFunction | FlowFunction[]>): FlowFunction[] {
  const result: FlowFunction[] = [];
  for (const item of funcs) {
    if (Array.isArray(item)) {
      result.push(...item);
    } else {
      result.push(item);
    }
  }
  return result;
}

/**
 * 创建一个从右向左组合多个函数的复合函数。
 *
 * @param funcs - 待组合的函数（可传数组）
 * @returns 复合函数
 *
 * @example
 * ```ts
 * zhiaiwanUtils.flowRight([(a: number) => a + 1, (a: number) => a * 2])(1);
 * // => 3
 * ```
 *
 * @since 1.0.0
 * @category Function
 */
export default function flowRight(
  ...funcs: Array<FlowFunction | FlowFunction[]>
): FlowFunction {
  const pipeline = flattenFlowArgs(funcs).reverse();

  for (const func of pipeline) {
    if (typeof func !== 'function') {
      throw new TypeError(FUNC_ERROR_TEXT);
    }
  }

  return function flowed(this: unknown, ...args: unknown[]) {
    let result = pipeline[0].apply(this, args);
    for (let index = 1; index < pipeline.length; index++) {
      result = pipeline[index].call(this, result);
    }
    return result;
  };
}
