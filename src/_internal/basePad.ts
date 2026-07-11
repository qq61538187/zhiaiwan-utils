import repeatString from './repeatString';
import toLength from './toLength';

function normalizeChars(chars: string | undefined): string {
  if (chars === undefined) {
    return ' ';
  }
  return chars.length === 0 ? ' ' : String(chars);
}

function createPadding(string: string, length: number, chars: string, side: 'start' | 'end' | 'both'): string {
  const padLength = length - string.length;
  if (padLength <= 0) {
    return string;
  }

  const padding = repeatString(chars, Math.ceil(padLength / chars.length)).slice(0, padLength);

  if (side === 'start') {
    return padding + string;
  }
  if (side === 'end') {
    return string + padding;
  }

  const leftLength = Math.floor(padLength / 2);
  const rightLength = padLength - leftLength;
  const left = padding.slice(0, leftLength);
  const right = repeatString(chars, Math.ceil(rightLength / chars.length)).slice(0, rightLength);
  return left + string + right;
}

/**
 * 内部辅助：按指定方向填充字符串到目标长度。
 *
 * @internal
 */
export function padString(
  value: string,
  length: unknown,
  chars: string | undefined,
  side: 'start' | 'end' | 'both',
): string {
  return createPadding(value, toLength(length), normalizeChars(chars), side);
}
