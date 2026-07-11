import baseTreeTraverse, {
  type TreeIteratee,
  type TreeIterateeMeta,
  type TreePredicate,
  type TreeRoot,
  type TreeTraverseOptions,
} from '../_internal/baseTreeTraverse';

export type { TreeIteratee, TreeIterateeMeta, TreePredicate, TreeRoot, TreeTraverseOptions };

/**
 * 深度优先遍历树；iteratee 返回 `false` 时立即停止，并返回原树。
 *
 * @param tree - 树根节点或根节点数组
 * @param iteratee - 每次访问节点时调用，接收 `(node, parent, depth, index, meta)`，`meta` 含 `parentNodes`
 * @param options - 遍历选项，含 `maxDepth`、`childrenKey`、`keyField`、`parentIdField`、`labelField`、`getKey`、`getParentKey`、`getLabel`
 * @returns 原树
 *
 * @example
 * ```ts
 * forEachTree(
 *   { id: 1, children: [{ id: 2 }, { id: 3 }] },
 *   (node) => {
 *     if (node.id === 2) return false;
 *   },
 * );
 * // 访问 1、2 后停止
 * ```
 *
 * @since 1.0.0
 * @category Tree
 */
export default function forEachTree<T>(
  tree: TreeRoot<T> | null | undefined,
  iteratee: TreeIteratee<T>,
  options?: TreeTraverseOptions,
): TreeRoot<T> | null | undefined {
  baseTreeTraverse(tree, iteratee, options, 'dfs', true);
  return tree;
}
