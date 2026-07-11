export interface TreeTraverseOptions {
  /** 子节点字段名，默认 `children` */
  childrenKey?: string;
  /** 节点键字段名，默认 `id`；`getKey` 优先 */
  keyField?: string;
  /** 节点上父键字段名，默认 `parentId`；`getParentKey` 优先 */
  parentIdField?: string;
  /** 节点名称字段名，默认 `title`；`getLabel` 优先 */
  labelField?: string;
  /** 读取节点唯一键 */
  getKey?: (node: unknown) => unknown;
  /**
   * 读取父节点键；未传时优先读 `parentIdField`，否则用嵌套树推导的 `parentKey`。
   * 第三个参数 `parentKey` 为 `getKey(parent)`，根节点为 `undefined`。
   */
  getParentKey?: (node: unknown, parent: unknown | null, parentKey: unknown) => unknown;
  /** 读取节点展示名称 */
  getLabel?: (node: unknown) => unknown;
  /**
   * 限定访问/匹配深度；`0`（默认）不限制，正整数 `n` 仅在 `depth === n` 的节点上执行 iteratee / predicate。
   * 非数字或非整数时视为 `0`。
   */
  maxDepth?: number;
}

export type TreeRoot<T> = T | ReadonlyArray<T>;

export interface TreeIterateeMeta<T = unknown> {
  /** 从根到直接父节点的祖先链（不含当前节点） */
  parentNodes: T[];
}

export type TreeIteratee<T> = (
  node: T,
  parent: T | null,
  depth: number,
  index: number,
  meta: TreeIterateeMeta<T>,
) => unknown;

/** 树节点匹配函数；返回真值即视为命中 */
export type TreePredicate<T> = TreeIteratee<T>;

export type FindTreeNodeOptions<T = unknown> = TreeTraverseOptions & {
  /** 匹配函数，返回真值即视为命中；未传或非函数时 `findTreeNode` 返回 `null` */
  predicate?: TreePredicate<T>;
};

export type FilterTreeNodesOptions<T = unknown> = TreeTraverseOptions & {
  /** 匹配函数，返回真值即视为命中；未传或非函数时 `filterTreeNodes` 返回 `[]` */
  predicate?: TreePredicate<T>;
};

export type PruneTreeOptions<T = unknown> = TreeTraverseOptions & {
  /** 剔除函数，返回真值即剔除该节点；未传或非函数时 `pruneTree` 返回 `null` */
  predicate?: TreePredicate<T>;
};

export type GetParentNodesOptions<T = unknown> = TreeTraverseOptions & {
  /** 目标节点匹配函数；未传或非函数时 `getParentNodes` 返回 `null` */
  predicate?: TreePredicate<T>;
};

/** 非正整数 maxDepth 统一视为 0（不限制深度） */
export function normalizeTreeMaxDepth(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || !Number.isInteger(value) || value <= 0) {
    return 0;
  }
  return value;
}

/** maxDepth 为 0 时不限制；否则仅在该 depth 上匹配 */
export function shouldMatchTreeDepth(depth: number, maxDepth: number): boolean {
  return maxDepth === 0 || depth === maxDepth;
}

interface TreeTraverseContext<T> {
  node: T;
  parent: T | null;
  parentKey: unknown;
  parentNodes: T[];
  depth: number;
  index: number;
}

interface ResolvedTreeTraverseOptions {
  childrenKey: string;
  keyField: string;
  parentIdField: string;
  labelField: string;
  getKey: (node: unknown) => unknown;
  getParentKey: (node: unknown, parent: unknown | null, parentKey: unknown) => unknown;
  getLabel: (node: unknown) => unknown;
  maxDepth: number;
}

/** 树遍历默认字段映射，与后台菜单等常见结构对齐 */
export const DEFAULT_TREE_TRAVERSE_FIELDS = {
  childrenKey: 'children',
  keyField: 'id',
  parentIdField: 'parentId',
  labelField: 'title',
} as const;

