import type { FindTreeNodeOptions, TreeRoot } from '../_internal/baseTreeTraverse';
import { normalizeTreeMaxDepth } from '../_internal/baseTreeTraverse';
import forEachTree from './forEachTree';

export type { FindTreeNodeOptions };

/**
 * 在树中查找第一个满足 `options.predicate` 的节点；找到后立即停止 DFS 遍历。
 *
 * @param tree - 树根节点或根节点数组
 * @param options - 遍历与匹配配置，含 `predicate`、`maxDepth` 及字段映射项
 * @returns 命中的节点；`predicate` 未传或非函数时返回 `null`，未找到时返回 `undefined`
 *
 * @example
 * ```ts
 * findTreeNode(
 *   { id: 1, title: '根', children: [{ id: 2, title: '子' }] },
 *   { predicate: (node) => node.id === 2 },
 * );
 * // => { id: 2, title: '子' }
 * ```
 *
 * @since 1.0.0
 * @category Tree
 */
export default function findTreeNode<T>(
  tree: TreeRoot<T> | null | undefined,
  options: FindTreeNodeOptions<T>,
): T | null | undefined {
  if (typeof options?.predicate !== 'function') {
    return null;
  }

  if (tree == null) {
    return undefined;
  }

  const { predicate, maxDepth: maxDepthInput, ...traverseOptions } = options;
  const maxDepth = normalizeTreeMaxDepth(maxDepthInput);
  let matched: T | undefined;
  forEachTree<T>(tree, (node, parent, depth, index, meta) => {
    if (predicate(node, parent, depth, index, meta)) {
      matched = node;
      return false;
    }
  }, { ...traverseOptions, maxDepth });
  return matched;
}
