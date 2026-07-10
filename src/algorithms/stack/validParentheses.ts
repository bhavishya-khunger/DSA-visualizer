import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { ArrayElement, ArrayVisualizerState } from "@/components/visualizers/ArrayVisualizer";

export interface ValidParenthesesState extends ArrayVisualizerState {
  stack?: { value: string | number; isHighlighted?: boolean }[];
  isValid?: boolean;
}

const bruteForcePseudocode = [
  "function isValid(s):",
  "  while s contains '()', '{}', or '[]':",
  "    s = s.replace('()', '')",
  "    s = s.replace('{}', '')",
  "    s = s.replace('[]', '')",
  "  return s.length == 0"
];

function generateBruteForceSteps(input: { s: string }): AlgorithmStep<ValidParenthesesState>[] {
  const steps: AlgorithmStep<ValidParenthesesState>[] = [];
  let currentString = input.s;
  
  const addStep = (activeLines: number[], explanation: string, chars: string[], activeIndices: number[] = []) => {
    steps.push({
      state: {
        array: chars.map((c, i) => ({ 
          value: c, 
          id: i, 
          status: activeIndices.includes(i) ? "active" : "default" 
        })),
        pointers: []
      },
      activeLines,
      explanation
    });
  };

  addStep([1], `Start with string: "${currentString}"`, currentString.split(""));

  while (currentString.includes("()") || currentString.includes("{}") || currentString.includes("[]")) {
    if (currentString.includes("()")) {
      const idx = currentString.indexOf("()");
      addStep([2], `Found '()'. Deleting it.`, currentString.split(""), [idx, idx + 1]);
      currentString = currentString.replace("()", "");
      addStep([2], `String is now: "${currentString}"`, currentString.split(""));
    } else if (currentString.includes("{}")) {
      const idx = currentString.indexOf("{}");
      addStep([3], `Found '{}'. Deleting it.`, currentString.split(""), [idx, idx + 1]);
      currentString = currentString.replace("{}", "");
      addStep([3], `String is now: "${currentString}"`, currentString.split(""));
    } else if (currentString.includes("[]")) {
      const idx = currentString.indexOf("[]");
      addStep([4], `Found '[]'. Deleting it.`, currentString.split(""), [idx, idx + 1]);
      currentString = currentString.replace("[]", "");
      addStep([4], `String is now: "${currentString}"`, currentString.split(""));
    }
  }

  const isValid = currentString.length === 0;
  steps.push({
    state: {
      array: currentString.split("").map((c, i) => ({ value: c, id: i, status: "default" })),
      pointers: [],
      isValid
    },
    activeLines: [5],
    explanation: isValid ? "String is empty. It is valid!" : "String is not empty. It is invalid.",
  });

  return steps;
}

const stackPseudocode = [
  "function isValid(s):",
  "  stack = []",
  "  map = { '(': ')', '{': '}', '[': ']' }",
  "  for char in s:",
  "    if char in map:",
  "      stack.push(char)",
  "    else:",
  "      if stack.isEmpty(): return false",
  "      top = stack.pop()",
  "      if map[top] != char: return false",
  "  return stack.isEmpty()"
];

function generateStackSteps(input: { s: string }): AlgorithmStep<ValidParenthesesState>[] {
  const steps: AlgorithmStep<ValidParenthesesState>[] = [];
  const chars = input.s.split("");
  
  let array: ArrayElement[] = chars.map((c, i) => ({ value: c, id: i, status: "default" }));
  let stack: { value: string; isHighlighted: boolean }[] = [];
  
  const addStep = (activeLines: number[], explanation: string, stateOverrides: Partial<ValidParenthesesState> = {}) => {
    steps.push({
      state: {
        array: [...array], pointers: [],
        stack: stack.map(item => ({ ...item })),
        ...stateOverrides
      },
      activeLines,
      explanation
    });
  };

  addStep([1, 2], "Initialize an empty stack and a map of matching parenthesis pairs.");

  const map: Record<string, string> = { "(": ")", "{": "}", "[": "]" };

  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    
    array = array.map((item, idx) => ({
      ...item,
      status: idx === i ? "active" : "default"
    }));

    addStep([3], `Read character '${char}' at index ${i}.`);

    if (char in map) {
      addStep([4, 5], `'${char}' is an opening bracket. Push it onto the stack.`);
      stack.push({ value: char, isHighlighted: false });
      addStep([5], `Pushed '${char}'.`);
    } else {
      addStep([6], `'${char}' is a closing bracket.`);
      
      if (stack.length === 0) {
        addStep([7], `Stack is empty, meaning there's no opening bracket to match '${char}'. Invalid string.`, { isValid: false });
        // final clear step
        array = array.map(item => ({ ...item, status: "default" }));
        addStep([7], `Algorithm finished. Result: false`, { isValid: false, result: false });
        return steps;
      }
      
      const topItem = stack.pop()!;
      const top = topItem.value;
      addStep([8], `Pop the top element from the stack: '${top}'.`, { stack: [...stack, { ...topItem, isHighlighted: true }] }); // Highlight when popping
      
      if (map[top] !== char) {
        addStep([9], `Expected closing bracket for '${top}' is '${map[top]}', but found '${char}'. Mismatch!`, { isValid: false });
        array = array.map(item => ({ ...item, status: "default" }));
        addStep([9], `Algorithm finished. Result: false`, { isValid: false, result: false });
        return steps;
      } else {
        addStep([9], `The closing bracket '${char}' matches the popped opening bracket '${top}'. Valid pair.`);
      }
    }
  }

  array = array.map((item) => ({ ...item, status: "default" }));

  if (stack.length === 0) {
    addStep([10], "Reached the end of the string. Stack is empty, meaning all brackets matched.", { isValid: true, result: true });
  } else {
    addStep([10], "Reached the end of the string, but stack is not empty. Unmatched opening brackets remain.", { isValid: false, result: false });
  }

  return steps;
}

const bruteForceApproach: AlgorithmApproach<{ s: string }, ValidParenthesesState> = {
  id: "brute-force",
  title: "Brute Force (Replace)",
  timeComplexity: "O(n²)",
  spaceComplexity: "O(n)",
  pseudocode: bruteForcePseudocode,
  generateSteps: generateBruteForceSteps
};

const optimizedApproach: AlgorithmApproach<{ s: string }, ValidParenthesesState> = {
  id: "stack",
  title: "Optimized (Stack)",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  pseudocode: stackPseudocode,
  generateSteps: generateStackSteps
};

export const validParenthesesProblem: ProblemDefinition<{ s: string }> = {
  id: "valid-parentheses",
  title: "Valid Parentheses",
  leetcodeUrl: "https://leetcode.com/problems/valid-parentheses/",
  gfgUrl: "https://www.geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/",
  difficulty: "EASY",
  category: "Stack",
  description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
  defaultInput: { s: "({[]})" },
  approaches: [bruteForceApproach, optimizedApproach]
};