function shouldBreak(result: unknown): boolean {
  return result === false;
}

function readField(node: unknown, field: string): unknown {
  if (node != null && typeof node === 'object') {
    return (node as Record<string, unknown>)[field];
  }
  return undefined;
}

function resolveTreeTraverseOptions(options: TreeTraverseOptions = {}): ResolvedTreeTraverseOptions {
  const childrenKey = options.childrenKey ?? DEFAULT_TREE_TRAVERSE_FIELDS.childrenKey;
  const keyField = options.keyField ?? DEFAULT_TREE_TRAVERSE_FIELDS.keyField;
  const labelField = options.labelField ?? DEFAULT_TREE_TRAVERSE_FIELDS.labelField;
  const parentIdField = options.parentIdField ?? DEFAULT_TREE_TRAVERSE_FIELDS.parentIdField;
  const getKey = options.getKey ?? ((node: unknown) => readField(node, keyField));
  const getLabel = options.getLabel ?? ((node: unknown) => readField(node, labelField));
  const getParentKey =
    options.getParentKey ??
    ((node: unknown, _parent: unknown | null, parentKey: unknown) => {
      const fromNode = readField(node, parentIdField);
      if (fromNode !== undefined) {
        return fromNode;
      }
      return parentKey;
    });

  return {
    childrenKey,
    keyField,
    parentIdField,
    labelField,
    getKey,
    getParentKey,
    getLabel,
    maxDepth: normalizeTreeMaxDepth(options.maxDepth),
  };
}

function getChildNodes(node: unknown, childrenKey: string): unknown[] {
  if (node == null || typeof node !== 'object') {
    return [];
  }
  const children = (node as Record<string, unknown>)[childrenKey];
  return Array.isArray(children) ? children : [];
}

function normalizeRoots<T>(tree: TreeRoot<T> | null | undefined): unknown[] {
  if (tree == null) {
    return [];
  }
  return Array.isArray(tree) ? tree : [tree];
}

