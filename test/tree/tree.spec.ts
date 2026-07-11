import filterTreeNodes from '../../src/tree/filterTreeNodes';
import findTreeNode from '../../src/tree/findTreeNode';
import forEachTree from '../../src/tree/forEachTree';
import mapTree from '../../src/tree/mapTree';
import pruneTree from '../../src/tree/pruneTree';
import getTreeDepth from '../../src/tree/getTreeDepth';
import getParentNodes from '../../src/tree/getParentNodes';
import toFlatList from '../../src/tree/toFlatList';
import toTree from '../../src/tree/toTree';
import traverseTree from '../../src/tree/traverseTree';
import traverseTreeBfs from '../../src/tree/traverseTreeBfs';

interface TreeNode {
  id: number;
  children?: TreeNode[];
}

const tree: TreeNode = {
  id: 1,
  children: [
    { id: 2, children: [{ id: 4 }] },
    { id: 3 },
  ],
};

describe('tree/traverseTree', () => {
  it('深度优先前序遍历', () => {
    const visited: number[] = [];
    traverseTree(tree, (node) => {
      visited.push((node as TreeNode).id);
    });
    expect(visited).toEqual([1, 2, 4, 3]);
  });

  it('传入 iteratee 返回 false 不中断', () => {
    const visited: number[] = [];
    traverseTree(tree, (node) => {
      visited.push((node as TreeNode).id);
      if ((node as TreeNode).id === 2) {
        return false;
      }
    });
    expect(visited).toEqual([1, 2, 4, 3]);
  });

  it('支持自定义 childrenKey', () => {
    const customTree = {
      id: 1,
      nodes: [{ id: 2 }],
    };
    const visited: number[] = [];
    traverseTree(customTree, (node) => {
      visited.push((node as { id: number }).id);
    }, { childrenKey: 'nodes' });
    expect(visited).toEqual([1, 2]);
  });

  it('支持森林（根节点数组）', () => {
    const visited: number[] = [];
    traverseTree([{ id: 1 }, { id: 2 }], (node) => {
      visited.push(node.id);
    });
    expect(visited).toEqual([1, 2]);
  });

  it('null/undefined 安全', () => {
    const iteratee = jest.fn();
    traverseTree(null, iteratee);
    expect(iteratee).not.toHaveBeenCalled();
  });

  it('maxDepth 为 1 时仅访问第 1 层节点', () => {
    const visited: number[] = [];
    traverseTree(tree, (node) => {
      visited.push((node as TreeNode).id);
    }, { maxDepth: 1 });
    expect(visited).toEqual([2, 3]);
  });

  it('maxDepth 非法值视为 0（全层访问）', () => {
    const visited: number[] = [];
    traverseTree(tree, (node) => {
      visited.push((node as TreeNode).id);
    }, { maxDepth: '1' as unknown as number });
    expect(visited).toEqual([1, 2, 4, 3]);
  });
});

describe('tree/traverseTreeBfs', () => {
  it('广度优先按层遍历', () => {
    const visited: number[] = [];
    traverseTreeBfs(tree, (node) => {
      visited.push((node as TreeNode).id);
    });
    expect(visited).toEqual([1, 2, 3, 4]);
  });

  it('传入 iteratee 返回 false 不中断', () => {
    const visited: number[] = [];
    traverseTreeBfs(tree, (node) => {
      visited.push((node as TreeNode).id);
      if ((node as TreeNode).id === 2) {
        return false;
      }
    });
    expect(visited).toEqual([1, 2, 3, 4]);
  });

  it('maxDepth 为 1 时仅访问第 1 层节点', () => {
    const visited: number[] = [];
    traverseTreeBfs(tree, (node) => {
      visited.push((node as TreeNode).id);
    }, { maxDepth: 1 });
    expect(visited).toEqual([2, 3]);
  });

  it('meta 含 parentNodes', () => {
    const rows: Array<{ currentId: number; parentIds: number[] }> = [];
    traverseTreeBfs(tree, (node, _parent, _depth, _index, meta) => {
      rows.push({
        currentId: (node as TreeNode).id,
        parentIds: meta.parentNodes.map((item) => (item as TreeNode).id),
      });
    });
    expect(rows).toEqual([
      { currentId: 1, parentIds: [] },
      { currentId: 2, parentIds: [1] },
      { currentId: 3, parentIds: [1] },
      { currentId: 4, parentIds: [1, 2] },
    ]);
  });
});

