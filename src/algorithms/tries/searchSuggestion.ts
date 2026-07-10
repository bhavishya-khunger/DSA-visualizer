import { AlgorithmStep, ProblemDefinition, AlgorithmApproach } from "@/types";
import { TreeVisualizerState, TreeNodeElement } from "@/components/visualizers/TreeVisualizer";

export interface SearchSuggestionState extends TreeVisualizerState {
  result?: string[][];
}

const triePseudocode = [
  "class TrieNode:",
  "  children = {}",
  "  isWord = false",
  "function searchSuggestion(products, searchWord):",
  "  trie = new Trie()",
  "  products.sort()",
  "  for p in products:",
  "    trie.insert(p)",
  "  result = []",
  "  prefix = ''",
  "  node = trie.root",
  "  for char in searchWord:",
  "    prefix += char",
  "    if node and char in node.children:",
  "      node = node.children[char]",
  "      result.push(node.getTop3Words())",
  "    else:",
  "      node = null",
  "      result.push([])",
  "  return result"
];

function generateSearchSuggestionSteps(input: { products: string[], searchWord: string }): AlgorithmStep<SearchSuggestionState>[] {
  const steps: AlgorithmStep<SearchSuggestionState>[] = [];
  const { products, searchWord } = input;
  
  const sortedProducts = [...products].sort();
  
  // Build Trie
  let nodeIdCounter = 0;
  interface TrieNode {
    id: number;
    char: string;
    children: Record<string, TrieNode>;
    isWord: boolean;
    depth: number;
  }
  
  const root: TrieNode = { id: nodeIdCounter++, char: "root", children: {}, isWord: false, depth: 0 };
  
  for (const product of sortedProducts) {
    let curr = root;
    for (let i = 0; i < product.length; i++) {
      const char = product[i];
      if (!curr.children[char]) {
        curr.children[char] = { id: nodeIdCounter++, char, children: {}, isWord: false, depth: curr.depth + 1 };
      }
      curr = curr.children[char];
    }
    curr.isWord = true;
  }
  
  // Layout Trie
  const visualNodes: TreeNodeElement[] = [];
  const nodesByDepth: Record<number, TrieNode[]> = {};
  
  const computeLayout = (node: TrieNode) => {
    if (!nodesByDepth[node.depth]) nodesByDepth[node.depth] = [];
    nodesByDepth[node.depth].push(node);
    for (const char in node.children) {
      computeLayout(node.children[char]);
    }
  };
  computeLayout(root);
  
  const depthCount = Object.keys(nodesByDepth).length;
  for (let d = 0; d < depthCount; d++) {
    const nodesAtDepth = nodesByDepth[d];
    nodesAtDepth.forEach((node, idx) => {
      visualNodes.push({
        id: node.id,
        value: node.char === "root" ? "R" : node.char,
        x: ((idx + 1) / (nodesAtDepth.length + 1)) * 100,
        y: ((d + 1) / (depthCount + 1)) * 100,
        status: "default",
        childrenIds: Object.values(node.children).map(c => c.id)
      });
    });
  }

  const getNodes = (activeIds: number[] = [], successIds: number[] = []): TreeNodeElement[] => {
    return visualNodes.map(vn => {
      let status: TreeNodeElement["status"] = "default";
      if (activeIds.includes(vn.id as number)) status = "active";
      if (successIds.includes(vn.id as number)) status = "success";
      return { ...vn, status };
    });
  };

  const addStep = (activeLines: number[], explanation: string, activeNodeId = -1, successNodeIds: number[] = []) => {
    steps.push({
      state: { 
        nodes: getNodes(activeNodeId !== -1 ? [activeNodeId] : [], successNodeIds),
      },
      activeLines,
      explanation
    });
  };

  addStep([1, 2, 3, 4, 5, 6, 7], "Initialize Trie and insert all sorted products.");

  const result: string[][] = [];
  let prefix = "";
  let curr: TrieNode | null = root;
  const pathNodes: number[] = [root.id];

  const getTop3 = (n: TrieNode, p: string): string[] => {
    const words: string[] = [];
    const dfs = (node: TrieNode, word: string) => {
      if (words.length === 3) return;
      if (node.isWord) words.push(word);
      // Children are traversed in alphabetical order because we iterate over keys which might not be ordered, 
      // but products were sorted. Let's sort keys to be safe.
      const keys = Object.keys(node.children).sort();
      for (const k of keys) {
        dfs(node.children[k], word + k);
      }
    };
    dfs(n, p);
    return words;
  };

  for (let i = 0; i < searchWord.length; i++) {
    const char = searchWord[i];
    prefix += char;
    
    addStep([11, 12], `Typing character '${char}'. Prefix is now "${prefix}".`, curr ? curr.id : -1, pathNodes);

    if (curr && curr.children[char]) {
      curr = curr.children[char];
      pathNodes.push(curr.id);
      addStep([13, 14], `Found path for '${char}'. Moving to node.`, curr.id, pathNodes);
      
      const top3 = getTop3(curr, prefix);
      result.push(top3);
      
      addStep([15], `Top 3 products for "${prefix}" are [${top3.join(", ")}].`, curr.id, pathNodes);
    } else {
      curr = null;
      result.push([]);
      addStep([17, 18], `No path for '${char}'. Node becomes null.`, -1, pathNodes);
      addStep([19], `No products match prefix "${prefix}".`, -1, pathNodes);
    }
  }

  steps.push({
    state: { 
      nodes: getNodes([], pathNodes),
      result
    },
    activeLines: [20],
    explanation: "Search finished. Returned array of suggestions for each typed character."
  });

  return steps;
}

const trieApproach: AlgorithmApproach<{ products: string[], searchWord: string }, SearchSuggestionState> = {
  id: "trie",
  title: "Trie (Prefix Tree)",
  timeComplexity: "O(M + L)", 
  spaceComplexity: "O(M)",
  pseudocode: triePseudocode,
  generateSteps: generateSearchSuggestionSteps
};

export const searchSuggestionProblem: ProblemDefinition<{ products: string[], searchWord: string }> = {
  id: "search-suggestion-system",
  title: "Search Suggestion System",
  leetcodeUrl: "https://leetcode.com/problems/search-suggestions-system/",
  gfgUrl: "https://www.geeksforgeeks.org/implement-a-phone-directory/",
  difficulty: "MEDIUM",
  category: "Tries",
  description: "Given an array of strings products and a string searchWord, return a list of lists of the suggested products after each character of searchWord is typed.",
  defaultInput: {
    products: ["cat", "car", "cap", "bat"],
    searchWord: "car"
  },
  approaches: [trieApproach]
};
