import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { TreeVisualizerState, TreeNodeElement } from "@/components/visualizers/TreeVisualizer";

export interface BuildTreeState extends TreeVisualizerState {
  preorder?: number[];
  postorder?: number[];
  preIdx?: number;
  postIdx?: number;
  result?: number[]; // level order traversal for final result
}

const buildTreePseudocode = [
  "function constructFromPrePost(pre, post):",
  "  preIndex = 0, postIndex = 0",
  "  function construct():",
  "    node = new TreeNode(pre[preIndex++])",
  "    if node.val != post[postIndex]:",
  "      node.left = construct()",
  "    if node.val != post[postIndex]:",
  "      node.right = construct()",
  "    postIndex++",
  "    return node",
  "  return construct()"
];

function generateBuildTreeSteps(input: { preorder: number[], postorder: number[] }): AlgorithmStep<BuildTreeState>[] {
  const steps: AlgorithmStep<BuildTreeState>[] = [];
  const { preorder, postorder } = input;
  
  let preIndex = 0;
  let postIndex = 0;
  
  let nodeIdCounter = 0;
  interface Node {
    id: number;
    val: number;
    left?: Node;
    right?: Node;
  }
  
  // We need to keep a global record of the tree as it's built to render it
  const allNodes: Node[] = [];

  const getVisualNodes = (activeId = -1): TreeNodeElement[] => {
    const vNodes: TreeNodeElement[] = [];
    const visited = new Set<number>();
    
    // Helper to compute positions
    const computePositions = (node: Node, depth: number, leftBound: number, rightBound: number) => {
      if (visited.has(node.id)) return;
      visited.add(node.id);
      
      const x = (leftBound + rightBound) / 2;
      const y = 10 + depth * 25;
      
      const childrenIds = [];
      if (node.left) childrenIds.push(node.left.id);
      if (node.right) childrenIds.push(node.right.id);

      vNodes.push({
        id: node.id,
        value: node.val,
        x,
        y,
        status: node.id === activeId ? "active" : "success",
        childrenIds
      });

      if (node.left) computePositions(node.left, depth + 1, leftBound, x);
      if (node.right) computePositions(node.right, depth + 1, x, rightBound);
    };

    // First do a pass from root
    if (allNodes.length > 0) {
      computePositions(allNodes[0], 0, 0, 100);
    }
    
    // Any remaining nodes are not yet connected to the main tree (they are in subtrees currently being built)
    // Draw them spaced out horizontally at the bottom
    let disconnectedIdx = 0;
    for (const node of allNodes) {
      if (!visited.has(node.id)) {
        // They are standalone right now, give them a temp position
        computePositions(node, 3, disconnectedIdx * 20, (disconnectedIdx + 1) * 20);
        disconnectedIdx++;
      }
    }
    
    return vNodes;
  };

  const addStep = (activeLines: number[], explanation: string, activeId = -1) => {
    steps.push({
      state: { 
        nodes: getVisualNodes(activeId),
        preorder,
        postorder,
        preIdx: preIndex,
        postIdx: postIndex
      },
      activeLines,
      explanation
    });
  };

  addStep([1, 2], `Start construction. preIndex = 0, postIndex = 0.`);

  const construct = (): Node => {
    const val = preorder[preIndex++];
    const node: Node = { id: nodeIdCounter++, val };
    allNodes.push(node);
    
    addStep([4], `Create node ${val} from preorder[${preIndex - 1}].`, node.id);

    if (node.val !== postorder[postIndex]) {
      addStep([5], `node.val (${node.val}) != postorder[${postIndex}] (${postorder[postIndex]}). Must have a left child.`, node.id);
      addStep([6], `Recursively construct left child of ${node.val}.`, node.id);
      node.left = construct();
    }

    if (node.val !== postorder[postIndex]) {
      addStep([7], `node.val (${node.val}) != postorder[${postIndex}] (${postorder[postIndex]}). Must have a right child.`, node.id);
      addStep([8], `Recursively construct right child of ${node.val}.`, node.id);
      node.right = construct();
    }

    postIndex++;
    addStep([9, 10], `Finished sub-tree for ${node.val}. Increment postIndex to ${postIndex} and return node.`, node.id);
    
    return node;
  };

  const root = construct();

  const levelOrder = [];
  const q = [root];
  while(q.length > 0) {
    const n = q.shift()!;
    levelOrder.push(n.val);
    if(n.left) q.push(n.left);
    if(n.right) q.push(n.right);
  }

  steps.push({
    state: { 
      nodes: getVisualNodes(-1),
      result: levelOrder
    },
    activeLines: [11],
    explanation: `Tree constructed successfully! Level order traversal is [${levelOrder.join(", ")}].`
  });

  return steps;
}

const recursiveApproach: AlgorithmApproach<{ preorder: number[], postorder: number[] }, BuildTreeState> = {
  id: "recursive",
  title: "Recursive Construction",
  timeComplexity: "O(N)", 
  spaceComplexity: "O(H)",
  pseudocode: buildTreePseudocode,
  generateSteps: generateBuildTreeSteps
};

export const buildTreeProblem: ProblemDefinition<{ preorder: number[], postorder: number[] }> = {
  id: "construct-binary-tree-from-preorder-and-postorder-traversal",
  title: "Construct Tree from Pre & Postorder",
  leetcodeUrl: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/",
  gfgUrl: "https://www.geeksforgeeks.org/full-and-complete-binary-tree-from-given-preorder-and-postorder-traversals/",
  difficulty: "MEDIUM",
  category: "Trees",
  description: "Construct a binary tree from its preorder and postorder traversals and return its root.",
  defaultInput: {
    preorder: [1, 2, 4, 5, 3, 6, 7],
    postorder: [4, 5, 2, 6, 7, 3, 1]
  },
  approaches: [recursiveApproach]
};