describe('tree/forEachTree', () => {
  it('深度优先遍历并返回原树', () => {
    const visited: number[] = [];
    expect(forEachTree(tree, (node) => {
      visited.push((node as TreeNode).id);
    })).toBe(tree);
    expect(visited).toEqual([1, 2, 4, 3]);
  });

  it('返回 false 时中断', () => {
    const visited: number[] = [];
    forEachTree(tree, (node) => {
      visited.push((node as TreeNode).id);
      if ((node as TreeNode).id === 2) {
        return false;
      }
    });
    expect(visited).toEqual([1, 2]);
  });

  it('meta 含 parentNodes', () => {
    const rows: Array<{ currentId: number; parentIds: number[] }> = [];
    forEachTree(tree, (node, _parent, _depth, _index, meta) => {
      rows.push({
        currentId: (node as TreeNode).id,
        parentIds: meta.parentNodes.map((item) => (item as TreeNode).id),
      });
    });
    expect(rows).toEqual([
      { currentId: 1, parentIds: [] },
      { currentId: 2, parentIds: [1] },
      { currentId: 4, parentIds: [1, 2] },
      { currentId: 3, parentIds: [1] },
    ]);
  });

  it('parentNodes 为从根到直接父节点的祖先链', () => {
    const menuTree = {
      id: 1,
      title: '系统管理',
      children: [
        { id: 2, title: '用户管理', children: [{ id: 4, title: '用户列表' }] },
        { id: 3, title: '角色管理' },
      ],
    };
    const rows: Array<{ currentId: number; parentIds: number[] }> = [];
    forEachTree(menuTree, (node, _parent, _depth, _index, meta) => {
      rows.push({
        currentId: (node as { id: number }).id,
        parentIds: meta.parentNodes.map((item) => (item as { id: number }).id),
      });
    });
    expect(rows).toEqual([
      { currentId: 1, parentIds: [] },
      { currentId: 2, parentIds: [1] },
      { currentId: 4, parentIds: [1, 2] },
      { currentId: 3, parentIds: [1] },
    ]);
  });

  it('maxDepth 为 1 时仅访问第 1 层节点', () => {
    const visited: number[] = [];
    forEachTree(tree, (node) => {
      visited.push((node as TreeNode).id);
    }, { maxDepth: 1 });
    expect(visited).toEqual([2, 3]);
  });
});

describe('tree/findTreeNode', () => {
  const menuTree = {
    id: 1,
    title: '系统管理',
    children: [
      { id: 2, title: '用户管理', children: [{ id: 4, title: '用户列表' }] },
      { id: 3, title: '角色管理' },
    ],
  };

  it('返回第一个命中节点并停止遍历', () => {
    const visited: number[] = [];
    const node = findTreeNode(menuTree, {
      predicate: (item) => {
        visited.push((item as { id: number }).id);
        return (item as { title: string }).title === '用户列表';
      },
    });
    expect((node as { id: number }).id).toBe(4);
    expect(visited).toEqual([1, 2, 4]);
  });

  it('未找到返回 undefined', () => {
    expect(findTreeNode(menuTree, { predicate: () => false })).toBeUndefined();
    expect(findTreeNode(null, { predicate: () => true })).toBeUndefined();
  });

  it('predicate 未传或非函数返回 null', () => {
    expect(findTreeNode(menuTree, {})).toBeNull();
    expect(findTreeNode(menuTree, { predicate: undefined })).toBeNull();
    expect(findTreeNode(menuTree, { predicate: 'x' as unknown as () => boolean })).toBeNull();
  });

  it('支持 options 字段映射', () => {
    const customTree = {
      value: 'root',
      title: '根',
      children: [{ value: 'child', title: '子' }],
    };
    const node = findTreeNode(customTree, {
      predicate: (node) => (node as { value: string }).value === 'child',
      keyField: 'value',
      labelField: 'title',
    });
    expect((node as { value: string }).value).toBe('child');
  });

  it('maxDepth 为 1 时仅在第 1 层匹配', () => {
    const node = findTreeNode(menuTree, {
      predicate: () => true,
      maxDepth: 1,
    });
    expect((node as { id: number }).id).toBe(2);
  });

  it('maxDepth 非法值视为 0（全层搜索）', () => {
    const node = findTreeNode(menuTree, {
      predicate: (node) => (node as { title: string }).title === '用户列表',
      maxDepth: 1.5 as unknown as number,
    });
    expect((node as { id: number }).id).toBe(4);
  });

  it('内置环检测，跳过环上节点', () => {
    interface CyclicNode {
      id: number;
      title: string;
      children?: CyclicNode[];
    }

    const cyclicTree: CyclicNode = { id: 1, title: '根', children: [] };
    const child: CyclicNode = { id: 2, title: '子', children: [] };
    const backRef: CyclicNode = { id: 1, title: '环' };
    child.children = [backRef];
    backRef.children = [cyclicTree];
    cyclicTree.children = [child];

    const visited: number[] = [];
    const node = findTreeNode(cyclicTree, {
      predicate: (item) => {
        visited.push((item as CyclicNode).id);
        return false;
      },
    });
    expect(node).toBeUndefined();
    expect(visited).toEqual([1, 2]);
  });
});

