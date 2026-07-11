/**
 * 内部辅助：展平 pick / omit 的路径参数。
 *
 * @internal
 */
export default function flattenPaths(paths: ReadonlyArray<unknown>): string[] {
  const result: string[] = [];

  for (const path of paths) {
    if (Array.isArray(path)) {
      for (const item of path) {
        result.push(String(item));
      }
      continue;
    }
    result.push(String(path));
  }

  return result;
}
