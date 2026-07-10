import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { BarChartVisualizerState, BarElement } from "@/components/visualizers/BarChartVisualizer";

export interface ContainerWaterState extends BarChartVisualizerState {
  maxArea?: number;
  currentArea?: number;
  left?: number;
  right?: number;
}

const twoPointerPseudocode = [
  "function maxArea(height):",
  "  left = 0, right = height.length - 1",
  "  max_area = 0",
  "  while left < right:",
  "    width = right - left",
  "    h = min(height[left], height[right])",
  "    current_area = width * h",
  "    max_area = max(max_area, current_area)",
  "    if height[left] < height[right]:",
  "      left++",
  "    else:",
  "      right--",
  "  return max_area"
];

function generateTwoPointerSteps(input: { height: number[] }): AlgorithmStep<ContainerWaterState>[] {
  const steps: AlgorithmStep<ContainerWaterState>[] = [];
  const { height } = input;
  let bars: BarElement[] = height.map((h, i) => ({ value: h, id: i, status: "default" }));
  
  let maxArea = 0;
  let left = 0;
  let right = height.length - 1;

  const addStep = (activeLines: number[], explanation: string, pointers: any[], currentBars?: BarElement[], currentArea?: number, stateOverrides: Partial<ContainerWaterState> = {}) => {
    steps.push({
      state: {
        bars: currentBars ? [...currentBars] : [...bars],
        pointers: [...pointers],
        maxArea,
        currentArea,
        left,
        right,
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  addStep([1, 2], `Initialize left pointer at 0, right pointer at ${right}, and max_area at 0.`, [
    { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
    { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
  ]);

  while (left < right) {
    const width = right - left;
    const h = Math.min(height[left], height[right]);
    const currentArea = width * h;

    // Create a temporary state that shows water between left and right up to height h
    let tempBars = bars.map((bar, idx) => {
      let status = "default";
      if (idx === left || idx === right) status = "active";
      
      let waterLevel = 0;
      if (idx > left && idx < right) {
        waterLevel = h;
      }
      return { ...bar, status, waterLevel } as BarElement;
    });

    addStep([4, 5, 6], `Width = ${right} - ${left} = ${width}. Height = min(${height[left]}, ${height[right]}) = ${h}. Current Area = ${currentArea}.`, [
      { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
      { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
    ], tempBars, currentArea);

    if (currentArea > maxArea) {
      maxArea = currentArea;
      addStep([7], `New max_area found: ${maxArea}.`, [
        { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
        { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
      ], tempBars, currentArea);
    }

    if (height[left] < height[right]) {
      addStep([8, 9], `height[left] (${height[left]}) < height[right] (${height[right]}). Move left pointer right.`, [
        { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
        { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
      ], tempBars, currentArea);
      left++;
    } else {
      addStep([10, 11], `height[right] (${height[right]}) <= height[left] (${height[left]}). Move right pointer left.`, [
        { index: left, label: "L", color: "bg-blue-100 text-blue-700" },
        { index: right, label: "R", color: "bg-rose-100 text-rose-700" }
      ], tempBars, currentArea);
      right--;
    }
  }

  addStep([12], `Pointers met. Algorithm finished. Maximum area is ${maxArea}.`, [], bars, undefined, { result: maxArea, left: undefined, right: undefined, currentArea: undefined });
  return steps;
}

const optimizedApproach: AlgorithmApproach<{ height: number[] }, ContainerWaterState> = {
  id: "two-pointers",
  title: "Optimized (Two Pointers)",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1)",
  pseudocode: twoPointerPseudocode,
  generateSteps: generateTwoPointerSteps
};

export const containerWithMostWaterProblem: ProblemDefinition<{ height: number[] }> = {
  id: "container-with-most-water",
  title: "Container With Most Water",
  leetcodeUrl: "https://leetcode.com/problems/container-with-most-water/",
  difficulty: "MEDIUM",
  category: "Two Pointers",
  description: "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container, such that the container contains the most water.",
  defaultInput: { height: [1,8,6,2,5,4,8,3,7] },
  approaches: [optimizedApproach]
};
