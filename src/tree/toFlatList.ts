import type { TreeRoot, TreeTraverseOptions } from '../_internal/baseTreeTraverse';
import { resolveTreeTraverseOptions } from '../_internal/baseTreeTraverse';
import forEachTree from './forEachTree';

export type { TreeTraverseOptions as ToFlatListOptions };

function cloneFlatNode<T>(
  node: T,
  parent: T | null,
  childrenKey: string,
  parentIdField: string,
  getKey: (node: unknown) => unknown,
): T {
  if (node == null || typeof node !== 'object') {
    return node;
  }
  const record = { ...(node as Record<string, unknown>) };
  delete record[childrenKey];
  if (parent == null) {
    delete record[parentIdField];
  } else {
    record[parentIdField] = getKey(parent);
  }
  return record as T;
}

/**
 * 将嵌套树（或森林）深度优先展开为扁平列表；移除 `childrenKey` 并按层级写入 `parentIdField`。
 *
 * @param tree - 树根节点或根节点数组
 * @param options - 与 `forEachTree` 相同的 `TreeTraverseOptions`（含 `maxDepth`）
 * @returns 扁平节点数组；`null`/`undefined` 时返回 `[]`
 *
 * @example
 * ```ts
 * toFlatList({
 *   id: 1,
 *   title: '根',
 *   children: [{ id: 2, title: '子' }],
 * });
 * // => [
 * //   { id: 1, title: '根' },
 * //   { id: 2, title: '子', parentId: 1 },
 * // ]
 * ```
 *
 * @since 1.0.0
 * @category Tree
 */
export default function toFlatList<T>(
  tree: TreeRoot<T> | null | undefined,
  options?: TreeTraverseOptions,
): T[] {
  if (tree == null) {
    return [];
  }

  const resolved = resolveTreeTraverseOptions(options);
  const { childrenKey, parentIdField, getKey } = resolved;
  const flatList: T[] = [];

  forEachTree<T>(tree, (node, parent) => {
    flatList.push(cloneFlatNode(node, parent, childrenKey, parentIdField, getKey));
  }, options);

  return flatList;
}
