import { ReactNode } from "react";
import { ClimbingStairsState } from "@/algorithms/dp/climbingStairs";
import { ArrayVisualizer } from "./ArrayVisualizer";
import { motion } from "framer-motion";

interface ClimbingStairsVisualizerProps {
  state: ClimbingStairsState;
  renderTopExtras?: ReactNode;
}

export function ClimbingStairsVisualizer({ state , renderTopExtras }: ClimbingStairsVisualizerProps) {
  const renderTopVariables = (
    <div className="flex gap-4">
      {state.n !== undefined && (
        <motion.div 
          key={`n-${state.n}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-800 dark:text-indigo-200 px-3 py-1.5 rounded-md font-mono text-sm border border-indigo-200 dark:border-indigo-800 shadow-sm flex items-center gap-2"
        >
          <span className="text-slate-500 text-xs uppercase tracking-wider">N</span>
          <span className="font-bold">{state.n}</span>
        </motion.div>
      )}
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
