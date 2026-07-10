import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { GridCell, GridVisualizerState } from "@/components/visualizers/GridVisualizer";

export interface RatInMazeState extends GridVisualizerState {
  result?: string[];
  paths?: string[];
  currentPath?: string;
}

const ratInMazePseudocode = [
  "function findPaths(maze, n):",
  "  paths = []",
  "  visited = empty nxn grid",
  "  function backtrack(r, c, currentPath):",
  "    if r == n-1 and c == n-1:",
  "      paths.push(currentPath)",
  "      return",
  "    visited[r][c] = true",
  "    for dir in ['D', 'L', 'R', 'U']:",
  "      nextR, nextC = move(r, c, dir)",
  "      if isSafe(maze, nextR, nextC, visited):",
  "        backtrack(nextR, nextC, currentPath + dir)",
  "    visited[r][c] = false",
  "  if maze[0][0] == 1:",
  "    backtrack(0, 0, '')",
  "  return paths"
];

function generateRatInMazeSteps(input: { maze: number[][] }): AlgorithmStep<RatInMazeState>[] {
  const steps: AlgorithmStep<RatInMazeState>[] = [];
  const maze = input.maze;
  const n = maze.length;
  const visited: boolean[][] = Array(n).fill(false).map(() => Array(n).fill(false));
  const paths: string[] = [];
  const pathCells: {r: number, c: number}[] = [];

  const getGrid = (activeR = -1, activeC = -1, success = false, error = false, tryingRat = false): GridCell[][] => {
    return maze.map((row, r) => 
      row.map((val, c) => {
        let status: GridCell["status"] = val === 0 ? "blocked" : "default";
        
        if (visited[r][c]) {
          status = "path";
        }
        
        let icon: GridCell["icon"] = null;
        if (r === activeR && c === activeC && tryingRat) {
          icon = "rat";
        }
        
        if (r === activeR && c === activeC) {
          status = error ? "error" : success ? "success" : "active";
        }
        
        return { row: r, col: c, status, icon };
      })
    );
  };

  const addStep = (activeLines: number[], explanation: string, r = -1, c = -1, success = false, error = false, tryingRat = false, currentPath = "") => {
    steps.push({
      state: { grid: getGrid(r, c, success, error, tryingRat), paths: [...paths], currentPath },
      activeLines,
      explanation
    });
  };

  addStep([1, 2, 3], `Start finding paths for the Rat in the ${n}x${n} maze.`);

  const isSafe = (r: number, c: number) => {
    return (r >= 0 && r < n && c >= 0 && c < n && maze[r][c] === 1 && !visited[r][c]);
  };

  const dr = [1, 0, 0, -1];
  const dc = [0, -1, 1, 0];
  const dirNames = ['D', 'L', 'R', 'U'];

  const backtrack = (r: number, c: number, currentPath: string) => {
    if (r === n - 1 && c === n - 1) {
      paths.push(currentPath);
      visited[r][c] = true;
      addStep([5, 6], `Rat reached the destination! Path: ${currentPath}`, r, c, true, false, true, currentPath);
      visited[r][c] = false;
      return;
    }

    visited[r][c] = true;
    pathCells.push({r, c});
    addStep([8], `Rat is at (${r}, ${c}). Marking as visited. Current path: "${currentPath}".`, r, c, false, false, true, currentPath);

    for (let i = 0; i < 4; i++) {
      const nextR = r + dr[i];
      const nextC = c + dc[i];
      const dir = dirNames[i];

      addStep([9, 10], `Trying to move ${dir} to (${nextR}, ${nextC}).`, nextR, nextC, false, false, true, currentPath);

      if (isSafe(nextR, nextC)) {
        addStep([11, 12], `Cell (${nextR}, ${nextC}) is safe. Moving ${dir}.`, nextR, nextC, true, false, true, currentPath);
        backtrack(nextR, nextC, currentPath + dir);
      } else {
        addStep([11], `Cell (${nextR}, ${nextC}) is blocked or already visited.`, nextR, nextC, false, true, true, currentPath);
      }
    }

    visited[r][c] = false;
    pathCells.pop();
    addStep([13], `Backtracking from (${r}, ${c}). Unmarking visited.`, r, c, false, false, true, currentPath);
  };

  if (maze[0][0] === 1) {
    addStep([14, 15], `Start is safe. Beginning backtracking from (0, 0).`);
    backtrack(0, 0, "");
  } else {
    addStep([14], `Start is blocked. No paths possible.`);
  }

  steps.push({
    state: { grid: getGrid(), result: paths, paths: [...paths] },
    activeLines: [16],
    explanation: paths.length > 0 
      ? `Found ${paths.length} path(s): ${paths.join(", ")}`
      : "No paths found to reach the destination."
  });

  return steps;
}

const ratInMazeApproach: AlgorithmApproach<{ maze: number[][] }, RatInMazeState> = {
  id: "backtracking",
  title: "Backtracking",
  timeComplexity: "O(4^(n^2))", 
  spaceComplexity: "O(n^2)",
  pseudocode: ratInMazePseudocode,
  generateSteps: generateRatInMazeSteps
};

export const ratInMazeProblem: ProblemDefinition<{ maze: number[][] }> = {
  id: "rat-in-a-maze",
  title: "Rat in a Maze",
  leetcodeUrl: "https://practice.geeksforgeeks.org/problems/rat-in-a-maze-problem/1",
  gfgUrl: "https://www.geeksforgeeks.org/rat-in-a-maze-backtracking-2/",
  difficulty: "MEDIUM",
  category: "Backtracking",
  description: "Consider a rat placed at (0, 0) in a square matrix of order N * N. It has to reach the destination at (N - 1, N - 1). Find all possible paths.",
  defaultInput: {
    maze: [
      [1, 0, 0, 0],
      [1, 1, 0, 1],
      [1, 1, 0, 0],
      [0, 1, 1, 1]
    ]
  },
  approaches: [ratInMazeApproach]
};
