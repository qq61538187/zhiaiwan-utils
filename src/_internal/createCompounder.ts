import deburr from './deburr';
import words from './words';

const APOSTROPHE_PATTERN = /['\u2019]/g;

/**
 * 生成 kebabCase / snakeCase 等复合命名转换器，对齐 Lodash createCompounder。
 *
 * @internal
 */
export default function createCompounder(
  combiner: (result: string, word: string, index: number) => string,
): (string?: unknown) => string {
  return function compounder(string?: unknown): string {
    const input = String(string ?? '');
    if (!input) {
      return '';
    }

    const tokens = words(deburr(input).replace(APOSTROPHE_PATTERN, ''));
    return tokens.reduce(combiner, '');
  };
}