describe('tree/filterTreeNodes', () => {
  const menuTree = {
    id: 1,
    title: '系统管理',
    enabled: true,
    children: [
      { id: 2, title: '用户管理', enabled: true, children: [{ id: 4, title: '用户列表', enabled: false }] },
      { id: 3, title: '角色管理', enabled: false },
    ],
  };

  it('返回所有命中节点', () => {
    const nodes = filterTreeNodes(menuTree, {
      predicate: (node) => (node as { enabled: boolean }).enabled,
    });
    expect(nodes.map((node) => (node as { id: number }).id)).toEqual([1, 2]);
  });

  it('空树返回空数组', () => {
    expect(filterTreeNodes(null, { predicate: () => true })).toEqual([]);
  });

  it('predicate 未传或非函数返回空数组', () => {
    expect(filterTreeNodes(menuTree, {})).toEqual([]);
    expect(filterTreeNodes(menuTree, { predicate: undefined })).toEqual([]);
    expect(filterTreeNodes(menuTree, { predicate: 1 as unknown as () => boolean })).toEqual([]);
  });

  it('predicate 可使用 meta', () => {
    const nodes = filterTreeNodes(menuTree, {
      predicate: (_node, _parent, depth) => depth === 2,
    });
    expect(nodes.map((node) => (node as { id: number }).id)).toEqual([4]);
  });

  it('maxDepth 为 1 时仅返回第 1 层命中节点', () => {
    const nodes = filterTreeNodes(menuTree, {
      predicate: () => true,
      maxDepth: 1,
    });
    expect(nodes.map((node) => (node as { id: number }).id)).toEqual([2, 3]);
  });

  it('maxDepth 非法值视为 0（全层过滤）', () => {
    const nodes = filterTreeNodes(menuTree, {
      predicate: () => true,
      maxDepth: '1' as unknown as number,
    });
    expect(nodes.map((node) => (node as { id: number }).id)).toEqual([1, 2, 4, 3]);
  });

  it('内置环检测，跳过环上节点', () => {
    interface CyclicNode {
      id: number;
      title: string;
      children?: CyclicNode[];
    }

    const cyclicTree: CyclicNode = { id: 1, title: '根', children: [] };
    const child: CyclicNode = { id: 2, title: '子', children: [] };
    const backRef: CyclicNode = { id: 1, title: '环' };
    child.children = [backRef];
    backRef.children = [cyclicTree];
    cyclicTree.children = [child];

    const nodes = filterTreeNodes(cyclicTree, {
      predicate: () => true,
    });
    expect(nodes.map((node) => (node as CyclicNode).id)).toEqual([1, 2]);
  });
});

describe('tree/getParentNodes', () => {
  const menuTree = {
    id: 1,
    title: '系统管理',
    children: [
      { id: 2, title: '用户管理', children: [{ id: 4, title: '用户列表' }] },
      { id: 3, title: '角色管理' },
    ],
  };

  it('返回目标节点的全部父级节点', () => {
    const parents = getParentNodes(menuTree, {
      predicate: (node) => (node as { id: number }).id === 4,
    });
    expect(parents?.map((node) => (node as { id: number }).id)).toEqual([1, 2]);
  });

  it('根节点命中返回空数组', () => {
    expect(getParentNodes(menuTree, {
      predicate: (node) => (node as { id: number }).id === 1,
    })).toEqual([]);
  });

  it('未找到返回 undefined', () => {
    expect(getParentNodes(menuTree, { predicate: () => false })).toBeUndefined();
    expect(getParentNodes(null, { predicate: () => true })).toBeUndefined();
  });

  it('predicate 未传或非函数返回 null', () => {
    expect(getParentNodes(menuTree, {})).toBeNull();
    expect(getParentNodes(menuTree, { predicate: undefined })).toBeNull();
    expect(getParentNodes(menuTree, { predicate: 'x' as unknown as () => boolean })).toBeNull();
  });

  it('maxDepth 为 1 时仅在第 1 层匹配', () => {
    const parents = getParentNodes(menuTree, {
      predicate: (node) => (node as { id: number }).id === 2,
      maxDepth: 1,
    });
    expect(parents?.map((node) => (node as { id: number }).id)).toEqual([1]);
  });
});

