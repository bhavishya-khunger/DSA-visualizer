import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { GraphVisualizerState, GraphNodeElement, GraphEdge } from "@/components/visualizers/GraphVisualizer";

export interface BfsState extends GraphVisualizerState {
  queue?: { value: string | number; isPopped?: boolean; isHighlighted?: boolean }[];
  visited?: (string | number)[];
}

const bfsPseudocode = [
  "function bfs(graph, start):",
  "  queue = [start]",
  "  visited = {start}",
  "  while queue is not empty:",
  "    node = queue.shift()",
  "    for neighbor in graph[node]:",
  "      if neighbor not in visited:",
  "        visited.add(neighbor)",
  "        queue.push(neighbor)"
];

// Hardcoded undirected graph layout for BFS
const initialNodes: GraphNodeElement[] = [
  { id: 1, value: 1, x: 50, y: 15, status: "default" },
  { id: 2, value: 2, x: 20, y: 45, status: "default" },
  { id: 3, value: 3, x: 80, y: 45, status: "default" },
  { id: 4, value: 4, x: 35, y: 85, status: "default" },
  { id: 5, value: 5, x: 65, y: 85, status: "default" }
];

const initialEdges: GraphEdge[] = [
  { from: 1, to: 2, status: "default" },
  { from: 1, to: 3, status: "default" },
  { from: 2, to: 4, status: "default" },
  { from: 2, to: 5, status: "default" },
  { from: 3, to: 5, status: "default" }
];

const graphAdj: Record<number, number[]> = {
  1: [2, 3],
  2: [1, 4, 5],
  3: [1, 5],
  4: [2],
  5: [2, 3]
};

function generateBfsSteps(input: any): AlgorithmStep<BfsState>[] {
  const steps: AlgorithmStep<BfsState>[] = [];
  let nodes = [...initialNodes];
  let edges = [...initialEdges];
  
  let queue: number[] = [];
  let visualQueue: { value: number; isPopped: boolean; isHighlighted: boolean }[] = [];
  let visited: number[] = [];

  const addStep = (activeLines: number[], explanation: string, stateOverrides: Partial<BfsState> = {}) => {
    steps.push({
      state: {
        nodes: [...nodes],
        edges: [...edges],
        queue: [...visualQueue],
        visited: [...visited],
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  const startNode = 1;
  queue.push(startNode);
  visualQueue.push({ value: startNode, isPopped: false, isHighlighted: false });
  visited.push(startNode);
  
  nodes = nodes.map(n => n.id === startNode ? { ...n, status: "success" } : n);

  addStep([1, 2], `Initialize queue with start node ${startNode} and mark it as visited.`);

  while (queue.length > 0) {
    const node = queue.shift()!;
    
    // Mark as popped in visualQueue without mutating the object reference
    const vIdx = visualQueue.findIndex(q => !q.isPopped);
    if (vIdx !== -1) {
      visualQueue[vIdx] = { ...visualQueue[vIdx], isPopped: true, isHighlighted: true };
    }
    
    // Highlight current node
    nodes = nodes.map(n => n.id === node ? { ...n, status: "active" } : n);
    addStep([4], `Dequeue node ${node}.`, { queue: [...visualQueue] }); // Queue changed
    
    // Remove highlight from popped queue item
    if (vIdx !== -1) {
      visualQueue[vIdx] = { ...visualQueue[vIdx], isHighlighted: false };
    }

    const neighbors = graphAdj[node];
    for (const neighbor of neighbors) {
      addStep([5, 6], `Check neighbor ${neighbor} of node ${node}.`);
      
      if (!visited.includes(neighbor)) {
        visited.push(neighbor);
        queue.push(neighbor);
        visualQueue.push({ value: neighbor, isPopped: false, isHighlighted: true }); // Highlight on enqueue
        
        nodes = nodes.map(n => n.id === neighbor ? { ...n, status: "success" } : n);
        
        edges = edges.map(e => 
          (e.from === node && e.to === neighbor) || (e.from === neighbor && e.to === node)
            ? { ...e, status: "visited" }
            : e
        );

        addStep([7, 8], `Neighbor ${neighbor} is unvisited. Mark as visited and enqueue.`, { queue: [...visualQueue], visited: [...visited] });
        
        // Remove enqueue highlight
        visualQueue[visualQueue.length - 1] = { ...visualQueue[visualQueue.length - 1], isHighlighted: false };
      } else {
        addStep([6], `Neighbor ${neighbor} is already visited. Skip.`);
      }
    }

    nodes = nodes.map(n => n.id === node ? { ...n, status: "success" } : n);
  }

  addStep([], `Queue is empty. BFS complete. Visited order: [${visited.join(", ")}].`, { result: visited });

  return steps;
}

const bfsApproach: AlgorithmApproach<any, BfsState> = {
  id: "bfs",
  title: "Breadth-First Search",
  timeComplexity: "O(V + E)",
  spaceComplexity: "O(V)",
  pseudocode: bfsPseudocode,
  generateSteps: generateBfsSteps
};

export const bfsProblem: ProblemDefinition<any> = {
  id: "breadth-first-search",
  title: "Breadth-First Search (BFS)",
  difficulty: "MEDIUM",
  category: "Graphs",
  description: "Breadth-first search (BFS) is an algorithm for searching a tree data structure for a node that satisfies a given property. It starts at the tree root and explores all nodes at the present depth prior to moving on to the nodes at the next depth level.",
  defaultInput: {}, 
  approaches: [bfsApproach]
};
