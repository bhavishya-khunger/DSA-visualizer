import { ReactNode } from "react";
import { ContainerWaterState } from "@/algorithms/arrays/containerWithMostWater";
import { BarChartVisualizer } from "./BarChartVisualizer";
import { motion } from "framer-motion";

interface ContainerWaterVisualizerProps {
  state: ContainerWaterState;
  renderTopExtras?: ReactNode;
}

export function ContainerWaterVisualizer({ state , renderTopExtras }: ContainerWaterVisualizerProps) {
  const renderTopVariables = (
    <div className="flex gap-4">
      {state.currentArea !== undefined && (
        <motion.div 
          key={`curr-${state.currentArea}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 px-3 py-1.5 rounded-md font-mono text-sm border border-blue-200 dark:border-blue-800 shadow-sm flex items-center gap-2"
        >
          <span className="text-slate-500 text-xs uppercase tracking-wider">Curr Area</span>
          <span className="font-bold">{state.currentArea}</span>
        </motion.div>
      )}
      
      {state.maxArea !== undefined && (
        <motion.div 
          key={`max-${state.maxArea}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-200 px-3 py-1.5 rounded-md font-mono text-sm border border-emerald-200 dark:border-emerald-800 shadow-sm flex items-center gap-2"
        >
          <span className="text-slate-500 text-xs uppercase tracking-wider">Max Area</span>
          <span className="font-bold">{state.maxArea}</span>
        </motion.div>
      )}
    </div>
  );

  return (
    <div className="flex flex-col items-center w-full h-full justify-center">
      <BarChartVisualizer 
        state={state} 
        renderTopExtras={renderTopVariables}
      />
    </div>
  );
}