describe('tree/toTree', () => {
  interface FlatNode {
    id: number;
    title: string;
    parentId?: number;
    children?: FlatNode[];
  }

  interface CustomFlatNode {
    value: string;
    title: string;
    pid?: string;
    nodes?: CustomFlatNode[];
  }

  const flatList: FlatNode[] = [
    { id: 1, title: '系统管理' },
    { id: 2, title: '用户管理', parentId: 1 },
    { id: 4, title: '用户列表', parentId: 2 },
    { id: 3, title: '角色管理', parentId: 1 },
  ];

  it('扁平列表转嵌套树', () => {
    const roots = toTree(flatList) as FlatNode[];
    expect(roots).toHaveLength(1);
    expect(roots[0].id).toBe(1);
    expect(roots[0].children?.map((node) => node.id)).toEqual([2, 3]);
    expect(roots[0].children?.[0].children?.[0].id).toBe(4);
  });

  it('多根节点返回森林', () => {
    const roots = toTree([
      { id: 1, title: '根一' },
      { id: 2, title: '根二' },
    ]);
    expect(roots.map((node) => node.id)).toEqual([1, 2]);
  });

  it('空列表返回空数组', () => {
    expect(toTree([])).toEqual([]);
    expect(toTree(null)).toEqual([]);
  });

  it('支持自定义字段映射', () => {
    const roots = toTree([
      { value: 'root', title: '根' },
      { value: 'child', title: '子', pid: 'root' },
    ], {
      keyField: 'value',
      parentIdField: 'pid',
      childrenKey: 'nodes',
    }) as CustomFlatNode[];
    expect(roots[0].value).toBe('root');
    expect(roots[0].nodes?.[0].value).toBe('child');
  });
});

describe('tree/toFlatList', () => {
  interface FlatNode {
    id: number;
    title: string;
    parentId?: number;
    children?: FlatNode[];
  }

  const nestedTree: FlatNode = {
    id: 1,
    title: '系统管理',
    children: [
      { id: 2, title: '用户管理', children: [{ id: 4, title: '用户列表' }] },
      { id: 3, title: '角色管理' },
    ],
  };

  it('嵌套树转扁平列表', () => {
    const list = toFlatList(nestedTree) as Array<FlatNode & { parentId?: number }>;
    expect(list.map((node) => node.id)).toEqual([1, 2, 4, 3]);
    expect(list.find((node) => node.id === 2)?.parentId).toBe(1);
    expect(list.find((node) => node.id === 4)?.parentId).toBe(2);
    expect(list.find((node) => node.id === 1)?.parentId).toBeUndefined();
    expect(list.every((node) => !('children' in node))).toBe(true);
  });

  it('与 toTree 互逆', () => {
    const flatList = [
      { id: 1, title: '系统管理' },
      { id: 2, title: '用户管理', parentId: 1 },
      { id: 3, title: '角色管理', parentId: 1 },
    ];
    expect(toFlatList(toTree(flatList)[0]).map((node) => node.id)).toEqual([1, 2, 3]);
  });

  it('null/undefined 返回空数组', () => {
    expect(toFlatList(null)).toEqual([]);
    expect(toFlatList(undefined)).toEqual([]);
  });

  it('maxDepth 为 1 时仅展开第 1 层', () => {
    const list = toFlatList(nestedTree, { maxDepth: 1 });
    expect(list.map((node) => node.id)).toEqual([2, 3]);
  });

  it('支持森林', () => {
    const list = toFlatList([{ id: 1 }, { id: 2 }]);
    expect(list.map((node) => node.id)).toEqual([1, 2]);
  });
});

