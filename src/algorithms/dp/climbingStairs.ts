import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { ArrayElement, ArrayVisualizerState } from "@/components/visualizers/ArrayVisualizer";

export interface ClimbingStairsState extends ArrayVisualizerState {
  n?: number;
}

const dpPseudocode = [
  "function climbStairs(n):",
  "  if n <= 2: return n",
  "  dp = array of size n + 1",
  "  dp[1] = 1",
  "  dp[2] = 2",
  "  for i = 3 to n:",
  "    dp[i] = dp[i-1] + dp[i-2]",
  "  return dp[n]"
];

function generateDpSteps(input: { n: number }): AlgorithmStep<ClimbingStairsState>[] {
  const steps: AlgorithmStep<ClimbingStairsState>[] = [];
  const { n } = input;
  
  if (n <= 0) return steps;

  // We visualize an array of size n + 1. Initially empty.
  let array: ArrayElement[] = Array.from({ length: n + 1 }).map((_, i) => ({
    id: i,
    value: i === 0 ? "N/A" : "", 
    status: "default"
  }));

  const addStep = (activeLines: number[], explanation: string, pointers: any[], currentArray?: ArrayElement[], stateOverrides: Partial<ClimbingStairsState> = {}) => {
    steps.push({
      state: {
        array: currentArray ? [...currentArray] : [...array],
        pointers: [...pointers],
        n,
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  addStep([1, 2, 3], `Initialize DP array of size ${n + 1}.`, []);

  if (n >= 1) {
    array[1] = { ...array[1], value: 1, status: "success" };
    addStep([4], "Base case: dp[1] = 1 (1 way to climb 1 stair).", [], array);
  }

  if (n >= 2) {
    array[2] = { ...array[2], value: 2, status: "success" };
    addStep([5], "Base case: dp[2] = 2 (2 ways to climb 2 stairs).", [], array);
  }

  for (let i = 3; i <= n; i++) {
    const tempArray = array.map((item, idx) => {
      if (idx === i - 1 || idx === i - 2) return { ...item, status: "active" };
      return item;
    }) as ArrayElement[];

    addStep([6], `Calculate ways for stair ${i} by adding ways from stair ${i-1} and ${i-2}.`, [
      { index: i, label: "i", color: "bg-indigo-100 text-indigo-700" }
    ], tempArray);

    const ways1 = Number(array[i-1].value);
    const ways2 = Number(array[i-2].value);
    const total = ways1 + ways2;

    array[i] = { ...array[i], value: total, status: "success" };
    addStep([7], `dp[${i}] = dp[${i-1}] + dp[${i-2}] = ${ways1} + ${ways2} = ${total}.`, [
      { index: i, label: "i", color: "bg-indigo-100 text-indigo-700" }
    ], array);
  }

  addStep([8], `Algorithm complete. Total ways to climb ${n} stairs is ${array[n].value}.`, [], array, { result: array[n].value });
  return steps;
}


const dpApproach: AlgorithmApproach<{ n: number }, ClimbingStairsState> = {
  id: "dp",
  title: "Dynamic Programming",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  pseudocode: dpPseudocode,
  generateSteps: generateDpSteps
};

export const climbingStairsProblem: ProblemDefinition<{ n: number }> = {
  id: "climbing-stairs",
  title: "Climbing Stairs",
  leetcodeUrl: "https://leetcode.com/problems/climbing-stairs/",
  difficulty: "EASY",
  category: "Dynamic Programming",
  description: "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
  defaultInput: { n: 5 },
  approaches: [dpApproach]
};
