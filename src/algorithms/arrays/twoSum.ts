import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { ArrayElement, ArrayPointer, ArrayVisualizerState } from "@/components/visualizers/ArrayVisualizer";

export interface TwoSumState extends ArrayVisualizerState {
  target: number;
  hashMap?: Record<number, number>; // value -> index (only for optimized)
  result?: number[];
  i?: number;
  j?: number;
  complement?: number;
}

const twoSumBruteForcePseudocode = [
  "function twoSum(nums, target):",
  "  for i = 0 to nums.length - 1:",
  "    for j = i + 1 to nums.length - 1:",
  "      if nums[i] + nums[j] == target:",
  "        return [i, j]",
  "  return []"
];

function generateTwoSumBruteForceSteps(input: { nums: number[]; target: number }): AlgorithmStep<TwoSumState>[] {
  const steps: AlgorithmStep<TwoSumState>[] = [];
  const { nums, target } = input;
  let array: ArrayElement[] = nums.map((n, i) => ({ value: n, id: i, status: "default" }));
  
  const addStep = (activeLines: number[], explanation: string, currentArray: ArrayElement[], stateOverrides: Partial<TwoSumState> = {}) => {
    steps.push({
      state: { array: [...currentArray], pointers: stateOverrides.pointers || [], target, ...stateOverrides },
      activeLines,
      explanation,
    });
  };

  addStep([1], "Start iterating through the array.", array);

  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      let tempArray = array.map((item, idx) => ({
        ...item,
        status: (idx === i || idx === j) ? "active" : "default"
      })) as ArrayElement[];

      addStep(
        [2, 3], 
        `Check if nums[${i}] (${nums[i]}) + nums[${j}] (${nums[j]}) equals target (${target}).`, 
        tempArray,
        { i, j, pointers: [
          { index: i, label: "i", color: "bg-blue-100 text-blue-700" },
          { index: j, label: "j", color: "bg-purple-100 text-purple-700" }
        ] }
      );

      if (nums[i] + nums[j] === target) {
        // We found the answer! Show success briefly.
        let successArray = tempArray.map(item => ({
          ...item,
          status: item.status === "active" ? "success" : "default"
        })) as ArrayElement[];
        
        addStep(
          [4], 
          `Found a match! ${nums[i]} + ${nums[j]} = ${target}.`, 
          successArray,
          { i, j, pointers: [
            { index: i, label: "i", color: "bg-emerald-100 text-emerald-700" },
            { index: j, label: "j", color: "bg-emerald-100 text-emerald-700" }
          ] }
        );

        // Final step: clear array highlighting and show result
        addStep(
          [4], 
          `Algorithm finished. Returning [${i}, ${j}].`, 
          array, // default array
          { result: [i, j], pointers: [] } // clear pointers, set result
        );
        return steps;
      }
    }
  }
  
  addStep([5], "No two sum solution found.", array, { result: [] });
  return steps;
}

const twoSumOptimizedPseudocode = [
  "function twoSum(nums, target):",
  "  map = new Map()",
  "  for i = 0 to nums.length - 1:",
  "    complement = target - nums[i]",
  "    if map.has(complement):",
  "      return [map.get(complement), i]",
  "    map.set(nums[i], i)",
  "  return []"
];

function generateTwoSumOptimizedSteps(input: { nums: number[]; target: number }): AlgorithmStep<TwoSumState>[] {
  const steps: AlgorithmStep<TwoSumState>[] = [];
  const { nums, target } = input;
  const map: Record<number, number> = {};
  let array: ArrayElement[] = nums.map((n, i) => ({ value: n, id: i, status: "default" }));
  
  const addStep = (activeLines: number[], explanation: string, pointers: ArrayPointer[], currentArray?: ArrayElement[], currentMap?: Record<number, number>, stateOverrides: Partial<TwoSumState> = {}) => {
    steps.push({
      state: {
        array: currentArray ? [...currentArray] : [...array],
        pointers: [...pointers],
        target,
        hashMap: currentMap ? { ...currentMap } : { ...map },
        ...stateOverrides
      },
      activeLines,
      explanation,
    });
  };

  addStep([0, 1], "Initialize an empty hash map to store values and their indices.", []);

  for (let i = 0; i < nums.length; i++) {
    const currentVal = nums[i];
    const complement = target - currentVal;
    
    let tempArray = array.map((item, idx) => ({
      ...item,
      status: idx === i ? "active" : item.status === "success" ? "success" : "default"
    })) as ArrayElement[];
    
    addStep(
      [2, 3], 
      `Check element at index ${i} (value: ${currentVal}). Target is ${target}, complement is ${complement}.`, 
      [{ index: i, label: "i", color: "bg-blue-100 text-blue-700" }],
      tempArray, undefined, { i, complement }
    );

    addStep(
      [4], 
      `Check if ${complement} exists in our hash map.`, 
      [{ index: i, label: "i", color: "bg-blue-100 text-blue-700" }],
      tempArray, undefined, { i, complement }
    );

    if (complement in map) {
      const matchIndex = map[complement];
      
      let successArray = tempArray.map((item, idx) => ({
        ...item,
        status: (idx === i || idx === matchIndex) ? "success" : "default"
      })) as ArrayElement[];

      addStep(
        [5], 
        `Found ${complement} at index ${matchIndex}! We have our solution.`, 
        [
          { index: matchIndex, label: "match", color: "bg-emerald-100 text-emerald-700" },
          { index: i, label: "i", color: "bg-blue-100 text-blue-700" }
        ],
        successArray, undefined, { i, complement }
      );
      
      // Final step: clear highlighting and put result in side
      addStep(
        [5], 
        `Algorithm finished. Returning [${matchIndex}, ${i}].`, 
        [], // no pointers
        array, // default array
        undefined,
        { result: [matchIndex, i] }
      );

      return steps;
    }

    addStep(
      [6], 
      `${complement} is not in the map. Add ${currentVal} at index ${i} to the map.`, 
      [{ index: i, label: "i", color: "bg-blue-100 text-blue-700" }],
      tempArray, undefined, { i, complement }
    );

    map[currentVal] = i;
  }

  addStep([7], "Loop finished, no solution found.", [], array, undefined, { result: [] });
  return steps;
}

const bruteForceApproach: AlgorithmApproach<{ nums: number[]; target: number }, TwoSumState> = {
  id: "brute-force",
  title: "Brute Force",
  timeComplexity: "O(n²)",
  spaceComplexity: "O(1)",
  pseudocode: twoSumBruteForcePseudocode,
  generateSteps: generateTwoSumBruteForceSteps
};

const optimizedApproach: AlgorithmApproach<{ nums: number[]; target: number }, TwoSumState> = {
  id: "optimized-hashmap",
  title: "Optimized (Hash Map)",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  pseudocode: twoSumOptimizedPseudocode,
  generateSteps: generateTwoSumOptimizedSteps
};

export const twoSumProblem: ProblemDefinition<{ nums: number[]; target: number }> = {
  id: "two-sum",
  title: "Two Sum",
  leetcodeUrl: "https://leetcode.com/problems/two-sum/",
  gfgUrl: "https://www.geeksforgeeks.org/check-if-given-array-has-2-elements-whose-sum-is-equal-to-the-given-value/",
  difficulty: "EASY",
  category: "Arrays & Strings",
  description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
  defaultInput: { nums: [2, 7, 11, 15], target: 9 },
  approaches: [bruteForceApproach, optimizedApproach]
};