describe('tree/getTreeDepth', () => {
  it('返回树的最大深度', () => {
    expect(getTreeDepth(tree)).toBe(2);
  });

  it('单节点深度为 0', () => {
    expect(getTreeDepth({ id: 1 })).toBe(0);
  });

  it('null/undefined 返回 0', () => {
    expect(getTreeDepth(null)).toBe(0);
    expect(getTreeDepth(undefined)).toBe(0);
  });

  it('maxDepth 限制统计范围', () => {
    expect(getTreeDepth(tree, { maxDepth: 1 })).toBe(1);
  });

  it('支持自定义 childrenKey', () => {
    expect(getTreeDepth({
      id: 1,
      nodes: [{ id: 2, nodes: [{ id: 3 }] }],
    }, { childrenKey: 'nodes' })).toBe(2);
  });

  it('支持森林', () => {
    expect(getTreeDepth([
      { id: 1, children: [{ id: 2 }] },
      { id: 3 },
    ])).toBe(1);
  });
});

describe('tree/mapTree', () => {
  interface MapNode {
    id: number;
    title: string;
    children?: MapNode[];
  }

  const nestedTree: MapNode = {
    id: 1,
    title: '根',
    children: [
      { id: 2, title: '子', children: [{ id: 4, title: '孙' }] },
      { id: 3, title: '子二' },
    ],
  };

  it('映射节点并保留树形结构', () => {
    const mapped = mapTree(nestedTree, (node) => ({
      ...node,
      title: `[${node.title}]`,
    })) as MapNode;
    expect(mapped.title).toBe('[根]');
    expect(mapped.children?.map((node) => node.title)).toEqual(['[子]', '[子二]']);
    expect(mapped.children?.[0].children?.[0].title).toBe('[孙]');
    expect(nestedTree.children?.[0].title).toBe('子');
  });

  it('null/undefined 原样返回', () => {
    expect(mapTree(null, (node) => node)).toBeNull();
    expect(mapTree(undefined, (node) => node)).toBeUndefined();
  });

  it('maxDepth 限制递归深度', () => {
    const mapped = mapTree(nestedTree, (node) => ({ ...node }), { maxDepth: 1 }) as MapNode;
    expect(mapped.children?.map((node) => node.id)).toEqual([2, 3]);
    expect(mapped.children?.[0].children).toBeUndefined();
  });

  it('支持自定义 childrenKey', () => {
    const source = {
      id: 1,
      title: '根',
      nodes: [{ id: 2, title: '子' }],
    };
    const mapped = mapTree(source, (node) => ({
      ...node,
      title: `${node.title}!`,
    }), { childrenKey: 'nodes' }) as { title: string; nodes?: { title: string }[] };
    expect(mapped.title).toBe('根!');
    expect(mapped.nodes?.[0].title).toBe('子!');
  });

  it('mapper 可使用 meta.parentNodes', () => {
    interface MappedNode {
      id: number;
      depth: number;
      parentIds: number[];
      children?: MappedNode[];
    }

    const mapped = mapTree(nestedTree, (node, _parent, depth, _index, meta) => ({
      id: node.id,
      depth,
      parentIds: meta.parentNodes.map((item) => (item as MapNode).id),
    })) as MappedNode;
    expect(mapped.parentIds).toEqual([]);
    expect(mapped.children?.[0].parentIds).toEqual([1]);
  });

  it('支持森林', () => {
    const mapped = mapTree([{ id: 1, title: 'a' }, { id: 2, title: 'b' }], (node) => ({
      ...node,
      title: node.title.toUpperCase(),
    })) as MapNode[];
    expect(mapped.map((node) => node.title)).toEqual(['A', 'B']);
  });
});

