/**
 * 首字母大写，对齐 Lodash upperFirst。
 *
 * @internal
 */
export default function upperFirst(string: string): string {
  if (!string) {
    return string;
  }
  return string.charAt(0).toUpperCase() + string.slice(1);
}
