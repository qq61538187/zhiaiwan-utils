import toInteger from './toInteger';

const MAX_ARRAY_LENGTH = 4294967295;

/**
 * 内部辅助：将值转为合法类数组长度，语义对齐 convert/toLength。
 *
 * @internal
 */
export default function toLength(value: unknown): number {
  const result = toInteger(value);
  return result < 0 ? 0 : Math.min(result, MAX_ARRAY_LENGTH);
}
