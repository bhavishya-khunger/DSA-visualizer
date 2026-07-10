import { ReactNode } from "react";
import { BfsState } from "@/algorithms/graphs/bfs";
import { GraphVisualizer } from "./GraphVisualizer";
import { QueueVisualizer } from "./QueueVisualizer";
import { motion } from "framer-motion";

interface BfsVisualizerProps {
  state: BfsState;
  renderTopExtras?: ReactNode;
}

export function BfsVisualizer({ state , renderTopExtras }: BfsVisualizerProps) {
  const renderTopVariables = (
    <div className="flex gap-4">
      {state.visited !== undefined && (
        <motion.div 
          key={`visited-${state.visited.length}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#222] text-[#eee] px-3 py-1.5 rounded-md font-mono text-sm border border-[#444] shadow-sm flex items-center gap-2"
        >
          <span className="text-[#888] text-xs uppercase tracking-wider">Visited</span>
          <span className="font-bold">[{state.visited.join(", ")}]</span>
        </motion.div>
      )}
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row items-center w-full h-full justify-center gap-8">
      <div className="flex-1 w-full max-w-lg h-full">
        <GraphVisualizer 
          state={state} 
          renderTopExtras={renderTopVariables}
        />
      </div>
      
      {/* Visual Queue on the right */}
      {state.queue !== undefined && (
        <div className="shrink-0">
          <QueueVisualizer queue={state.queue} />
        </div>
      )}
    </div>
  );
}
