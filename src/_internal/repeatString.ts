/**
 * 内部辅助：将字符串重复 n 次。
 *
 * @internal
 */
export default function repeatString(string: string, count: number): string {
  const normalizedCount = Math.trunc(Number(count) || 0);
  if (normalizedCount < 1) {
    return '';
  }
  return string.repeat(normalizedCount);
}
