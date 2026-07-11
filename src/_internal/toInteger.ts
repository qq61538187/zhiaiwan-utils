const INFINITY = 1 / 0;

function toFinite(value: unknown): number {
  const result = Number(value);
  if (result === INFINITY || result === -INFINITY) {
    return result < 0 ? -Number.MAX_VALUE : Number.MAX_VALUE;
  }
  return result === result ? result : 0;
}

/**
 * 内部辅助：将值转为整数，语义对齐 convert/toInteger。
 *
 * @internal
 */
export default function toInteger(value: unknown): number {
  const result = toFinite(value);
  if (result === 0) {
    return result;
  }
  const remainder = result % 1;
  return remainder ? result - remainder : result;
}
