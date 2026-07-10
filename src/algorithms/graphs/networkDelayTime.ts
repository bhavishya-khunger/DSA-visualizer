import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { GraphNodeElement, GraphEdge, GraphVisualizerState } from "@/components/visualizers/GraphVisualizer";

export interface NetworkDelayState extends GraphVisualizerState {
  distances?: Record<string | number, number>;
  result?: number;
}

const dijkstraPseudocode = [
  "function networkDelayTime(times, n, k):",
  "  graph = buildAdjacencyList(times)",
  "  dist = array of infinity, dist[k] = 0",
  "  pq = [(0, k)] // (distance, node)",
  "  while pq is not empty:",
  "    (d, u) = pq.popMin()",
  "    if d > dist[u]: continue",
  "    for (v, w) in graph[u]:",
  "      if dist[u] + w < dist[v]:",
  "        dist[v] = dist[u] + w",
  "        pq.push((dist[v], v))",
  "  maxDist = max(dist)",
  "  return maxDist == infinity ? -1 : maxDist"
];

function generateNetworkDelaySteps(input: { times: [number, number, number][], n: number, k: number }): AlgorithmStep<NetworkDelayState>[] {
  const steps: AlgorithmStep<NetworkDelayState>[] = [];
  const { times, n, k } = input;

  // Compute node positions in a circle for visualizer
  const nodes: GraphNodeElement[] = [];
  const radius = 40;
  for (let i = 1; i <= n; i++) {
    const angle = (Math.PI * 2 * (i - 1)) / n - Math.PI / 2;
    nodes.push({
      id: i,
      value: i,
      x: 50 + radius * Math.cos(angle),
      y: 50 + radius * Math.sin(angle),
      status: "default"
    });
  }

  const initialEdges: GraphEdge[] = times.map(([u, v, w]) => ({
    from: u,
    to: v,
    weight: w,
    directed: true,
    status: "default"
  }));

  let currentNodes = [...nodes];
  let currentEdges = [...initialEdges];
  const dist: Record<number, number> = {};
  for (let i = 1; i <= n; i++) dist[i] = Infinity;
  dist[k] = 0;

  const getNodes = (activeNode: number = -1, visitedNodes: number[] = []): GraphNodeElement[] => {
    return currentNodes.map(node => {
      let status: GraphNodeElement["status"] = "default";
      if (visitedNodes.includes(node.id as number)) status = "success";
      if (node.id === activeNode) status = "active";
      return { ...node, status };
    });
  };

  const addStep = (activeLines: number[], explanation: string, activeNode = -1, visitedNodes: number[] = []) => {
    steps.push({
      state: { 
        nodes: getNodes(activeNode, visitedNodes), 
        edges: [...currentEdges],
        distances: { ...dist }
      },
      activeLines,
      explanation
    });
  };

  addStep([1, 2, 3], `Initialize graph. Source node is ${k}. Distances to all nodes are Infinity, except dist[${k}] = 0.`);

  // Dijkstra's Algorithm
  const pq: { d: number, u: number }[] = [{ d: 0, u: k }];
  const visited: Set<number> = new Set();
  const edgeUsed: Set<string> = new Set();

  while (pq.length > 0) {
    pq.sort((a, b) => a.d - b.d);
    const { d, u } = pq.shift()!;

    addStep([5, 6], `Pop node ${u} with current distance ${d} from Priority Queue.`, u, Array.from(visited));

    if (visited.has(u)) {
      addStep([7], `Node ${u} is already processed. Continue.`, u, Array.from(visited));
      continue;
    }
    visited.add(u);

    // Get neighbors
    const neighbors = times.filter(t => t[0] === u);
    
    if (neighbors.length > 0) {
      addStep([8], `Check neighbors of node ${u}.`, u, Array.from(visited));
    }

    for (const [from, v, w] of neighbors) {
      // Highlight edge temporarily
      currentEdges = currentEdges.map(e => (e.from === u && e.to === v ? { ...e, status: "active" } : e));
      
      addStep([9], `Check edge ${u} -> ${v} (weight ${w}).`, u, Array.from(visited));

      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        pq.push({ d: dist[v], u: v });
        
        // Edge becomes part of the shortest path tree
        currentEdges = currentEdges.map(e => (e.from === u && e.to === v ? { ...e, status: "visited" } : e));
        addStep([10, 11], `Relaxation: dist[${u}] + ${w} = ${dist[v]} < dist[${v}]. Update dist[${v}] and push to PQ.`, u, Array.from(visited));
      } else {
        // Revert edge to default if not relaxed
        currentEdges = currentEdges.map(e => (e.from === u && e.to === v && e.status !== "visited" ? { ...e, status: "default" } : e));
        addStep([9], `No relaxation: dist[${u}] + ${w} >= dist[${v}].`, u, Array.from(visited));
      }
    }
  }

  let maxDist = 0;
  let allVisited = true;
  for (let i = 1; i <= n; i++) {
    if (dist[i] === Infinity) {
      allVisited = false;
      break;
    }
    if (dist[i] > maxDist) maxDist = dist[i];
  }

  const result = allVisited ? maxDist : -1;

  steps.push({
    state: { 
      nodes: getNodes(-1, Array.from(visited)), 
      edges: [...currentEdges],
      distances: { ...dist },
      result
    },
    activeLines: [12, 13],
    explanation: allVisited 
      ? `All nodes visited. The maximum delay time is ${maxDist}.`
      : `Not all nodes could be reached. Result is -1.`
  });

  return steps;
}

const dijkstraApproach: AlgorithmApproach<{ times: [number, number, number][], n: number, k: number }, NetworkDelayState> = {
  id: "dijkstra",
  title: "Dijkstra's Algorithm",
  timeComplexity: "O(E log V)", 
  spaceComplexity: "O(V + E)",
  pseudocode: dijkstraPseudocode,
  generateSteps: generateNetworkDelaySteps
};

export const networkDelayTimeProblem: ProblemDefinition<{ times: [number, number, number][], n: number, k: number }> = {
  id: "network-delay-time",
  title: "Network Delay Time",
  leetcodeUrl: "https://leetcode.com/problems/network-delay-time/",
  gfgUrl: "https://www.geeksforgeeks.org/network-delay-time/",
  difficulty: "MEDIUM",
  category: "Graphs",
  description: "You are given a network of n nodes, labeled from 1 to n. You are also given times, a list of travel times as directed edges times[i] = (u_i, v_i, w_i). We will send a signal from a given node k. Return the minimum time it takes for all the n nodes to receive the signal.",
  defaultInput: {
    times: [[2,1,1],[2,3,1],[3,4,1]],
    n: 4,
    k: 2
  },
  approaches: [dijkstraApproach]
};
