import {
  resolveTreeTraverseOptions,
  type ResolvedTreeTraverseOptions,
  type TreeIterateeMeta,
  type TreeRoot,
  type TreeTraverseOptions,
} from '../_internal/baseTreeTraverse';

export type TreeMapper<T, R = T> = (
  node: T,
  parent: T | null,
  depth: number,
  index: number,
  meta: TreeIterateeMeta<T>,
) => R;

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

function mapTreeNode<T, R>(
  node: T,
  parent: T | null,
  parentNodes: T[],
  depth: number,
  index: number,
  mapper: TreeMapper<T, R>,
  resolved: ResolvedTreeTraverseOptions,
  pathKeys: Set<unknown>,
  pathObjects: Set<object>,
): R | undefined {
  const { childrenKey, getKey } = resolved;
  const nodeKey = getKey(node);
  if (isTreeCycle(node, nodeKey, pathKeys, pathObjects)) {
    return undefined;
  }

  enterTreePath(node, nodeKey, pathKeys, pathObjects);
  const mapped = mapper(node, parent, depth, index, { parentNodes });
  const record = mapped as Record<string, unknown>;

  if (shouldDescendTree(resolved, depth)) {
    const children = getChildNodes(node, childrenKey);
    const mappedChildren: R[] = [];
    for (let childIndex = 0; childIndex < children.length; childIndex++) {
      const mappedChild = mapTreeNode(
        children[childIndex] as T,
        node,
        parentNodes.concat(node),
        depth + 1,
        childIndex,
        mapper,
        resolved,
        pathKeys,
        pathObjects,
      );
      if (mappedChild !== undefined) {
        mappedChildren.push(mappedChild);
      }
    }
    if (mappedChildren.length > 0) {
      record[childrenKey] = mappedChildren;
    } else {
      delete record[childrenKey];
    }
  } else {
    delete record[childrenKey];
  }

  exitTreePath(node, nodeKey, pathKeys, pathObjects);
  return mapped;
}

/**
 * 映射树节点并保留树形结构；不修改原树，返回新树。
 *
 * @param tree - 树根节点或根节点数组
 * @param mapper - 节点映射函数，签名为 `(node, parent, depth, index, meta)`，`meta` 含 `parentNodes`
 * @param options - 与 `forEachTree` 相同的 `TreeTraverseOptions`（`maxDepth` 限制递归深度）
 * @returns 映射后的新树；`null`/`undefined` 原样返回
 *
 * @example
 * ```ts
 * mapTree(
 *   { id: 1, title: '根', children: [{ id: 2, title: '子' }] },
 *   (node) => ({ ...node, title: `[${node.title}]` }),
 * );
 * // => { id: 1, title: '[根]', children: [{ id: 2, title: '[子]' }] }
 * ```
 *
 * @since 1.0.0
 * @category Tree
 */
export default function mapTree<T, R = T>(
  tree: TreeRoot<T> | null | undefined,
  mapper: TreeMapper<T, R>,
  options?: TreeTraverseOptions,
): TreeRoot<R> | null | undefined {
  if (tree == null) {
    return tree as null | undefined;
  }

  const resolved = resolveTreeTraverseOptions(options);

  if (Array.isArray(tree)) {
    return tree
      .map((node, index) => mapTreeNode(
        node,
        null,
        [],
        0,
        index,
        mapper,
        resolved,
        new Set<unknown>(),
        new Set<object>(),
      ))
      .filter((node): node is R => node !== undefined);
  }

  return mapTreeNode(
    tree as T,
    null,
    [],
    0,
    0,
    mapper,
    resolved,
    new Set<unknown>(),
    new Set<object>(),
  );
}
