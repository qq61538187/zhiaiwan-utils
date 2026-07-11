import type { GetParentNodesOptions, TreeRoot } from '../_internal/baseTreeTraverse';
import { normalizeTreeMaxDepth } from '../_internal/baseTreeTraverse';
import forEachTree from './forEachTree';

export type { GetParentNodesOptions };

/**
 * 查找第一个满足 `options.predicate` 的目标节点，并返回其全部父级节点（从根到直接父节点，不含目标节点本身）。
 *
 * @param tree - 树根节点或根节点数组
 * @param options - 遍历与匹配配置，含 `predicate`、`maxDepth` 及字段映射项
 * @returns 父级节点数组；根节点命中时返回 `[]`；`predicate` 未传或非函数时返回 `null`；未找到或空树时返回 `undefined`
 *
 * @example
 * ```ts
 * getParentNodes(
 *   {
 *     id: 1,
 *     title: '根',
 *     children: [{ id: 2, title: '子', children: [{ id: 3, title: '孙' }] }],
 *   },
 *   { predicate: (node) => node.id === 3 },
 * );
 * // => [{ id: 1, title: '根' }, { id: 2, title: '子' }]
 * ```
 *
 * @since 1.0.0
 * @category Tree
 */
export default function getParentNodes<T>(
  tree: TreeRoot<T> | null | undefined,
  options: GetParentNodesOptions<T>,
): T[] | null | undefined {
  if (typeof options?.predicate !== 'function') {
    return null;
  }

  if (tree == null) {
    return undefined;
  }

  const { predicate, maxDepth: maxDepthInput, ...traverseOptions } = options;
  const maxDepth = normalizeTreeMaxDepth(maxDepthInput);
  let parentNodes: T[] | undefined;
  forEachTree<T>(tree, (node, parent, depth, index, meta) => {
    if (predicate(node, parent, depth, index, meta)) {
      parentNodes = meta.parentNodes;
      return false;
    }
  }, { ...traverseOptions, maxDepth });
  return parentNodes;
}
