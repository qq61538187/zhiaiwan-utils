import {
  resolveTreeTraverseOptions,
  type TreeTraverseOptions,
} from '../_internal/baseTreeTraverse';

export type { TreeTraverseOptions as ToTreeOptions };

function cloneNodeWithoutChildren<T>(node: T, childrenKey: string): T {
  if (node == null || typeof node !== 'object') {
    return node;
  }
  const clone = { ...(node as Record<string, unknown>) } as T;
  delete (clone as Record<string, unknown>)[childrenKey];
  return clone;
}

function isFlatListRoot(parentKey: unknown, nodeMap: Map<unknown, unknown>): boolean {
  if (parentKey == null || parentKey === '') {
    return true;
  }
  return !nodeMap.has(parentKey);
}

function appendChild<T>(
  parent: T,
  child: T,
  childrenKey: string,
): void {
  const record = parent as Record<string, unknown>;
  const existing = record[childrenKey];
  if (Array.isArray(existing)) {
    existing.push(child);
    return;
  }
  record[childrenKey] = [child];
}

/**
 * 将扁平列表（含节点键与父键）转换为嵌套树；返回根节点数组（森林）。
 *
 * @param list - 扁平节点列表
 * @param options - 字段映射与 `forEachTree` 同名的 `TreeTraverseOptions`（`maxDepth` 不参与构建）
 * @returns 根节点数组；空列表或 `null`/`undefined` 时返回 `[]`
 *
 * @example
 * ```ts
 * toTree([
 *   { id: 1, title: '根' },
 *   { id: 2, title: '子', parentId: 1 },
 * ]);
 * // => [{ id: 1, title: '根', children: [{ id: 2, title: '子', parentId: 1 }] }]
 * ```
 *
 * @since 1.0.0
 * @category Tree
 */
export default function toTree<T>(
  list: ReadonlyArray<T> | null | undefined,
  options?: TreeTraverseOptions,
): T[] {
  if (list == null || list.length === 0) {
    return [];
  }

  const resolved = resolveTreeTraverseOptions(options);
  const { childrenKey, getKey, getParentKey } = resolved;
  const nodeMap = new Map<unknown, T>();

  for (const item of list) {
    const key = getKey(item);
    nodeMap.set(key, cloneNodeWithoutChildren(item, childrenKey));
  }

  const roots: T[] = [];
  for (const item of list) {
    const key = getKey(item);
    const node = nodeMap.get(key) as T;
    const parentKey = getParentKey(item, null, undefined);

    if (isFlatListRoot(parentKey, nodeMap)) {
      roots.push(node);
      continue;
    }

    const parent = nodeMap.get(parentKey) as T;
    appendChild(parent, node, childrenKey);
  }

  return roots;
}
