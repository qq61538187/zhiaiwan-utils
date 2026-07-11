/**
 * 内部辅助：将属性路径规范化为字符串键数组。
 * 支持点号与方括号写法，如 `'a.b[0].c'` → `['a', 'b', '0', 'c']`。
 *
 * @internal
 */
export default function toPath(path: string | ReadonlyArray<string | number>): string[] {
  if (Array.isArray(path)) {
    return path.map(String);
  }
  const str = String(path);
  if (str === '') {
    return [];
  }
  const result: string[] = [];
  // 将 [key] 转为 .key，再按 . 拆分；同时去除引号
  str
    .replace(/\[(['"]?)([^\]]*)\1\]/g, '.$2')
    .split('.')
    .forEach((seg) => {
      if (seg !== '') {
        result.push(seg);
      }
    });
  return result;
}
