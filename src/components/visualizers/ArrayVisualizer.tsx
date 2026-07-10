import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { ReactNode } from "react";

export interface ArrayElement {
  value: string | number;
  id: string | number; // For stable React keys
  status: "default" | "active" | "success" | "error";
}

export interface ArrayPointer {
  index: number;
  label: string;
  color?: string; // Tailwind color class, e.g., 'text-blue-500 bg-blue-100'
}

export interface ArrayVisualizerState {
  array: ArrayElement[];
  pointers?: ArrayPointer[];
  result?: any;
}

interface ArrayVisualizerProps {
  state: ArrayVisualizerState;
  renderTopExtras?: ReactNode;
  renderBottomExtras?: ReactNode;
}

export function ArrayVisualizer({ state, renderTopExtras, renderBottomExtras }: ArrayVisualizerProps) {
  const { array, pointers = [], result } = state;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 relative">
      
      {/* Top Variables Area */}
      {renderTopExtras && (
        <div className="absolute top-4 left-4 flex gap-4">
          {renderTopExtras}
        </div>
      )}

      <div className="relative">
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
          {array.map((item, index) => {
            // Find all pointers pointing to this index
            const activePointers = pointers.filter((p) => p.index === index);

            return (
              <div key={item.id} className="flex flex-col items-center gap-2">
                
                {/* Pointer Label Area (Above) */}
                <div className="h-6 flex flex-col items-center justify-end">
                  {activePointers.map((p, pIdx) => (
                    <motion.div
                      key={`${p.label}-${pIdx}`}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "text-xs font-bold px-1.5 py-0.5 rounded shadow-sm",
                        p.color || "bg-[#333] text-[#aaa]"
                      )}
                    >
                      {p.label} &darr;
                    </motion.div>
                  ))}
                </div>

                {/* Array Element */}
                <motion.div
                  layout
                  animate={{
                    y: item.status === "active" ? -5 : 0
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={cn(
                    "flex items-center justify-center w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl text-base md:text-xl font-bold font-mono transition-colors shadow-sm",
                    item.status === "default" && "bg-[#1e1e1e] text-[#ccc] border border-[#333]",
                    item.status === "active" && "bg-[#ffa116] text-[#1c1a17] shadow-[0_0_15px_rgba(255,161,22,0.5)] border border-[#ffb347] z-10",
                    item.status === "success" && "bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)] border border-emerald-400",
                    item.status === "error" && "bg-rose-600 text-white shadow-[0_0_15px_rgba(225,29,72,0.5)] border border-rose-400"
                  )}
                >
                  {item.value}
                </motion.div>

                {/* Index Label Area (Below) */}
                <div className="text-[10px] text-[#666] font-mono mt-1">
                  [{index}]
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Variables Area */}
      {renderBottomExtras && (
        <div className="mt-8 flex gap-4">
          {renderBottomExtras}
        </div>
      )}

      {/* Result Panel */}
      {result !== undefined && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="absolute bottom-4 right-4 bg-emerald-100 dark:bg-emerald-900/40 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 px-4 py-2 rounded-lg shadow-md font-mono text-sm"
        >
          <span className="font-semibold mr-2">Result:</span>
          {Array.isArray(result) ? `[${result.join(", ")}]` : String(result)}
        </motion.div>
      )}
    </div>
  );
}
