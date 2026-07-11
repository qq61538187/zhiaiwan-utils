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

function createFlow(fromRight: boolean) {
  return (...funcs: Array<FlowFunction | FlowFunction[]>) => {
    const pipeline = flattenFlowArgs(funcs);
    if (fromRight) {
      pipeline.reverse();
    }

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
  };
}

/**
 * 创建一个按顺序组合多个函数的复合函数。
 *
 * @param funcs - 待组合的函数（可传数组）
 * @returns 复合函数
 *
 * @example
 * ```ts
 * zhiaiwanUtils.flow([(a: number) => a + 1, (a: number) => a * 2])(1);
 * // => 4
 * ```
 *
 * @since 1.0.0
 * @category Function
 */
export default createFlow(false);
