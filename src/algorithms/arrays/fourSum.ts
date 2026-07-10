import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { ArrayElement, ArrayVisualizerState } from "@/components/visualizers/ArrayVisualizer";

export interface FourSumState extends ArrayVisualizerState {
  target: number;
  result?: number[][];
  i?: number;
  j?: number;
  k?: number;
  l?: number;
  left?: number;
  right?: number;
}

const fourSumBruteForcePseudocode = [
  "function fourSum(nums, target):",
  "  sort(nums)",
  "  results = []",
  "  for i = 0 to nums.length - 4:",
  "    if i > 0 and nums[i] == nums[i-1]: continue",
  "    for j = i + 1 to nums.length - 3:",
  "      if j > i + 1 and nums[j] == nums[j-1]: continue",
  "      for k = j + 1 to nums.length - 2:",
  "        if k > j + 1 and nums[k] == nums[k-1]: continue",
  "        for l = k + 1 to nums.length - 1:",
  "          if l > k + 1 and nums[l] == nums[l-1]: continue",
  "          if nums[i] + nums[j] + nums[k] + nums[l] == target:",
  "            results.push([nums[i], nums[j], nums[k], nums[l]])",
  "  return results"
];

function generateFourSumBruteForceSteps(input: { nums: number[]; target: number }): AlgorithmStep<FourSumState>[] {
  const steps: AlgorithmStep<FourSumState>[] = [];
  const { nums: unsortedNums, target } = input;
  
  const nums = [...unsortedNums].sort((a, b) => a - b);
  let array: ArrayElement[] = nums.map((n, i) => ({ value: n, id: i, status: "default" }));
  const results: number[][] = [];
  
  const addStep = (activeLines: number[], explanation: string, pointers: any[], currentArray?: ArrayElement[], stateOverrides: Partial<FourSumState> = {}) => {
    steps.push({
      state: {
        array: currentArray ? [...currentArray] : [...array],
        pointers: [...pointers],
        target,
        result: [...results],
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  addStep([1], "Sort the array in ascending order.", []);

  for (let i = 0; i < nums.length - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    for (let j = i + 1; j < nums.length - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue;

      for (let k = j + 1; k < nums.length - 1; k++) {
        if (k > j + 1 && nums[k] === nums[k - 1]) continue;

        for (let l = k + 1; l < nums.length; l++) {
          if (l > k + 1 && nums[l] === nums[l - 1]) continue;

          const sum = nums[i] + nums[j] + nums[k] + nums[l];
          const tempArray = array.map((item, idx) => ({
            ...item,
            status: (idx === i || idx === j || idx === k || idx === l) ? "active" : "default"
          })) as ArrayElement[];

          addStep([11, 12], `Check l=${l}. Sum = ${nums[i]} + ${nums[j]} + ${nums[k]} + ${nums[l]} = ${sum}.`, [
            { index: i, label: "i", color: "bg-indigo-100 text-indigo-700" },
            { index: j, label: "j", color: "bg-purple-100 text-purple-700" },
            { index: k, label: "k", color: "bg-rose-100 text-rose-700" },
            { index: l, label: "l", color: "bg-amber-100 text-amber-700" }
          ], tempArray, { i, j, k, l });

          if (sum === target) {
            results.push([nums[i], nums[j], nums[k], nums[l]]);
            const successArray = tempArray.map((item, idx) => ({
              ...item,
              status: (idx === i || idx === j || idx === k || idx === l) ? "success" : "default"
            })) as ArrayElement[];
            
            addStep([13], `Found a quadruplet that sums to ${target}!`, [
              { index: i, label: "i", color: "bg-emerald-100 text-emerald-700" },
              { index: j, label: "j", color: "bg-emerald-100 text-emerald-700" },
              { index: k, label: "k", color: "bg-emerald-100 text-emerald-700" },
              { index: l, label: "l", color: "bg-emerald-100 text-emerald-700" }
            ], successArray, { i, j, k, l });
          }
        }
      }
    }
  }

  addStep([14], "Finished searching all quadruplets.", [], array, { result: results });
  return steps;
}


const fourSumOptimizedPseudocode = [
  "function fourSum(nums, target):",
  "  sort(nums)",
  "  results = []",
  "  for i = 0 to nums.length - 4:",
  "    if i > 0 and nums[i] == nums[i-1]: continue",
  "    for j = i + 1 to nums.length - 3:",
  "      if j > i + 1 and nums[j] == nums[j-1]: continue",
  "      left = j + 1, right = nums.length - 1",
  "      while left < right:",
  "        sum = nums[i] + nums[j] + nums[left] + nums[right]",
  "        if sum == target:",
  "          results.push([nums[i], nums[j], nums[left], nums[right]])",
  "          left++, right--",
  "          while left < right and nums[left] == nums[left-1]: left++",
  "        elif sum < target:",
  "          left++",
  "        else:",
  "          right--"
];

function generateFourSumOptimizedSteps(input: { nums: number[]; target: number }): AlgorithmStep<FourSumState>[] {
  const steps: AlgorithmStep<FourSumState>[] = [];
  const { nums: unsortedNums, target } = input;
  
  const nums = [...unsortedNums].sort((a, b) => a - b);
  let array: ArrayElement[] = nums.map((n, i) => ({ value: n, id: i, status: "default" }));
  const results: number[][] = [];
  
  const addStep = (activeLines: number[], explanation: string, pointers: any[], currentArray?: ArrayElement[], stateOverrides: Partial<FourSumState> = {}) => {
    steps.push({
      state: {
        array: currentArray ? [...currentArray] : [...array],
        pointers: [...pointers],
        target,
        result: [...results],
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  addStep([1], "Sort the array in ascending order.", []);

  for (let i = 0; i < nums.length - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    for (let j = i + 1; j < nums.length - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue;

      let left = j + 1;
      let right = nums.length - 1;

      addStep([7], `Initialize i=${i}, j=${j}, left=${left}, right=${right}.`, [
        { index: i, label: "i", color: "bg-indigo-100 text-indigo-700" },
        { index: j, label: "j", color: "bg-purple-100 text-purple-700" },
        { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
        { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
      ], undefined, { i, j, left, right });

      while (left < right) {
        const sum = nums[i] + nums[j] + nums[left] + nums[right];
        
        const tempArray = array.map((item, idx) => ({
          ...item,
          status: (idx === i || idx === j || idx === left || idx === right) ? "active" : "default"
        })) as ArrayElement[];

        addStep([9], `Sum = ${nums[i]} + ${nums[j]} + ${nums[left]} + ${nums[right]} = ${sum}.`, [
          { index: i, label: "i", color: "bg-indigo-100 text-indigo-700" },
          { index: j, label: "j", color: "bg-purple-100 text-purple-700" },
          { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
          { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
        ], tempArray, { i, j, left, right });

        if (sum === target) {
          results.push([nums[i], nums[j], nums[left], nums[right]]);
          const successArray = tempArray.map((item, idx) => ({
            ...item,
            status: (idx === i || idx === j || idx === left || idx === right) ? "success" : "default"
          })) as ArrayElement[];
          
          addStep([10, 11], `Found a quadruplet that sums to ${target}!`, [
            { index: i, label: "i", color: "bg-emerald-100 text-emerald-700" },
            { index: j, label: "j", color: "bg-emerald-100 text-emerald-700" },
            { index: left, label: "L", color: "bg-emerald-100 text-emerald-700" },
            { index: right, label: "R", color: "bg-emerald-100 text-emerald-700" }
          ], successArray, { i, j, left, right });

          left++;
          right--;
          
          while (left < right && nums[left] === nums[left - 1]) left++;
        } else if (sum < target) {
          left++;
        } else {
          right--;
        }
      }
    }
  }

  addStep([], "Finished searching all quadruplets.", [], array, { result: results });
  return steps;
}

const bruteForceApproach: AlgorithmApproach<{ nums: number[]; target: number }, FourSumState> = {
  id: "brute-force",
  title: "Brute Force",
  timeComplexity: "O(n⁴)",
  spaceComplexity: "O(1)",
  pseudocode: fourSumBruteForcePseudocode,
  generateSteps: generateFourSumBruteForceSteps
};

const optimizedApproach: AlgorithmApproach<{ nums: number[]; target: number }, FourSumState> = {
  id: "two-pointers",
  title: "Optimized (Two Pointers)",
  timeComplexity: "O(n³)",
  spaceComplexity: "O(1)",
  pseudocode: fourSumOptimizedPseudocode,
  generateSteps: generateFourSumOptimizedSteps
};

export const fourSumProblem: ProblemDefinition<{ nums: number[]; target: number }> = {
  id: "four-sum",
  title: "4Sum",
  leetcodeUrl: "https://leetcode.com/problems/4sum/",
  gfgUrl: "https://www.geeksforgeeks.org/find-four-elements-that-sum-to-a-given-value-set-2/",
  difficulty: "MEDIUM",
  category: "Two Pointers",
  description: "Given an array nums of n integers, return an array of all the unique quadruplets [nums[a], nums[b], nums[c], nums[d]] such that: 0 <= a, b, c, d < n, a, b, c, and d are distinct, nums[a] + nums[b] + nums[c] + nums[d] == target.",
  defaultInput: { nums: [1, 0, -1, 0, -2, 2], target: 0 },
  approaches: [bruteForceApproach, optimizedApproach]
};
