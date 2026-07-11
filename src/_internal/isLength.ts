const MAX_SAFE_INTEGER = 9007199254740991;

/**
 * 判断 value 是否为合法类数组长度。
 *
 * @internal
 */
export default function isLength(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    value > -1 &&
    value % 1 === 0 &&
    value <= MAX_SAFE_INTEGER
  );
}
