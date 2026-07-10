import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { LinkedListState, LinkedListNode, LinkedListPointer } from "@/components/visualizers/LinkedListVisualizer";

export interface CycleDetectionState extends LinkedListState {
  hasCycle?: boolean;
}

const floydsPseudocode = [
  "function hasCycle(head):",
  "  if head == null: return false",
  "  slow = head",
  "  fast = head",
  "  while fast != null and fast.next != null:",
  "    slow = slow.next",
  "    fast = fast.next.next",
  "    if slow == fast:",
  "      return true",
  "  return false"
];

function generateFloydsSteps(input: { values: number[], cyclePos: number }): AlgorithmStep<CycleDetectionState>[] {
  const steps: AlgorithmStep<CycleDetectionState>[] = [];
  const { values, cyclePos } = input;
  
  const nodes: LinkedListNode[] = values.map((val, i) => ({
    id: i,
    value: val,
    next: i < values.length - 1 ? i + 1 : (cyclePos !== -1 ? cyclePos : null),
    status: "default"
  }));

  const getNodes = (activeIndices: number[] = [], successIndices: number[] = []): LinkedListNode[] => {
    return nodes.map(node => {
      let status: LinkedListNode["status"] = "default";
      if (activeIndices.includes(node.id as number)) status = "active";
      if (successIndices.includes(node.id as number)) status = "success";
      return { ...node, status };
    });
  };

  const addStep = (activeLines: number[], explanation: string, slowIdx: number | null, fastIdx: number | null, success = false) => {
    const pointers: LinkedListPointer[] = [];
    const activeIndices = [];
    const successIndices = [];
    
    if (slowIdx !== null) {
      pointers.push({ nodeId: slowIdx, label: "slow", color: "text-emerald-400" });
      if (success) successIndices.push(slowIdx);
      else activeIndices.push(slowIdx);
    }
    if (fastIdx !== null) {
      pointers.push({ nodeId: fastIdx, label: "fast", color: "text-indigo-400" });
      if (success) successIndices.push(fastIdx);
      else if (fastIdx !== slowIdx) activeIndices.push(fastIdx); // Avoid duplicating active
    }

    steps.push({
      state: { 
        nodes: getNodes(activeIndices, successIndices),
        pointers
      },
      activeLines,
      explanation
    });
  };

  addStep([1], "Initialize the linked list.", null, null);

  if (values.length === 0) {
    steps.push({
      state: { nodes: [], result: false },
      activeLines: [2],
      explanation: "List is empty, so it has no cycle."
    });
    return steps;
  }

  let slow = 0;
  let fast = 0;
  
  addStep([3, 4], "Set both slow and fast pointers to the head.", slow, fast);

  while (true) {
    addStep([5], "Check if fast and fast.next are not null.", slow, fast);
    
    if (fast === null || nodes[fast].next === null) {
      addStep([10], "Reached the end of the list. No cycle exists.", slow, fast);
      steps.push({
        state: { nodes: getNodes(), result: false },
        activeLines: [10],
        explanation: "Result: false"
      });
      break;
    }

    slow = nodes[slow].next as number;
    addStep([6], "Move slow pointer one step forward.", slow, fast);

    fast = nodes[nodes[fast].next as number].next as number;
    addStep([7], "Move fast pointer two steps forward.", slow, fast);

    addStep([8], "Check if slow and fast pointers meet.", slow, fast);
    if (slow === fast) {
      addStep([9], "Slow and Fast pointers met! A cycle is detected.", slow, fast, true);
      steps.push({
        state: { nodes: getNodes([], [slow]), result: true },
        activeLines: [9],
        explanation: "Result: true"
      });
      break;
    }
  }

  return steps;
}

const floydsApproach: AlgorithmApproach<{ values: number[], cyclePos: number }, CycleDetectionState> = {
  id: "floyds-cycle-finding",
  title: "Floyd's Cycle Finding",
  timeComplexity: "O(n)", 
  spaceComplexity: "O(1)",
  pseudocode: floydsPseudocode,
  generateSteps: generateFloydsSteps
};

export const cycleDetectionProblem: ProblemDefinition<{ values: number[], cyclePos: number }> = {
  id: "linked-list-cycle",
  title: "Cycle Detection in Linked List",
  leetcodeUrl: "https://leetcode.com/problems/linked-list-cycle/",
  gfgUrl: "https://www.geeksforgeeks.org/detect-loop-in-a-linked-list/",
  difficulty: "EASY",
  category: "Linked List",
  description: "Given head, the head of a linked list, determine if the linked list has a cycle in it.",
  defaultInput: {
    values: [3, 2, 0, -4],
    cyclePos: 1
  },
  approaches: [floydsApproach]
};