function invokeIteratee<T>(
  current: TreeTraverseContext<T>,
  iteratee: TreeIteratee<T>,
): unknown {
  return iteratee(current.node, current.parent, current.depth, current.index, {
    parentNodes: current.parentNodes,
  });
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

interface DfsStackItem<T> {
  ctx: TreeTraverseContext<T>;
  exiting?: boolean;
}

function shouldDescendTree(resolved: ResolvedTreeTraverseOptions, depth: number): boolean {
  return resolved.maxDepth === 0 || depth < resolved.maxDepth;
}

function runIterateeAtDepth<T>(
  ctx: TreeTraverseContext<T>,
  iteratee: TreeIteratee<T>,
  resolved: ResolvedTreeTraverseOptions,
  stopOnFalse: boolean,
  invokeAtAllDepths: boolean,
): boolean {
  if (!invokeAtAllDepths && !shouldMatchTreeDepth(ctx.depth, resolved.maxDepth)) {
    return true;
  }
  const result = invokeIteratee(ctx, iteratee);
  if (stopOnFalse && shouldBreak(result)) {
    return false;
  }
  return true;
}

function walkDepthFirst<T>(
  roots: unknown[],
  iteratee: TreeIteratee<T>,
  resolved: ResolvedTreeTraverseOptions,
  stopOnFalse: boolean,
  invokeAtAllDepths: boolean,
): boolean {
  const stack: DfsStackItem<T>[] = [];
  const pathKeys = new Set<unknown>();
  const pathObjects = new Set<object>();

  for (let index = roots.length - 1; index >= 0; index--) {
    stack.push({
      ctx: {
        node: roots[index] as T,
        parent: null,
        parentKey: undefined,
        parentNodes: [],
        depth: 0,
        index,
      },
    });
  }

  while (stack.length > 0) {
    const item = stack.pop() as DfsStackItem<T>;
    const { ctx } = item;

    if (item.exiting) {
      exitTreePath(ctx.node, resolved.getKey(ctx.node), pathKeys, pathObjects);
      continue;
    }

    const nodeKey = resolved.getKey(ctx.node);
    if (isTreeCycle(ctx.node, nodeKey, pathKeys, pathObjects)) {
      continue;
    }

    enterTreePath(ctx.node, nodeKey, pathKeys, pathObjects);

    if (!runIterateeAtDepth(ctx, iteratee, resolved, stopOnFalse, invokeAtAllDepths)) {
      return false;
    }

    stack.push({ ctx, exiting: true });

    if (shouldDescendTree(resolved, ctx.depth)) {
      const children = getChildNodes(ctx.node, resolved.childrenKey);
      for (let index = children.length - 1; index >= 0; index--) {
        stack.push({
          ctx: {
            node: children[index] as T,
            parent: ctx.node,
            parentKey: nodeKey,
            parentNodes: ctx.parentNodes.concat(ctx.node),
            depth: ctx.depth + 1,
            index,
          },
        });
      }
    }
  }

  return true;
}

interface BfsQueueItem<T> {
  ctx: TreeTraverseContext<T>;
  pathKeys: Set<unknown>;
  pathObjects: Set<object>;
}

function walkBreadthFirst<T>(
  roots: unknown[],
  iteratee: TreeIteratee<T>,
  resolved: ResolvedTreeTraverseOptions,
  stopOnFalse: boolean,
  invokeAtAllDepths: boolean,
): boolean {
  const queue: BfsQueueItem<T>[] = roots.map((node, index) => ({
    ctx: {
      node: node as T,
      parent: null,
      parentKey: undefined,
      parentNodes: [],
      depth: 0,
      index,
    },
    pathKeys: new Set<unknown>(),
    pathObjects: new Set<object>(),
  }));

  while (queue.length > 0) {
    const current = queue.shift() as BfsQueueItem<T>;
    const { ctx, pathKeys, pathObjects } = current;
    const nodeKey = resolved.getKey(ctx.node);

    if (isTreeCycle(ctx.node, nodeKey, pathKeys, pathObjects)) {
      continue;
    }

    const nextPathKeys = new Set(pathKeys);
    const nextPathObjects = new Set(pathObjects);
    enterTreePath(ctx.node, nodeKey, nextPathKeys, nextPathObjects);

    if (!runIterateeAtDepth(ctx, iteratee, resolved, stopOnFalse, invokeAtAllDepths)) {
      return false;
    }

    const shouldDescend = shouldDescendTree(resolved, ctx.depth);
    if (shouldDescend) {
      const children = getChildNodes(ctx.node, resolved.childrenKey);
      for (let index = 0; index < children.length; index++) {
        queue.push({
          ctx: {
            node: children[index] as T,
            parent: ctx.node,
            parentKey: nodeKey,
            parentNodes: ctx.parentNodes.concat(ctx.node),
            depth: ctx.depth + 1,
            index,
          },
          pathKeys: nextPathKeys,
          pathObjects: nextPathObjects,
        });
      }
    }
  }

  return true;
}

/**
 * 树遍历内核；`order` 控制 DFS / BFS，`stopOnFalse` 对齐 forEach 中断语义。
 *
 * @internal
 */
export default function baseTreeTraverse<T>(
  tree: TreeRoot<T> | null | undefined,
  iteratee: TreeIteratee<T>,
  options: TreeTraverseOptions = {},
  order: 'dfs' | 'bfs',
  stopOnFalse: boolean,
  invokeAtAllDepths = false,
): boolean {
  const resolved = resolveTreeTraverseOptions(options);
  const roots = normalizeRoots(tree);
  if (!roots.length) {
    return true;
  }

  if (order === 'bfs') {
    return walkBreadthFirst(roots, iteratee, resolved, stopOnFalse, invokeAtAllDepths);
  }
  return walkDepthFirst(roots, iteratee, resolved, stopOnFalse, invokeAtAllDepths);
}

export type { ResolvedTreeTraverseOptions, TreeTraverseContext };
export { resolveTreeTraverseOptions };
