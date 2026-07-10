export interface AlgorithmStep<T = any> {
  state: T;
  activeLines: number[];
  explanation: string;
}

export interface AlgorithmApproach<TInput = any, TState = any> {
  id: string;
  title: string;
  timeComplexity: string;
  spaceComplexity: string;
  pseudocode: string[];
  generateSteps: (input: TInput) => AlgorithmStep<TState>[];
}

export type ProblemCategory = "Arrays & Strings" | "Stack" | "Trees" | "Graphs" | "Dynamic Programming" | "Two Pointers" | "Binary Search" | "Linked List" | "Backtracking" | "Tries";

export interface ProblemDefinition<TInput = any> {
  id: string;
  title: string;
  leetcodeUrl?: string;
  gfgUrl?: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  category: ProblemCategory;
  description: string;
  defaultInput: TInput;
  approaches: AlgorithmApproach<TInput, any>[];
}

export type PlaybackSpeed = 0.25 | 0.5 | 1 | 2 | 4;

// Base state that every visualizer can extend. It allows us to easily extract primitive variables.
export interface BaseState {
  result?: any; // To store the final answer without leaving array cells green
  [key: string]: any;
}
