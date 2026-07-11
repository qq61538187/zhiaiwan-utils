import {
  resolveTreeTraverseOptions,
  type PruneTreeOptions,
  type ResolvedTreeTraverseOptions,
  type TreeIterateeMeta,
  type TreePredicate,
  type TreeRoot,
} from '../_internal/baseTreeTraverse';

export type { PruneTreeOptions };

function getChildNodes(node: unknown, childrenKey: string): unknown[] {
  if (node == null || typeof node !== 'object') {
    return [];
  }
  const children = (node as Record<string, unknown>)[childrenKey];
  return Array.isArray(children) ? children : [];
}

function shouldDescendTree(resolved: ResolvedTreeTraverseOptions, depth: number): boolean {
  return resolved.maxDepth === 0 || depth < resolved.maxDepth;
}

function isTreeCycle(
  node: unknown,
  nodeKey: unknown,
  pathKeys: Set<unknown>,
  pathObjects: Set<object>,
): boolean {
  if (pathKeys.has(nodeKey)) {
    return true;
  }
  if (node != null && typeof node === 'object' && pathObjects.has(node)) {
    return true;
  }
  return false;
}

function enterTreePath(
  node: unknown,
  nodeKey: unknown,
  pathKeys: Set<unknown>,
  pathObjects: Set<object>,
): void {
  pathKeys.add(nodeKey);
  if (node != null && typeof node === 'object') {
    pathObjects.add(node);
  }
}

function exitTreePath(
  node: unknown,
  nodeKey: unknown,
  pathKeys: Set<unknown>,
  pathObjects: Set<object>,
): void {
  pathKeys.delete(nodeKey);
  if (node != null && typeof node === 'object') {
    pathObjects.delete(node);
  }
}

function pruneTreeNode<T>(
  node: T,
  parent: T | null,
  parentNodes: T[],
  depth: number,
  index: number,
  predicate: TreePredicate<T>,
  resolved: ResolvedTreeTraverseOptions,
  pathKeys: Set<unknown>,
  pathObjects: Set<object>,
): T | undefined {
  const { childrenKey, getKey } = resolved;
  const nodeKey = getKey(node);
  if (isTreeCycle(node, nodeKey, pathKeys, pathObjects)) {
    return undefined;
  }

  enterTreePath(node, nodeKey, pathKeys, pathObjects);
  const meta: TreeIterateeMeta<T> = { parentNodes };

  if (predicate(node, parent, depth, index, meta)) {
    exitTreePath(node, nodeKey, pathKeys, pathObjects);
    return undefined;
  }

  const sourceChildren = getChildNodes(node, childrenKey);
  let outputChildren: T[] | undefined;

  if (shouldDescendTree(resolved, depth)) {
    const prunedChildren: T[] = [];
    for (let childIndex = 0; childIndex < sourceChildren.length; childIndex++) {
      const prunedChild = pruneTreeNode(
        sourceChildren[childIndex] as T,
        node,
        parentNodes.concat(node),
        depth + 1,
        childIndex,
        predicate,
        resolved,
        pathKeys,
        pathObjects,
      );
      if (prunedChild !== undefined) {
        prunedChildren.push(prunedChild);
      }
    }

    if (prunedChildren.length === 0 && sourceChildren.length > 0) {
      exitTreePath(node, nodeKey, pathKeys, pathObjects);
      return undefined;
    }

    if (prunedChildren.length > 0) {
      outputChildren = prunedChildren;
    }
  } else if (sourceChildren.length > 0) {
    outputChildren = sourceChildren as T[];
  }

  exitTreePath(node, nodeKey, pathKeys, pathObjects);

  const record = { ...(node as Record<string, unknown>) };
  if (outputChildren && outputChildren.length > 0) {
    record[childrenKey] = outputChildren;
  } else {
    delete record[childrenKey];
  }
  return record as T;
}

/**
 * 按条件剔除树节点并返回新树；不修改原树。
 *
 * - `predicate` 返回真值的节点会被剔除；命中中间节点时，其子树一并移除，子节点不会上提。
 * - 若某节点原有子节点，剔除后 `children` 为空，则该节点也会被剔除，并向上递归剔除空壳父节点。
 *
 * @param tree - 树根节点或根节点数组
 * @param options - 遍历与剔除配置，含 `predicate`、`maxDepth` 及字段映射项
 * @returns 剔除后的新树；`predicate` 未传或非函数时返回 `null`；根被全部剔除时单根返回 `undefined`、森林返回 `[]`
 *
 * @example
 * ```ts
 * pruneTree(
 *   {
 *     id: 1,
 *     title: '根',
 *     children: [
 *       { id: 2, title: '' },
 *       { id: 3, title: '保留' },
 *     ],
 *   },
 *   { predicate: (node) => !node.title?.trim() },
 * );
 * // => { id: 1, title: '根', children: [{ id: 3, title: '保留' }] }
 * ```
 *
 * @since 1.0.0
 * @category Tree
 */
export default function pruneTree<T>(
  tree: TreeRoot<T> | null | undefined,
  options: PruneTreeOptions<T>,
): TreeRoot<T> | null | undefined {
  if (typeof options?.predicate !== 'function') {
    return null;
  }

  if (tree == null) {
    return tree as null | undefined;
  }

  const { predicate, maxDepth: maxDepthInput, ...traverseOptions } = options;
  const resolved = resolveTreeTraverseOptions({
    ...traverseOptions,
    maxDepth: maxDepthInput,
  });

  if (Array.isArray(tree)) {
    return tree
      .map((node, index) => pruneTreeNode(
        node,
        null,
        [],
        0,
        index,
        predicate,
        resolved,
        new Set<unknown>(),
        new Set<object>(),
      ))
      .filter((node): node is T => node !== undefined);
  }

  return pruneTreeNode(
    tree as T,
    null,
    [],
    0,
    0,
    predicate,
    resolved,
    new Set<unknown>(),
    new Set<object>(),
  );
}
