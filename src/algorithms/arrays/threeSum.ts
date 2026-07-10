import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { ArrayElement, ArrayVisualizerState } from "@/components/visualizers/ArrayVisualizer";

export interface ThreeSumState extends ArrayVisualizerState {
  target: number;
  result?: number[][];
  i?: number;
  j?: number;
  k?: number;
  left?: number;
  right?: number;
}

const threeSumBruteForcePseudocode = [
  "function threeSum(nums):",
  "  sort(nums)",
  "  results = []",
  "  for i = 0 to nums.length - 3:",
  "    if i > 0 and nums[i] == nums[i-1]: continue",
  "    for j = i + 1 to nums.length - 2:",
  "      if j > i + 1 and nums[j] == nums[j-1]: continue",
  "      for k = j + 1 to nums.length - 1:",
  "        if k > j + 1 and nums[k] == nums[k-1]: continue",
  "        if nums[i] + nums[j] + nums[k] == 0:",
  "          results.push([nums[i], nums[j], nums[k]])",
  "  return results"
];

function generateThreeSumBruteForceSteps(input: { nums: number[] }): AlgorithmStep<ThreeSumState>[] {
  const steps: AlgorithmStep<ThreeSumState>[] = [];
  const { nums: unsortedNums } = input;
  
  const nums = [...unsortedNums].sort((a, b) => a - b);
  let array: ArrayElement[] = nums.map((n, i) => ({ value: n, id: i, status: "default" }));
  const results: number[][] = [];
  
  const addStep = (activeLines: number[], explanation: string, pointers: any[], currentArray?: ArrayElement[], stateOverrides: Partial<ThreeSumState> = {}) => {
    steps.push({
      state: {
        array: currentArray ? [...currentArray] : [...array],
        pointers: [...pointers],
        target: 0,
        result: [...results],
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  addStep([1], "Sort the array in ascending order.", []);

  for (let i = 0; i < nums.length - 2; i++) {
    addStep([3], `Select i=${i} (value: ${nums[i]}).`, [
      { index: i, label: "i", color: "bg-indigo-100 text-indigo-700" }
    ], undefined, { i });

    if (i > 0 && nums[i] === nums[i - 1]) continue;

    for (let j = i + 1; j < nums.length - 1; j++) {
      addStep([5], `Select j=${j} (value: ${nums[j]}).`, [
        { index: i, label: "i", color: "bg-indigo-100 text-indigo-700" },
        { index: j, label: "j", color: "bg-purple-100 text-purple-700" }
      ], undefined, { i, j });

      if (j > i + 1 && nums[j] === nums[j - 1]) continue;

      for (let k = j + 1; k < nums.length; k++) {
        const sum = nums[i] + nums[j] + nums[k];
        const tempArray = array.map((item, idx) => ({
          ...item,
          status: (idx === i || idx === j || idx === k) ? "active" : "default"
        })) as ArrayElement[];

        addStep([7, 8, 9], `Check k=${k}. Sum = ${nums[i]} + ${nums[j]} + ${nums[k]} = ${sum}.`, [
          { index: i, label: "i", color: "bg-indigo-100 text-indigo-700" },
          { index: j, label: "j", color: "bg-purple-100 text-purple-700" },
          { index: k, label: "k", color: "bg-rose-100 text-rose-700" }
        ], tempArray, { i, j, k });

        if (k > j + 1 && nums[k] === nums[k - 1]) continue;

        if (sum === 0) {
          results.push([nums[i], nums[j], nums[k]]);
          const successArray = tempArray.map((item, idx) => ({
            ...item,
            status: (idx === i || idx === j || idx === k) ? "success" : "default"
          })) as ArrayElement[];
          
          addStep([10], `Found a triplet that sums to 0!`, [
            { index: i, label: "i", color: "bg-emerald-100 text-emerald-700" },
            { index: j, label: "j", color: "bg-emerald-100 text-emerald-700" },
            { index: k, label: "k", color: "bg-emerald-100 text-emerald-700" }
          ], successArray, { i, j, k });
        }
      }
    }
  }

  addStep([11], "Finished searching all triplets.", [], array, { result: results });
  return steps;
}


const threeSumOptimizedPseudocode = [
  "function threeSum(nums):",
  "  sort(nums)",
  "  results = []",
  "  for i = 0 to nums.length - 3:",
  "    if i > 0 and nums[i] == nums[i-1]: continue",
  "    left = i + 1, right = nums.length - 1",
  "    while left < right:",
  "      sum = nums[i] + nums[left] + nums[right]",
  "      if sum == 0:",
  "        results.push([nums[i], nums[left], nums[right]])",
  "        left++, right--",
  "        while left < right and nums[left] == nums[left-1]: left++",
  "      elif sum < 0:",
  "        left++",
  "      else:",
  "        right--"
];

function generateThreeSumOptimizedSteps(input: { nums: number[] }): AlgorithmStep<ThreeSumState>[] {
  const steps: AlgorithmStep<ThreeSumState>[] = [];
  const { nums: unsortedNums } = input;
  
  const nums = [...unsortedNums].sort((a, b) => a - b);
  let array: ArrayElement[] = nums.map((n, i) => ({ value: n, id: i, status: "default" }));
  const results: number[][] = [];
  
  const addStep = (activeLines: number[], explanation: string, pointers: any[], currentArray?: ArrayElement[], stateOverrides: Partial<ThreeSumState> = {}) => {
    steps.push({
      state: {
        array: currentArray ? [...currentArray] : [...array],
        pointers: [...pointers],
        target: 0,
        result: [...results],
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  addStep([1], "Sort the array in ascending order.", []);

  for (let i = 0; i < nums.length - 2; i++) {
    addStep([3], `Select i=${i} (value: ${nums[i]}).`, [
      { index: i, label: "i", color: "bg-indigo-100 text-indigo-700" }
    ], undefined, { i });

    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1;
    let right = nums.length - 1;

    addStep([5], `Initialize left pointer at ${left} and right pointer at ${right}.`, [
      { index: i, label: "i", color: "bg-indigo-100 text-indigo-700" },
      { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
      { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
    ], undefined, { i, left, right });

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      
      const tempArray = array.map((item, idx) => ({
        ...item,
        status: (idx === i || idx === left || idx === right) ? "active" : "default"
      })) as ArrayElement[];

      addStep([7], `Sum = ${nums[i]} + ${nums[left]} + ${nums[right]} = ${sum}.`, [
        { index: i, label: "i", color: "bg-indigo-100 text-indigo-700" },
        { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
        { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
      ], tempArray, { i, left, right });

      if (sum === 0) {
        results.push([nums[i], nums[left], nums[right]]);
        const successArray = tempArray.map((item, idx) => ({
          ...item,
          status: (idx === i || idx === left || idx === right) ? "success" : "default"
        })) as ArrayElement[];
        
        addStep([8, 9], `Found a triplet that sums to 0!`, [
          { index: i, label: "i", color: "bg-emerald-100 text-emerald-700" },
          { index: left, label: "L", color: "bg-emerald-100 text-emerald-700" },
          { index: right, label: "R", color: "bg-emerald-100 text-emerald-700" }
        ], successArray, { i, left, right });

        left++;
        right--;
        
        while (left < right && nums[left] === nums[left - 1]) left++;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  addStep([], "Finished searching all triplets.", [], array, { result: results });
  return steps;
}

const bruteForceApproach: AlgorithmApproach<{ nums: number[] }, ThreeSumState> = {
  id: "brute-force",
  title: "Brute Force",
  timeComplexity: "O(n³)",
  spaceComplexity: "O(1)",
  pseudocode: threeSumBruteForcePseudocode,
  generateSteps: generateThreeSumBruteForceSteps
};

const optimizedApproach: AlgorithmApproach<{ nums: number[] }, ThreeSumState> = {
  id: "two-pointers",
  title: "Optimized (Two Pointers)",
  timeComplexity: "O(n²)",
  spaceComplexity: "O(1)",
  pseudocode: threeSumOptimizedPseudocode,
  generateSteps: generateThreeSumOptimizedSteps
};

export const threeSumProblem: ProblemDefinition<{ nums: number[] }> = {
  id: "three-sum",
  title: "3Sum",
  leetcodeUrl: "https://leetcode.com/problems/3sum/",
  gfgUrl: "https://www.geeksforgeeks.org/find-a-triplet-that-sum-to-a-given-value/",
  difficulty: "MEDIUM",
  category: "Two Pointers",
  description: "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.",
  defaultInput: { nums: [-1, 0, 1, 2, -1, -4] },
  approaches: [bruteForceApproach, optimizedApproach]
};
