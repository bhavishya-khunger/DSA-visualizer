import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { GridCell, GridVisualizerState } from "@/components/visualizers/GridVisualizer";

export interface NQueensState extends GridVisualizerState {
  result?: number;
  solutionsFound?: number;
}

const nQueensPseudocode = [
  "function solveNQueens(n):",
  "  board = empty nxn grid",
  "  solutions = 0",
  "  function backtrack(row):",
  "    if row == n:",
  "      solutions++",
  "      return",
  "    for col from 0 to n-1:",
  "      if isSafe(board, row, col):",
  "        board[row][col] = 'Q'",
  "        backtrack(row + 1)",
  "        board[row][col] = empty",
  "  backtrack(0)",
  "  return solutions"
];

function generateNQueensSteps(input: { n: number }): AlgorithmStep<NQueensState>[] {
  const steps: AlgorithmStep<NQueensState>[] = [];
  const n = input.n;
  const board: (string | null)[][] = Array(n).fill(null).map(() => Array(n).fill(null));
  let solutions = 0;

  const getGrid = (activeR = -1, activeC = -1, success = false, error = false, tryingQueen = false): GridCell[][] => {
    return board.map((row, r) => 
      row.map((val, c) => {
        let status: GridCell["status"] = val === 'Q' ? "fixed" : "default";
        let icon: GridCell["icon"] = val === 'Q' ? "queen" : null;
        
        if (r === activeR && c === activeC) {
          status = error ? "error" : success ? "success" : "active";
          if (tryingQueen) icon = "queen";
        }
        
        return { row: r, col: c, status, icon };
      })
    );
  };

  const addStep = (activeLines: number[], explanation: string, r = -1, c = -1, success = false, error = false, tryingQueen = false) => {
    steps.push({
      state: { grid: getGrid(r, c, success, error, tryingQueen), solutionsFound: solutions },
      activeLines,
      explanation
    });
  };

  addStep([1, 2, 3], `Initialize ${n}x${n} board to place ${n} queens.`);

  const isSafe = (row: number, col: number) => {
    // Check column
    for (let i = 0; i < row; i++) {
      if (board[i][col] === 'Q') return false;
    }
    // Check upper left diagonal
    for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
      if (board[i][j] === 'Q') return false;
    }
    // Check upper right diagonal
    for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
      if (board[i][j] === 'Q') return false;
    }
    return true;
  };

  const backtrack = (row: number) => {
    if (row === n) {
      solutions++;
      addStep([5, 6], `All ${n} queens placed successfully! Found solution #${solutions}.`);
      return;
    }

    addStep([4], `Trying to place a queen in row ${row}.`);

    for (let col = 0; col < n; col++) {
      addStep([8], `Checking if cell (${row}, ${col}) is safe.`, row, col, false, false, true);
      
      if (isSafe(row, col)) {
        addStep([9, 10], `Cell (${row}, ${col}) is safe. Placing Queen.`, row, col, true, false, true);
        board[row][col] = 'Q';
        
        addStep([11], `Moving to row ${row + 1}.`, row, col);
        backtrack(row + 1);
        
        addStep([12], `Backtracking from row ${row + 1}. Removing Queen at (${row}, ${col}).`, row, col, false, true, true);
        board[row][col] = null;
      } else {
        addStep([8], `Cell (${row}, ${col}) is under attack!`, row, col, false, true, true);
      }
    }
  };

  backtrack(0);

  steps.push({
    state: { grid: getGrid(), result: solutions, solutionsFound: solutions },
    activeLines: [14],
    explanation: `Finished exploring all possibilities. Found ${solutions} total solutions.`
  });

  return steps;
}

const nQueensApproach: AlgorithmApproach<{ n: number }, NQueensState> = {
  id: "backtracking",
  title: "Backtracking",
  timeComplexity: "O(N!)", 
  spaceComplexity: "O(N^2)",
  pseudocode: nQueensPseudocode,
  generateSteps: generateNQueensSteps
};

export const nQueensProblem: ProblemDefinition<{ n: number }> = {
  id: "n-queens",
  title: "N-Queens",
  leetcodeUrl: "https://leetcode.com/problems/n-queens/",
  gfgUrl: "https://www.geeksforgeeks.org/n-queen-problem-backtracking-3/",
  difficulty: "HARD",
  category: "Backtracking",
  description: "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other. (Visualized with N=4 for clarity).",
  defaultInput: {
    n: 4
  },
  approaches: [nQueensApproach]
};
