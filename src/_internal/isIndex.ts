const RE_IS_UINT = /^(?:0|[1-9]\d*)$/;

/**
 * 判断 path 段是否为合法数组下标，与 Lodash isIndex 语义一致。
 *
 * @internal
 */
export default function isIndex(value: string | number, length?: number): boolean {
  const max = length ?? Number.MAX_SAFE_INTEGER;
  if (!max) {
    return false;
  }

  if (typeof value === 'number') {
    return value > -1 && value % 1 === 0 && value < max;
  }
  if (RE_IS_UINT.test(value)) {
    const index = Number(value);
    return index > -1 && index % 1 === 0 && index < max;
  }
  return false;
}
