import baseTreeTraverse, {
  type TreeIteratee,
  type TreeIterateeMeta,
  type TreePredicate,
  type TreeRoot,
  type TreeTraverseOptions,
} from '../_internal/baseTreeTraverse';

export type { TreeIteratee, TreeIterateeMeta, TreePredicate, TreeRoot, TreeTraverseOptions };

/**
 * 广度优先遍历树（按层）；遍历完所有节点，不因 iteratee 返回值中断。
 *
 * @param tree - 树根节点或根节点数组
 * @param iteratee - 每次访问节点时调用，接收 `(node, parent, depth, index, meta)`，`meta` 含 `parentNodes`
 * @param options - 遍历选项，含 `maxDepth`、`childrenKey`、`keyField`、`parentIdField`、`labelField`、`getKey`、`getParentKey`、`getLabel`
 *
 * @example
 * ```ts
 * traverseTreeBfs(
 *   { id: 1, children: [{ id: 2, children: [{ id: 3 }] }] },
 *   (node) => console.log(node.id),
 * );
 * // 输出 1、2、3
 * ```
 *
 * @since 1.0.0
 * @category Tree
 */
export default function traverseTreeBfs<T>(
  tree: TreeRoot<T> | null | undefined,
  iteratee: TreeIteratee<T>,
  options?: TreeTraverseOptions,
): void {
  baseTreeTraverse(tree, iteratee, options, 'bfs', false);
}
