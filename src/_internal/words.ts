const DEFAULT_WORD_PATTERN = /[A-Z]?[a-z\d]+|[A-Z]+(?![a-z])|\d+/g;

/**
 * 拆分字符串为单词数组，对齐 Lodash words 默认 pattern。
 *
 * @internal
 */
export default function words(string: string): string[] {
  return string.match(DEFAULT_WORD_PATTERN) ?? [];
}
