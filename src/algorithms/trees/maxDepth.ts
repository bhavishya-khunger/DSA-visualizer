import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { TreeVisualizerState, TreeNodeElement } from "@/components/visualizers/TreeVisualizer";

export interface MaxDepthState extends TreeVisualizerState {
  currentDepth?: number;
  maxDepth?: number;
}

const dfsPseudocode = [
  "function maxDepth(root):",
  "  if root is null:",
  "    return 0",
  "  left_depth = maxDepth(root.left)",
  "  right_depth = maxDepth(root.right)",
  "  return max(left_depth, right_depth) + 1"
];

// We define a hardcoded tree for this problem to visualize cleanly
const initialTreeNodes: TreeNodeElement[] = [
  { id: 1, value: 3, x: 50, y: 10, status: "default", childrenIds: [2, 3] },
  { id: 2, value: 9, x: 25, y: 40, status: "default" },
  { id: 3, value: 20, x: 75, y: 40, status: "default", childrenIds: [4, 5] },
  { id: 4, value: 15, x: 62.5, y: 70, status: "default" },
  { id: 5, value: 7, x: 87.5, y: 70, status: "default" }
];

function generateDfsSteps(input: any): AlgorithmStep<MaxDepthState>[] {
  const steps: AlgorithmStep<MaxDepthState>[] = [];
  let nodes = [...initialTreeNodes];
  
  const addStep = (activeLines: number[], explanation: string, currentNodes: TreeNodeElement[], stateOverrides: Partial<MaxDepthState> = {}) => {
    steps.push({
      state: {
        nodes: [...currentNodes],
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  addStep([1], "Start DFS to find the maximum depth.", nodes, { currentDepth: 0, maxDepth: 0 });

  let maxDepth = 0;

  function dfs(nodeId: number | string | undefined, depth: number): number {
    if (nodeId === undefined) {
      addStep([2, 3], "Node is null. Returning 0.", nodes, { currentDepth: depth, maxDepth });
      return 0;
    }

    const nodeIndex = nodes.findIndex(n => n.id === nodeId);
    const node = nodes[nodeIndex];

    nodes = nodes.map(n => n.id === nodeId ? { ...n, status: "active" } : n);
    addStep([1], `Visiting node ${node.value} at depth ${depth + 1}.`, nodes, { currentDepth: depth + 1, maxDepth });

    const leftId = node.childrenIds && node.childrenIds.length > 0 ? node.childrenIds[0] : undefined;
    const rightId = node.childrenIds && node.childrenIds.length > 1 ? node.childrenIds[1] : undefined;

    addStep([4], `Traversing left child of node ${node.value}.`, nodes, { currentDepth: depth + 1, maxDepth });
    const leftDepth = dfs(leftId, depth + 1);

    // After returning from left, set this node back to active to show we're back here
    nodes = nodes.map(n => n.id === nodeId ? { ...n, status: "active" } : n);
    addStep([5], `Traversing right child of node ${node.value}.`, nodes, { currentDepth: depth + 1, maxDepth });
    const rightDepth = dfs(rightId, depth + 1);

    nodes = nodes.map(n => n.id === nodeId ? { ...n, status: "active" } : n);
    const currentMax = Math.max(leftDepth, rightDepth) + 1;
    if (currentMax > maxDepth) {
      maxDepth = currentMax;
    }

    addStep([6], `Subtree max depths for node ${node.value}: left=${leftDepth}, right=${rightDepth}. Returning ${currentMax}.`, nodes, { currentDepth: depth + 1, maxDepth });

    nodes = nodes.map(n => n.id === nodeId ? { ...n, status: "success" } : n); // Mark fully visited

    return currentMax;
  }

  dfs(1, 0);

  nodes = nodes.map(n => ({ ...n, status: "default" }));
  addStep([], `DFS traversal complete. Maximum depth is ${maxDepth}.`, nodes, { currentDepth: undefined, result: maxDepth });

  return steps;
}

const dfsApproach: AlgorithmApproach<any, MaxDepthState> = {
  id: "dfs",
  title: "Optimized (DFS)",
  timeComplexity: "O(n)",
  spaceComplexity: "O(h)",
  pseudocode: dfsPseudocode,
  generateSteps: generateDfsSteps
};

export const maxDepthProblem: ProblemDefinition<any> = {
  id: "maximum-depth-of-binary-tree",
  title: "Maximum Depth of Binary Tree",
  leetcodeUrl: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
  difficulty: "EASY",
  category: "Trees",
  description: "Given the root of a binary tree, return its maximum depth. A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
  defaultInput: {}, // We use hardcoded tree for now as custom parsing is complex
  approaches: [dfsApproach]
};
