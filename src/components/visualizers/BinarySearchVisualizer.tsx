import { ReactNode } from "react";
import { BinarySearchState } from "@/algorithms/arrays/binarySearch";
import { ArrayVisualizer } from "./ArrayVisualizer";

interface BinarySearchVisualizerProps {
  state: BinarySearchState;
  renderTopExtras?: ReactNode;
}

export function BinarySearchVisualizer({ state , renderTopExtras }: BinarySearchVisualizerProps) {
  const renderTopVariables = (
    <div className="flex gap-4">
      <div className="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-800 dark:text-indigo-200 px-3 py-1.5 rounded-md font-mono text-sm border border-indigo-200 dark:border-indigo-800 shadow-sm flex items-center gap-2">
        <span className="text-slate-500 text-xs uppercase tracking-wider">Target</span>
        <span className="font-bold">{state.target}</span>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center w-full h-full justify-center">
      <ArrayVisualizer 
        state={state} 
        renderTopExtras={renderTopVariables}
      />
    </div>
  );
}
