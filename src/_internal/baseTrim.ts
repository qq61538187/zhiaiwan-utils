/**
 * 内部辅助：按指定字符集裁剪字符串两端。
 *
 * @internal
 */
export function trimByChars(string: string, chars: string | undefined, side: 'both' | 'start' | 'end'): string {
  if (chars === undefined) {
    if (side === 'start') {
      return string.trimStart();
    }
    if (side === 'end') {
      return string.trimEnd();
    }
    return string.trim();
  }

  let start = 0;
  let end = string.length;

  if (side === 'both' || side === 'start') {
    while (start < end && chars.includes(string[start])) {
      start++;
    }
  }

  if (side === 'both' || side === 'end') {
    while (end > start && chars.includes(string[end - 1])) {
      end--;
    }
  }

  return string.slice(start, end);
}
