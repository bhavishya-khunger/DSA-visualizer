import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { ArrayElement, ArrayVisualizerState } from "@/components/visualizers/ArrayVisualizer";

export interface MaxSubarrayState extends ArrayVisualizerState {
  currentSum?: number;
  maxSum?: number;
  maxStart?: number;
  maxEnd?: number;
  i?: number;
  j?: number;
  result?: number;
}

const maxSubarrayBruteForcePseudocode = [
  "function maxSubArray(nums):",
  "  maxSum = -Infinity",
  "  for i = 0 to nums.length - 1:",
  "    currentSum = 0",
  "    for j = i to nums.length - 1:",
  "      currentSum += nums[j]",
  "      if currentSum > maxSum:",
  "        maxSum = currentSum",
  "  return maxSum"
];

function generateMaxSubarrayBruteForceSteps(input: { nums: number[] }): AlgorithmStep<MaxSubarrayState>[] {
  const steps: AlgorithmStep<MaxSubarrayState>[] = [];
  const { nums } = input;
  let array: ArrayElement[] = nums.map((n, i) => ({ value: n, id: i, status: "default" }));
  
  let maxSum = -Infinity;
  let maxStart = 0;
  let maxEnd = 0;

  const addStep = (activeLines: number[], explanation: string, pointers: any[], currentArray?: ArrayElement[], currentSum?: number, stateOverrides: Partial<MaxSubarrayState> = {}) => {
    steps.push({
      state: {
        array: currentArray ? [...currentArray] : [...array],
        pointers: [...pointers],
        currentSum,
        maxSum: maxSum === -Infinity ? undefined : maxSum,
        maxStart,
        maxEnd,
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  addStep([1], "Initialize maxSum to negative infinity.", []);

  for (let i = 0; i < nums.length; i++) {
    let currentSum = 0;
    addStep([2, 3], `Start new subarray at index ${i}. Reset currentSum to 0.`, [
      { index: i, label: "i", color: "bg-blue-100 text-blue-700" }
    ], undefined, currentSum, { i });

    for (let j = i; j < nums.length; j++) {
      currentSum += nums[j];
      
      const tempArray = array.map((item, idx) => ({
        ...item,
        status: (idx >= i && idx <= j) ? "active" : "default"
      })) as ArrayElement[];

      addStep([4, 5], `Add nums[${j}] (${nums[j]}) to currentSum. New currentSum is ${currentSum}.`, [
        { index: i, label: "i", color: "bg-blue-100 text-blue-700" },
        { index: j, label: "j", color: "bg-purple-100 text-purple-700" }
      ], tempArray, currentSum, { i, j });

      if (currentSum > maxSum) {
        maxSum = currentSum;
        maxStart = i;
        maxEnd = j;
        addStep([6, 7], `currentSum (${currentSum}) is greater than maxSum. Update maxSum to ${maxSum}.`, [
          { index: i, label: "i", color: "bg-blue-100 text-blue-700" },
          { index: j, label: "j", color: "bg-purple-100 text-purple-700" }
        ], tempArray, currentSum, { i, j });
      }
    }
  }

  // Final step: clear array highlighting and show result
  addStep([8], `All subarrays checked. The maximum subarray sum is ${maxSum}.`, [], array, undefined, { result: maxSum, i: undefined, j: undefined, currentSum: undefined });
  return steps;
}

const maxSubarrayKadanePseudocode = [
  "function maxSubArray(nums):",
  "  maxSum = nums[0]",
  "  currentSum = nums[0]",
  "  for i = 1 to nums.length - 1:",
  "    if currentSum < 0:",
  "      currentSum = 0",
  "    currentSum += nums[i]",
  "    if currentSum > maxSum:",
  "      maxSum = currentSum",
  "  return maxSum"
];

function generateMaxSubarrayKadaneSteps(input: { nums: number[] }): AlgorithmStep<MaxSubarrayState>[] {
  const steps: AlgorithmStep<MaxSubarrayState>[] = [];
  const { nums } = input;
  if (nums.length === 0) return steps;

  let array: ArrayElement[] = nums.map((n, i) => ({ value: n, id: i, status: "default" }));
  
  let currentSum = nums[0];
  let maxSum = nums[0];
  let currentStart = 0;
  let maxStart = 0;
  let maxEnd = 0;

  const addStep = (activeLines: number[], explanation: string, pointers: any[], currentArray?: ArrayElement[], stateOverrides: Partial<MaxSubarrayState> = {}) => {
    steps.push({
      state: {
        array: currentArray ? [...currentArray] : [...array],
        pointers: [...pointers],
        currentSum,
        maxSum,
        maxStart,
        maxEnd,
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  const tempInitialArray = array.map((item, idx) => ({ ...item, status: idx === 0 ? "active" : "default" })) as ArrayElement[];
  addStep([1, 2], `Initialize maxSum and currentSum to the first element (${nums[0]}).`, [
    { index: 0, label: "i", color: "bg-blue-100 text-blue-700" }
  ], tempInitialArray);

  for (let i = 1; i < nums.length; i++) {
    const val = nums[i];

    if (currentSum < 0) {
      addStep([4, 5], `currentSum (${currentSum}) is less than 0. Discard previous subarray and start fresh.`, [
        { index: i, label: "i", color: "bg-blue-100 text-blue-700" }
      ], undefined, { i });
      currentSum = 0;
      currentStart = i;
    }

    currentSum += val;
    const tempArray = array.map((item, idx) => ({
      ...item,
      status: (idx >= currentStart && idx <= i) ? "active" : "default"
    })) as ArrayElement[];

    addStep([6], `Add ${val} to currentSum. New currentSum is ${currentSum}.`, [
      { index: i, label: "i", color: "bg-blue-100 text-blue-700" }
    ], tempArray, { i });

    if (currentSum > maxSum) {
      maxSum = currentSum;
      maxStart = currentStart;
      maxEnd = i;
      addStep([7, 8], `currentSum (${currentSum}) is greater than maxSum. Update maxSum to ${maxSum}.`, [
        { index: i, label: "i", color: "bg-blue-100 text-blue-700" }
      ], tempArray, { i });
    } else {
      addStep([7], `currentSum (${currentSum}) is not greater than maxSum (${maxSum}).`, [
        { index: i, label: "i", color: "bg-blue-100 text-blue-700" }
      ], tempArray, { i });
    }
  }

  // Final step: clear array highlight and show result
  addStep([9], `Loop finished. The maximum subarray sum is ${maxSum}.`, [], array, { result: maxSum, i: undefined, currentSum: undefined });
  return steps;
}

const bruteForceApproach: AlgorithmApproach<{ nums: number[] }, MaxSubarrayState> = {
  id: "brute-force",
  title: "Brute Force",
  timeComplexity: "O(n²)",
  spaceComplexity: "O(1)",
  pseudocode: maxSubarrayBruteForcePseudocode,
  generateSteps: generateMaxSubarrayBruteForceSteps
};

const optimizedApproach: AlgorithmApproach<{ nums: number[] }, MaxSubarrayState> = {
  id: "kadanes",
  title: "Optimized (Kadane's)",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1)",
  pseudocode: maxSubarrayKadanePseudocode,
  generateSteps: generateMaxSubarrayKadaneSteps
};

export const maxSubarrayProblem: ProblemDefinition<{ nums: number[] }> = {
  id: "maximum-subarray",
  title: "Maximum Subarray",
  leetcodeUrl: "https://leetcode.com/problems/maximum-subarray/",
  gfgUrl: "https://www.geeksforgeeks.org/largest-sum-contiguous-subarray/",
  difficulty: "MEDIUM",
  category: "Arrays & Strings",
  description: "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
  defaultInput: { nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4] },
  approaches: [bruteForceApproach, optimizedApproach]
};
