import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { GraphNodeElement, GraphEdge, GraphVisualizerState } from "@/components/visualizers/GraphVisualizer";

export interface MColoringState extends GraphVisualizerState {
  colorsAssigned?: Record<number, number>;
  result?: boolean;
}

const mColoringPseudocode = [
  "function graphColoring(graph, m, n):",
  "  color = array of 0s of size n",
  "  function solve(node):",
  "    if node == n: return true",
  "    for c from 1 to m:",
  "      if isSafe(node, color, c):",
  "        color[node] = c",
  "        if solve(node + 1): return true",
  "        color[node] = 0",
  "    return false",
  "  return solve(0)"
];

const COLORS = [
  "", // 0 is uncolored
  "bg-red-500", // 1
  "bg-blue-500", // 2
  "bg-green-500", // 3
  "bg-yellow-500", // 4
];

function generateMColoringSteps(input: { edges: [number, number][], m: number, n: number }): AlgorithmStep<MColoringState>[] {
  const steps: AlgorithmStep<MColoringState>[] = [];
  const { edges, m, n } = input;

  // Build adjacency list
  const adj: number[][] = Array(n).fill(0).map(() => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  // Node layout (circle)
  const nodes: GraphNodeElement[] = [];
  const radius = 40;
  for (let i = 0; i < n; i++) {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    nodes.push({
      id: i,
      value: i,
      x: 50 + radius * Math.cos(angle),
      y: 50 + radius * Math.sin(angle),
      status: "default"
    });
  }

  const initialEdges: GraphEdge[] = edges.map(([u, v]) => ({
    from: u,
    to: v,
    status: "default"
  }));

  const color: number[] = Array(n).fill(0);

  const getNodes = (activeNode = -1, checkingNode = -1): GraphNodeElement[] => {
    return nodes.map((node, i) => {
      let status: GraphNodeElement["status"] = "default";
      if (i === activeNode) status = "active";
      if (i === checkingNode) status = "error"; // Using error temporarily to show conflict
      return { 
        ...node, 
        status,
        color: color[i] > 0 ? COLORS[color[i]] : undefined
      };
    });
  };

  const addStep = (activeLines: number[], explanation: string, activeNode = -1, checkingNode = -1) => {
    steps.push({
      state: { 
        nodes: getNodes(activeNode, checkingNode), 
        edges: initialEdges,
      },
      activeLines,
      explanation
    });
  };

  addStep([1, 2], `Initialize graph with ${n} nodes. Need to color using at most ${m} colors.`);

  const isSafe = (node: number, c: number): boolean => {
    for (const neighbor of adj[node]) {
      addStep([6], `Checking neighbor ${neighbor} of node ${node}.`, node, neighbor);
      if (color[neighbor] === c) {
        addStep([6], `Conflict! Neighbor ${neighbor} already has color ${c}.`, node, neighbor);
        return false;
      }
    }
    return true;
  };

  const solve = (node: number): boolean => {
    if (node === n) {
      addStep([4], `All ${n} nodes have been successfully colored!`);
      return true;
    }

    addStep([3], `Trying to color node ${node}.`, node);

    for (let c = 1; c <= m; c++) {
      addStep([5], `Trying Color ${c} for node ${node}.`, node);
      
      if (isSafe(node, c)) {
        addStep([7], `Color ${c} is safe for node ${node}. Assigning it.`, node);
        color[node] = c;
        
        addStep([8], `Recursively solving for node ${node + 1}.`, node);
        if (solve(node + 1)) {
          return true;
        }
        
        addStep([9], `Backtracking from node ${node + 1}. Removing Color ${c} from node ${node}.`, node);
        color[node] = 0;
      }
    }
    
    addStep([10], `Failed to color node ${node} with any of the ${m} colors. Returning false.`, node);
    return false;
  };

  const result = solve(0);

  steps.push({
    state: { 
      nodes: getNodes(), 
      edges: initialEdges,
      result
    },
    activeLines: [11],
    explanation: result 
      ? `Successfully colored the graph using at most ${m} colors.`
      : `It is impossible to color this graph using ${m} colors.`
  });

  return steps;
}

const backtrackingApproach: AlgorithmApproach<{ edges: [number, number][], m: number, n: number }, MColoringState> = {
  id: "backtracking",
  title: "Backtracking",
  timeComplexity: "O(m^V)", 
  spaceComplexity: "O(V)",
  pseudocode: mColoringPseudocode,
  generateSteps: generateMColoringSteps
};

export const mColoringProblem: ProblemDefinition<{ edges: [number, number][], m: number, n: number }> = {
  id: "m-coloring-problem",
  title: "M Coloring Problem",
  leetcodeUrl: "https://www.geeksforgeeks.org/m-coloring-problem-backtracking-5/",
  gfgUrl: "https://www.geeksforgeeks.org/m-coloring-problem-backtracking-5/",
  difficulty: "MEDIUM",
  category: "Graphs",
  description: "Determine if it's possible to color a graph with M colors such that no two adjacent vertices have the same color.",
  defaultInput: {
    n: 4,
    m: 3,
    edges: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]]
  },
  approaches: [backtrackingApproach]
};
