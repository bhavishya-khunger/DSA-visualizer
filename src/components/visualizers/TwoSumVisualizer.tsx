import { ReactNode } from "react";
import { TwoSumState } from "@/algorithms/arrays/twoSum";
import { ArrayVisualizer } from "./ArrayVisualizer";
import { motion } from "framer-motion";

interface TwoSumVisualizerProps {
  state: TwoSumState;
  renderTopExtras?: ReactNode;
}

export function TwoSumVisualizer({ state , renderTopExtras }: TwoSumVisualizerProps) {
  const hasMap = state.hashMap !== undefined;
  const mapEntries = hasMap ? Object.entries(state.hashMap!) : [];

  const renderTopVariables = (
    <div className="flex gap-4">
      <div className="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-800 dark:text-indigo-200 px-3 py-1.5 rounded-md font-mono text-sm border border-indigo-200 dark:border-indigo-800 shadow-sm flex items-center gap-2">
        <span className="text-slate-500 text-xs uppercase tracking-wider">Target</span>
        <span className="font-bold">{state.target}</span>
      </div>
      {state.complement !== undefined && (
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200 px-3 py-1.5 rounded-md font-mono text-sm border border-amber-200 dark:border-amber-800 shadow-sm flex items-center gap-2"
        >
          <span className="text-slate-500 text-xs uppercase tracking-wider">Complement</span>
          <span className="font-bold">{state.complement}</span>
        </motion.div>
      )}
    </div>
  );

  const renderBottomExtras = hasMap ? (
    <div className="w-full max-w-sm mt-4">
      <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 text-center">Hash Map</h3>
      <div className="bg-white dark:bg-[#1a1917] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-2 bg-slate-50 dark:bg-slate-900/20 border-b border-slate-200 dark:border-slate-800">
          <div className="p-2 text-center font-medium text-slate-600 dark:text-slate-400 text-xs">Value (Key)</div>
          <div className="p-2 text-center font-medium text-slate-600 dark:text-slate-400 text-xs border-l border-slate-200 dark:border-slate-800">Index (Val)</div>
        </div>
        <div className="max-h-32 overflow-y-auto">
          {mapEntries.length === 0 ? (
            <div className="p-3 text-center text-slate-400 dark:text-slate-500 text-xs italic">Map is empty</div>
          ) : (
            mapEntries.map(([key, value]) => (
              <motion.div 
                key={key}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="grid grid-cols-2 border-b last:border-0 border-slate-100 dark:border-slate-800/50"
              >
                <div className="p-2 text-center font-mono font-semibold text-slate-700 dark:text-slate-200 text-sm">{key}</div>
                <div className="p-2 text-center font-mono text-indigo-600 dark:text-indigo-400 text-sm border-l border-slate-100 dark:border-slate-800/50">{value}</div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div className="flex flex-col items-center w-full h-full justify-center">
      <ArrayVisualizer 
        state={state} 
        renderTopExtras={renderTopVariables}
        renderBottomExtras={renderBottomExtras}
      />
    </div>
  );
}
