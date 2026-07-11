import type { FilterTreeNodesOptions, TreeRoot } from '../_internal/baseTreeTraverse';
import { normalizeTreeMaxDepth } from '../_internal/baseTreeTraverse';
import forEachTree from './forEachTree';

export type { FilterTreeNodesOptions };

/**
 * 收集树中所有满足 `options.predicate` 的节点；DFS 遍历全部节点。
 *
 * @param tree - 树根节点或根节点数组
 * @param options - 遍历与匹配配置，含 `predicate`、`maxDepth` 及字段映射项
 * @returns 命中节点数组；`predicate` 未传或非函数时返回 `[]`
 *
 * @example
 * ```ts
 * filterTreeNodes(
 *   {
 *     id: 1,
 *     title: '根',
 *     children: [
 *       { id: 2, title: '启用', status: 1 },
 *       { id: 3, title: '禁用', status: 0 },
 *     ],
 *   },
 *   { predicate: (node) => node.status === 1 },
 * );
 * // => [{ id: 2, title: '启用', status: 1 }]
 * ```
 *
 * @since 1.0.0
 * @category Tree
 */
export default function filterTreeNodes<T>(
  tree: TreeRoot<T> | null | undefined,
  options: FilterTreeNodesOptions<T>,
): T[] {
  if (typeof options?.predicate !== 'function') {
    return [];
  }

  if (tree == null) {
    return [];
  }

  const { predicate, maxDepth: maxDepthInput, ...traverseOptions } = options;
  const maxDepth = normalizeTreeMaxDepth(maxDepthInput);
  const matched: T[] = [];
  forEachTree<T>(tree, (node, parent, depth, index, meta) => {
    if (predicate(node, parent, depth, index, meta)) {
      matched.push(node);
    }
  }, { ...traverseOptions, maxDepth });
  return matched;
}
