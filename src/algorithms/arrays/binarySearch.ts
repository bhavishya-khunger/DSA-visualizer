import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { ArrayElement, ArrayVisualizerState } from "@/components/visualizers/ArrayVisualizer";

export interface BinarySearchState extends ArrayVisualizerState {
  target: number;
  i?: number;
  left?: number;
  right?: number;
  mid?: number;
  result?: number;
}

const linearSearchPseudocode = [
  "function search(nums, target):",
  "  for i = 0 to nums.length - 1:",
  "    if nums[i] == target:",
  "      return i",
  "  return -1"
];

function generateLinearSearchSteps(input: { nums: number[]; target: number }): AlgorithmStep<BinarySearchState>[] {
  const steps: AlgorithmStep<BinarySearchState>[] = [];
  const { nums, target } = input;
  let array: ArrayElement[] = nums.map((n, i) => ({ value: n, id: i, status: "default" }));
  
  const addStep = (activeLines: number[], explanation: string, pointers: any[], currentArray?: ArrayElement[], stateOverrides: Partial<BinarySearchState> = {}) => {
    steps.push({
      state: {
        array: currentArray ? [...currentArray] : [...array],
        pointers: [...pointers],
        target,
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  addStep([1], `Begin searching for target ${target} from the start of the array.`, []);

  for (let i = 0; i < nums.length; i++) {
    const tempArray = array.map((item, idx) => ({
      ...item,
      status: idx === i ? "active" : "default"
    })) as ArrayElement[];

    addStep([2, 3], `Check if nums[${i}] (${nums[i]}) equals target (${target}).`, [
      { index: i, label: "i", color: "bg-blue-100 text-blue-700" }
    ], tempArray, { i });

    if (nums[i] === target) {
      const successArray = tempArray.map((item, idx) => ({
        ...item,
        status: idx === i ? "success" : "default"
      })) as ArrayElement[];

      addStep([4], `Found a match! nums[${i}] == ${target}.`, [
        { index: i, label: "i", color: "bg-emerald-100 text-emerald-700" }
      ], successArray, { i });
      
      // Final clear step
      addStep([4], `Algorithm finished. Returning index ${i}.`, [], array, { result: i, i: undefined });
      return steps;
    }
  }

  addStep([5], `Reached end of array. Target ${target} not found. Returning -1.`, [], array, { result: -1, i: undefined });
  return steps;
}

const binarySearchPseudocode = [
  "function binarySearch(nums, target):",
  "  left = 0, right = nums.length - 1",
  "  while left <= right:",
  "    mid = Math.floor((left + right) / 2)",
  "    if nums[mid] == target:",
  "      return mid",
  "    if nums[mid] < target:",
  "      left = mid + 1",
  "    else:",
  "      right = mid - 1",
  "  return -1"
];

function generateBinarySearchSteps(input: { nums: number[]; target: number }): AlgorithmStep<BinarySearchState>[] {
  const steps: AlgorithmStep<BinarySearchState>[] = [];
  const { nums, target } = input;
  let array: ArrayElement[] = nums.map((n, i) => ({ value: n, id: i, status: "default" }));
  
  const addStep = (activeLines: number[], explanation: string, pointers: any[], currentArray?: ArrayElement[], stateOverrides: Partial<BinarySearchState> = {}) => {
    steps.push({
      state: {
        array: currentArray ? [...currentArray] : [...array],
        pointers: [...pointers],
        target,
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  let left = 0;
  let right = nums.length - 1;

  addStep([1], `Initialize left pointer at 0 and right pointer at ${nums.length - 1}.`, [
    { index: 0, label: "L", color: "bg-blue-100 text-blue-700" },
    { index: nums.length - 1, label: "R", color: "bg-rose-100 text-rose-700" }
  ], undefined, { left, right });

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    let tempArray = array.map((item, idx) => ({
      ...item,
      status: (idx >= left && idx <= right) ? "active" : "default"
    })) as ArrayElement[];

    addStep([2, 3], `Calculate mid index: Math.floor((${left} + ${right}) / 2) = ${mid}.`, [
      { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
      { index: mid, label: "M", color: "bg-amber-100 text-amber-700" },
      { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
    ], tempArray, { left, right, mid });

    if (nums[mid] === target) {
      const successArray = tempArray.map((item, idx) => ({
        ...item,
        status: idx === mid ? "success" : "default"
      })) as ArrayElement[];
      
      addStep([4, 5], `nums[${mid}] is ${nums[mid]}, which equals the target ${target}! Found the element.`, [
        { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
        { index: mid, label: "M", color: "bg-emerald-100 text-emerald-700" },
        { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
      ], successArray, { left, right, mid });

      // Final clear step
      addStep([5], `Algorithm finished. Returning index ${mid}.`, [], array, { result: mid, left: undefined, right: undefined, mid: undefined });
      return steps;
    }

    if (nums[mid] < target) {
      left = mid + 1;
      addStep([6, 7], `nums[${mid}] (${nums[mid]}) < target (${target}). Search right half (left = ${left}).`, [
        { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
        { index: mid, label: "M", color: "bg-amber-100 text-amber-700" },
        { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
      ], tempArray, { left, right, mid });
    } else {
      right = mid - 1;
      addStep([8, 9], `nums[${mid}] (${nums[mid]}) > target (${target}). Search left half (right = ${right}).`, [
        { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
        { index: mid, label: "M", color: "bg-amber-100 text-amber-700" },
        { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
      ], tempArray, { left, right, mid });
    }
  }

  addStep([10], `left > right (${left} > ${right}). Search space exhausted. Target ${target} not found. Returning -1.`, [], array, { result: -1, left: undefined, right: undefined, mid: undefined });
  return steps;
}

const bruteForceApproach: AlgorithmApproach<{ nums: number[]; target: number }, BinarySearchState> = {
  id: "linear-search",
  title: "Linear Search (Brute Force)",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1)",
  pseudocode: linearSearchPseudocode,
  generateSteps: generateLinearSearchSteps
};

const optimizedApproach: AlgorithmApproach<{ nums: number[]; target: number }, BinarySearchState> = {
  id: "binary-search",
  title: "Binary Search (Optimized)",
  timeComplexity: "O(log n)",
  spaceComplexity: "O(1)",
  pseudocode: binarySearchPseudocode,
  generateSteps: generateBinarySearchSteps
};

export const binarySearchProblem: ProblemDefinition<{ nums: number[]; target: number }> = {
  id: "binary-search",
  title: "Binary Search",
  leetcodeUrl: "https://leetcode.com/problems/binary-search/",
  gfgUrl: "https://www.geeksforgeeks.org/binary-search/",
  difficulty: "EASY",
  category: "Arrays & Strings",
  description: "Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.",
  defaultInput: { nums: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19], target: 13 },
  approaches: [bruteForceApproach, optimizedApproach]
};
