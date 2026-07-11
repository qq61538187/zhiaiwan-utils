import baseTreeTraverse, {
  type TreeRoot,
  type TreeTraverseOptions,
} from '../_internal/baseTreeTraverse';

export type { TreeTraverseOptions as GetTreeDepthOptions };

/**
 * 获取树（或森林）的最大深度；根节点 `depth` 为 `0`。
 *
 * @param tree - 树根节点或根节点数组
 * @param options - 与 `forEachTree` 相同的 `TreeTraverseOptions`（`maxDepth` 限制下探范围）
 * @returns 最大深度；`null`/`undefined` 时返回 `0`
 *
 * @example
 * ```ts
 * getTreeDepth({
 *   id: 1,
 *   children: [{ id: 2, children: [{ id: 3 }] }],
 * });
 * // => 2
 * ```
 *
 * @since 1.0.0
 * @category Tree
 */
export default function getTreeDepth<T>(
  tree: TreeRoot<T> | null | undefined,
  options?: TreeTraverseOptions,
): number {
  if (tree == null) {
    return 0;
  }

  let maxDepth = 0;
  baseTreeTraverse<T>(
    tree,
    (_node, _parent, depth) => {
      if (depth > maxDepth) {
        maxDepth = depth;
      }
    },
    options,
    'dfs',
    false,
    true,
  );
  return maxDepth;
}
