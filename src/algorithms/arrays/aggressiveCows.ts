import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { ArrayElement, ArrayVisualizerState } from "@/components/visualizers/ArrayVisualizer";

export interface AggressiveCowsState extends ArrayVisualizerState {
  low?: number;
  high?: number;
  mid?: number;
  cowsPlaced?: number;
  cowsNeeded?: number;
  result?: number;
}

const aggressiveCowsPseudocode = [
  "function aggressiveCows(stalls, k):",
  "  stalls.sort()",
  "  low = 1, high = stalls[n-1] - stalls[0]",
  "  ans = 1",
  "  while low <= high:",
  "    mid = (low + high) / 2",
  "    if canPlaceCows(stalls, k, mid):",
  "      ans = mid",
  "      low = mid + 1",
  "    else:",
  "      high = mid - 1",
  "  return ans",
  "",
  "function canPlaceCows(stalls, k, dist):",
  "  count = 1, lastPos = stalls[0]",
  "  for i from 1 to n-1:",
  "    if stalls[i] - lastPos >= dist:",
  "      count++",
  "      lastPos = stalls[i]",
  "    if count == k: return true",
  "  return false"
];

function generateAggressiveCowsSteps(input: { stalls: number[], k: number }): AlgorithmStep<AggressiveCowsState>[] {
  const steps: AlgorithmStep<AggressiveCowsState>[] = [];
  const stalls = [...input.stalls].sort((a, b) => a - b);
  const k = input.k;

  let low = 1;
  let high = stalls[stalls.length - 1] - stalls[0];
  let ans = 1;

  const getArray = (activeIndices: number[] = [], successIndices: number[] = [], cowIndices: number[] = []): ArrayElement[] => {
    return stalls.map((val, idx) => {
      let status: ArrayElement["status"] = "default";
      if (activeIndices.includes(idx)) status = "active";
      else if (successIndices.includes(idx)) status = "success";
      else if (cowIndices.includes(idx)) status = "active"; // Reuse active for placed cows
      return { id: idx, value: val, status };
    });
  };

  const addStep = (activeLines: number[], explanation: string, overrides: Partial<AggressiveCowsState> & { activeIndices?: number[], successIndices?: number[], cowIndices?: number[] } = {}) => {
    steps.push({
      state: {
        array: getArray(overrides.activeIndices, overrides.successIndices, overrides.cowIndices),
        pointers: overrides.pointers || [],
        low: overrides.low ?? low,
        high: overrides.high ?? high,
        mid: overrides.mid,
        cowsPlaced: overrides.cowsPlaced,
        cowsNeeded: k,
        result: overrides.result
      },
      activeLines,
      explanation
    });
  };

  addStep([1, 2], `Sort stalls. Range of possible distances: low = 1, high = ${high}.`);

  const canPlaceCows = (dist: number) => {
    let count = 1;
    let lastPos = stalls[0];
    const cowIndices = [0];

    addStep([14, 15], `Checking if we can place ${k} cows with at least distance ${dist}. Place first cow at stalls[0] (${stalls[0]}).`, { mid: dist, cowsPlaced: 1, cowIndices: [...cowIndices], pointers: [{ index: 0, label: "Cow 1" }] });

    for (let i = 1; i < stalls.length; i++) {
      addStep([16, 17], `Check stall ${i} (${stalls[i]}). Distance from last cow is ${stalls[i]} - ${lastPos} = ${stalls[i] - lastPos}.`, { mid: dist, cowsPlaced: count, activeIndices: [i], cowIndices: [...cowIndices], pointers: [{ index: i, label: "Check" }] });

      if (stalls[i] - lastPos >= dist) {
        count++;
        lastPos = stalls[i];
        cowIndices.push(i);
        addStep([18, 19], `Distance ${stalls[i] - lastPos + dist} >= ${dist}. Placed Cow ${count} at ${stalls[i]}.`, { mid: dist, cowsPlaced: count, cowIndices: [...cowIndices], pointers: [{ index: i, label: `Cow ${count}` }] });
      } else {
        addStep([17], `Distance < ${dist}. Cannot place cow here.`, { mid: dist, cowsPlaced: count, cowIndices: [...cowIndices] });
      }

      if (count === k) {
        addStep([20, 21], `Successfully placed all ${k} cows!`, { mid: dist, cowsPlaced: count, cowIndices: [...cowIndices] });
        return true;
      }
    }
    
    addStep([22], `Could only place ${count} cows. Need ${k}. Return false.`, { mid: dist, cowsPlaced: count, cowIndices: [...cowIndices] });
    return false;
  };

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    addStep([4, 5, 6], `Checking mid distance = ${mid}.`, { mid });

    if (canPlaceCows(mid)) {
      ans = mid;
      addStep([7, 8, 9], `Distance ${mid} is possible. Storing ans = ${ans}. Try for a larger distance (low = ${mid + 1}).`, { mid, result: ans });
      low = mid + 1;
    } else {
      addStep([10, 11], `Distance ${mid} is not possible. Try for a smaller distance (high = ${mid - 1}).`, { mid });
      high = mid - 1;
    }
  }

  addStep([12], `Binary search complete. Maximum possible minimum distance is ${ans}.`, { result: ans });

  return steps;
}

const binarySearchApproach: AlgorithmApproach<{ stalls: number[], k: number }, AggressiveCowsState> = {
  id: "binary-search",
  title: "Binary Search on Answer",
  timeComplexity: "O(N log(max_val - min_val))", 
  spaceComplexity: "O(1)",
  pseudocode: aggressiveCowsPseudocode,
  generateSteps: generateAggressiveCowsSteps
};

export const aggressiveCowsProblem: ProblemDefinition<{ stalls: number[], k: number }> = {
  id: "aggressive-cows",
  title: "Aggressive Cows",
  leetcodeUrl: "https://www.spoj.com/problems/AGGRCOW/",
  gfgUrl: "https://www.geeksforgeeks.org/aggressive-cows-puzzle/",
  difficulty: "HARD",
  category: "Binary Search",
  description: "Given an array of stalls and k aggressive cows, place the cows such that the minimum distance between any two of them is maximized.",
  defaultInput: {
    stalls: [1, 2, 8, 4, 9],
    k: 3
  },
  approaches: [binarySearchApproach]
};
