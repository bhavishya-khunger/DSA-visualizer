import { twoSumProblem } from "./arrays/twoSum";
import { binarySearchProblem } from "./arrays/binarySearch";
import { validParenthesesProblem } from "./stack/validParentheses";
import { maxSubarrayProblem } from "./arrays/maxSubarray";
import { threeSumProblem } from "./arrays/threeSum";
import { fourSumProblem } from "./arrays/fourSum";
import { containerWithMostWaterProblem } from "./arrays/containerWithMostWater";
import { maxDepthProblem } from "./trees/maxDepth";
import { bfsProblem } from "./graphs/bfs";
import { climbingStairsProblem } from "./dp/climbingStairs";
import { sudokuProblem } from "./backtracking/sudoku";
import { nQueensProblem } from "./backtracking/nQueens";
import { ratInMazeProblem } from "./backtracking/ratInMaze";
import { aggressiveCowsProblem } from "./arrays/aggressiveCows";
import { cycleDetectionProblem } from "./linkedList/cycleDetection";
import { networkDelayTimeProblem } from "./graphs/networkDelayTime";
import { mColoringProblem } from "./graphs/mColoring";
import { searchSuggestionProblem } from "./tries/searchSuggestion";
import { buildTreeProblem } from "./trees/buildTreePrePost";

export const problems = {
  "two-sum": twoSumProblem,
  "three-sum": threeSumProblem,
  "four-sum": fourSumProblem,
  "container-with-most-water": containerWithMostWaterProblem,
  "binary-search": binarySearchProblem,
  "valid-parentheses": validParenthesesProblem,
  "maximum-subarray": maxSubarrayProblem,
  "maximum-depth-of-binary-tree": maxDepthProblem,
  "breadth-first-search": bfsProblem,
  "climbing-stairs": climbingStairsProblem,
  "sudoku-solver": sudokuProblem,
  "n-queens": nQueensProblem,
  "rat-in-a-maze": ratInMazeProblem,
  "aggressive-cows": aggressiveCowsProblem,
  "linked-list-cycle": cycleDetectionProblem,
  "network-delay-time": networkDelayTimeProblem,
  "m-coloring-problem": mColoringProblem,
  "search-suggestion-system": searchSuggestionProblem,
  "construct-binary-tree-from-preorder-and-postorder-traversal": buildTreeProblem,
} as const;

export type ProblemSlug = keyof typeof problems;
