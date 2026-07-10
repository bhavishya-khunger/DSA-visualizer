import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { GridCell, GridVisualizerState } from "@/components/visualizers/GridVisualizer";

export interface SudokuState extends GridVisualizerState {
  result?: boolean;
}

const sudokuPseudocode = [
  "function solveSudoku(board, N):",
  "  for r from 0 to N-1:",
  "    for c from 0 to N-1:",
  "      if board[r][c] == empty:",
  "        for num from 1 to N:",
  "          if isValid(board, r, c, num):",
  "            board[r][c] = num",
  "            if solveSudoku(board): return true",
  "            board[r][c] = empty",
  "        return false",
  "  return true"
];

function generateSudokuSteps(boardInput: (number | null)[][]): AlgorithmStep<SudokuState>[] {
  const steps: AlgorithmStep<SudokuState>[] = [];
  const board = boardInput.map(row => [...row]);
  const rows = board.length;
  const cols = board[0].length;
  const boxSize = Math.sqrt(rows);

  const getGrid = (activeR = -1, activeC = -1, numTrying: number | null = null, success = false, error = false): GridCell[][] => {
    return board.map((row, r) => 
      row.map((val, c) => {
        let status: GridCell["status"] = boardInput[r][c] !== null ? "fixed" : "default";
        let displayVal: string | number | null = val;
        
        if (r === activeR && c === activeC) {
          status = error ? "error" : success ? "success" : "active";
          displayVal = numTrying !== null ? numTrying : val;
        }
        
        return { row: r, col: c, value: displayVal, status };
      })
    );
  };

  const addStep = (activeLines: number[], explanation: string, r = -1, c = -1, num: number | null = null, success = false, error = false) => {
    steps.push({
      state: { grid: getGrid(r, c, num, success, error) },
      activeLines,
      explanation
    });
  };

  addStep([1], "Start solving the Sudoku board using Backtracking.");

  const isValid = (r: number, c: number, num: number) => {
    // Check row
    for (let i = 0; i < cols; i++) {
      if (board[r][i] === num) return false;
    }
    // Check col
    for (let i = 0; i < rows; i++) {
      if (board[i][c] === num) return false;
    }
    // Check box
    const boxR = Math.floor(r / boxSize) * boxSize;
    const boxC = Math.floor(c / boxSize) * boxSize;
    for (let i = 0; i < boxSize; i++) {
      for (let j = 0; j < boxSize; j++) {
        if (board[boxR + i][boxC + j] === num) return false;
      }
    }
    return true;
  };

  const solve = (): boolean => {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (board[r][c] === null) {
          addStep([4], `Found empty cell at (${r}, ${c}).`, r, c);
          
          for (let num = 1; num <= rows; num++) {
            addStep([5], `Trying number ${num} at (${r}, ${c}).`, r, c, num);
            
            if (isValid(r, c, num)) {
              addStep([6], `${num} is valid. Placing it.`, r, c, num, true);
              board[r][c] = num;
              addStep([7], `Recursively solving for the rest of the board.`, r, c, num);
              
              if (solve()) {
                return true;
              }
              
              addStep([8], `Dead end reached. Backtracking... Removing ${num} from (${r}, ${c}).`, r, c, num, false, true);
              board[r][c] = null;
            } else {
              addStep([5, 6], `${num} is invalid at (${r}, ${c}) due to conflicts.`, r, c, num, false, true);
            }
          }
          addStep([9], `No valid numbers found for (${r}, ${c}). Backtrack.`, r, c);
          return false;
        }
      }
    }
    return true;
  };

  if (solve()) {
    steps.push({
      state: { grid: getGrid(), result: true },
      activeLines: [10],
      explanation: "Board solved successfully!"
    });
  } else {
    steps.push({
      state: { grid: getGrid(), result: false },
      activeLines: [10],
      explanation: "No solution exists for this board."
    });
  }

  return steps;
}

const backtrackingApproach: AlgorithmApproach<{ board: (number | null)[][] }, SudokuState> = {
  id: "backtracking",
  title: "Backtracking",
  timeComplexity: "O(4^16)", 
  spaceComplexity: "O(16)",
  pseudocode: sudokuPseudocode,
  generateSteps: (input) => generateSudokuSteps(input.board)
};

export const sudokuProblem: ProblemDefinition<{ board: (number | null)[][] }> = {
  id: "sudoku-solver",
  title: "Sudoku Solver",
  leetcodeUrl: "https://leetcode.com/problems/sudoku-solver/",
  gfgUrl: "https://www.geeksforgeeks.org/sudoku-backtracking-7/",
  difficulty: "HARD",
  category: "Backtracking",
  description: "Write a program to solve a Sudoku puzzle by filling the empty cells. (Visualized using a 4x4 grid for clarity).",
  defaultInput: {
    board: [
      [1, null, null, 4],
      [null, 4, 1, null],
      [2, null, null, 3],
      [null, 3, null, 1]
    ]
  },
  approaches: [backtrackingApproach]
};