describe('tree/pruneTree', () => {
  interface PruneNode {
    id: number;
    title: string;
    children?: PruneNode[];
  }

  const nestedTree: PruneNode = {
    id: 1,
    title: '根',
    children: [
      { id: 2, title: '' },
      { id: 3, title: '保留', children: [{ id: 4, title: '孙' }] },
    ],
  };

  it('剔除 predicate 命中节点并保留树形', () => {
    const pruned = pruneTree(nestedTree, {
      predicate: (node) => !node.title?.trim(),
    }) as PruneNode;
    expect(pruned.id).toBe(1);
    expect(pruned.children?.map((node) => node.id)).toEqual([3]);
    expect(pruned.children?.[0].children?.[0].id).toBe(4);
    expect(nestedTree.children?.[0].title).toBe('');
  });

  it('命中中间节点时子树一并移除', () => {
    const source: PruneNode = {
      id: 1,
      title: '根',
      children: [
        {
          id: 2,
          title: '剔除',
          children: [{ id: 5, title: '不应保留' }],
        },
        { id: 3, title: '保留' },
      ],
    };
    const pruned = pruneTree(source, {
      predicate: (node) => node.id === 2,
    }) as PruneNode;
    expect(pruned.children?.map((node) => node.id)).toEqual([3]);
  });

  it('子节点全部被剔除后向上剔除空壳父节点', () => {
    const source: PruneNode = {
      id: 1,
      title: '根',
      children: [
        {
          id: 2,
          title: '父',
          children: [{ id: 3, title: '' }],
        },
        { id: 4, title: '保留' },
      ],
    };
    const pruned = pruneTree(source, {
      predicate: (node) => !node.title?.trim(),
    }) as PruneNode;
    expect(pruned.id).toBe(1);
    expect(pruned.children?.map((node) => node.id)).toEqual([4]);
  });

  it('剔除 children 为空的节点', () => {
    const source: PruneNode = {
      id: 1,
      title: '根',
      children: [
        { id: 2, title: '有子', children: [{ id: 4, title: '孙' }] },
        { id: 3, title: '无子', children: [] },
      ],
    };
    const pruned = pruneTree(source, {
      predicate: (node) => Array.isArray(node.children) && node.children.length === 0,
    }) as PruneNode;
    expect(pruned.children?.map((node) => node.id)).toEqual([2]);
  });

  it('null/undefined 原样返回', () => {
    expect(pruneTree(null, { predicate: () => false })).toBeNull();
    expect(pruneTree(undefined, { predicate: () => false })).toBeUndefined();
  });

  it('predicate 未传或非函数返回 null', () => {
    expect(pruneTree(nestedTree, {})).toBeNull();
    expect(pruneTree(nestedTree, { predicate: undefined })).toBeNull();
    expect(pruneTree(nestedTree, { predicate: 1 as unknown as () => boolean })).toBeNull();
  });

  it('根被全部剔除时返回 undefined', () => {
    expect(pruneTree({ id: 1, title: '' }, { predicate: (node) => !node.title?.trim() })).toBeUndefined();
  });

  it('森林根被剔除后过滤掉', () => {
    const pruned = pruneTree(
      [{ id: 1, title: '' }, { id: 2, title: '保留' }],
      { predicate: (node) => !node.title?.trim() },
    ) as PruneNode[];
    expect(pruned.map((node) => node.id)).toEqual([2]);
  });

  it('森林全部被剔除时返回空数组', () => {
    expect(pruneTree(
      [{ id: 1, title: '' }, { id: 2, title: '  ' }],
      { predicate: (node) => !node.title?.trim() },
    )).toEqual([]);
  });

  it('maxDepth 限制递归深度', () => {
    const source: PruneNode = {
      id: 1,
      title: '根',
      children: [
        { id: 2, title: '父', children: [{ id: 3, title: '剔除' }] },
      ],
    };
    const pruned = pruneTree(source, {
      predicate: (_node, _parent, depth) => depth === 2,
      maxDepth: 1,
    }) as PruneNode;
    expect(pruned.children?.[0].id).toBe(2);
    expect(pruned.children?.[0].children?.map((node) => node.id)).toEqual([3]);
  });

  it('支持自定义 childrenKey', () => {
    const source = {
      id: 1,
      title: '根',
      nodes: [
        { id: 2, title: '' },
        { id: 3, title: '保留' },
      ],
    };
    const pruned = pruneTree(source, {
      predicate: (node) => !(node as { title: string }).title?.trim(),
      childrenKey: 'nodes',
    }) as { id: number; nodes?: { id: number }[] };
    expect(pruned.nodes?.map((node) => node.id)).toEqual([3]);
  });

  it('环检测时跳过重复节点且不会死循环', () => {
    interface CyclicNode {
      id: number;
      title: string;
      children?: CyclicNode[];
    }

    const child: CyclicNode = { id: 2, title: '子' };
    const cyclicTree: CyclicNode = { id: 1, title: '根', children: [child] };
    child.children = [cyclicTree];

    expect(() => {
      pruneTree(cyclicTree, { predicate: () => false });
    }).not.toThrow();
    expect(pruneTree(cyclicTree, { predicate: () => false })).toBeUndefined();
  });
});
