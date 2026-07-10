import { ReactNode } from "react";
import { ValidParenthesesState } from "@/algorithms/stack/validParentheses";
import { ArrayVisualizer } from "./ArrayVisualizer";
import { StackVisualizer } from "./StackVisualizer";
import { motion } from "framer-motion";

interface ValidParenthesesVisualizerProps {
  state: ValidParenthesesState;
  renderTopExtras?: ReactNode;
}

export function ValidParenthesesVisualizer({ state , renderTopExtras }: ValidParenthesesVisualizerProps) {
  
  const renderTopVariables = (
    <div className="flex gap-4">
      {state.isValid !== undefined && (
        <motion.div 
          key={`valid-${state.isValid}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#222] text-[#eee] px-3 py-1.5 rounded-md font-mono text-sm border border-[#444] shadow-sm flex items-center gap-2"
        >
          <span className="text-[#888] text-xs uppercase tracking-wider">Valid</span>
          <span className={state.isValid ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
            {state.isValid ? "True" : "False"}
          </span>
        </motion.div>
      )}
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row items-center w-full h-full justify-center gap-12">
      <div className="flex-1 w-full max-w-lg h-full flex items-center">
        <ArrayVisualizer 
          state={state} 
          renderTopExtras={renderTopVariables}
        />
      </div>

      {/* Visual Stack on the right */}
      {state.stack !== undefined && (
        <div className="shrink-0 flex items-end h-[300px]">
          <StackVisualizer stack={state.stack} />
        </div>
      )}
    </div>
  );
}
