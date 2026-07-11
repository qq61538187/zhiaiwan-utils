/**
 * 生成数字范围，对齐 Lodash baseRange。
 *
 * @internal
 */
export default function baseRange(
  start: number,
  end: number,
  step: number,
  fromRight = false,
): number[] {
  const length = Math.max(Math.ceil((end - start) / (step || 1)), 0);
  const result = new Array<number>(length);

  for (let index = 0; index < length; index++) {
    const position = fromRight ? length - 1 - index : index;
    result[position] = start;
    start += step;
  }

  return result;
}
