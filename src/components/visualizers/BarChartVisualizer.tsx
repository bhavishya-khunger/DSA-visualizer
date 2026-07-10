import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { ReactNode } from "react";
import { ArrayPointer } from "./ArrayVisualizer";

export interface BarElement {
  value: number;
  id: string | number;
  status: "default" | "active" | "success";
  waterLevel?: number; // How much water is on top of this bar
}

export interface BarChartVisualizerState {
  bars: BarElement[];
  pointers?: ArrayPointer[];
  result?: any;
}

interface BarChartVisualizerProps {
  state: BarChartVisualizerState;
  renderTopExtras?: ReactNode;
}

export function BarChartVisualizer({ state, renderTopExtras }: BarChartVisualizerProps) {
  const { bars, pointers = [], result } = state;
  const maxVal = Math.max(...bars.map((b) => Math.max(b.value, b.waterLevel || 0)));

  return (
    <div className="flex flex-col items-center justify-end w-full h-full p-4 relative pt-16">
      {renderTopExtras && (
        <div className="absolute top-4 left-4 flex gap-4">
          {renderTopExtras}
        </div>
      )}

      <div className="relative flex items-end justify-center gap-1 md:gap-2 h-full w-full max-h-[300px]">
        {bars.map((bar, index) => {
          const activePointers = pointers.filter((p) => p.index === index);
          const heightPercent = maxVal === 0 ? 0 : (bar.value / maxVal) * 100;
          const waterLevel = bar.waterLevel || 0;
          const waterAmount = Math.max(0, waterLevel - bar.value);
          const waterHeightPercent = maxVal === 0 ? 0 : (waterAmount / maxVal) * 100;

          return (
            <div key={bar.id} className="flex flex-col items-center justify-end h-full w-8 md:w-12 group relative">
              
              {/* Pointer area */}
              <div className="absolute -top-8 flex flex-col items-center">
                {activePointers.map((p, pIdx) => (
                  <motion.div
                    key={`${p.label}-${pIdx}`}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "text-[10px] font-bold px-1 py-0.5 rounded shadow-sm whitespace-nowrap",
                      p.color || "bg-[#333] text-[#aaa]"
                    )}
                  >
                    {p.label} &darr;
                  </motion.div>
                ))}
              </div>

              {/* Water Bar (rendered above the actual bar) */}
              {waterAmount > 0 && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${waterHeightPercent}%` }}
                  className="w-full opacity-70 z-0 border-t-2 border-blue-400"
                  style={{ 
                    minHeight: '1px',
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(59, 130, 246, 0.5) 4px, rgba(59, 130, 246, 0.5) 8px)'
                  }}
                />
              )}

              {/* Solid Bar */}
              <motion.div
                layout
                animate={{
                  height: `${heightPercent}%`
                }}
                className={cn(
                  "w-full rounded-t-sm z-10 flex items-start justify-center pt-1 shadow-sm transition-colors",
                  bar.status === "default" && "bg-[#333]",
                  bar.status === "active" && "bg-[#ffa116] shadow-[0_0_15px_rgba(255,161,22,0.5)]",
                  bar.status === "success" && "bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                )}
              >
                <span className={cn(
                  "text-[10px] md:text-xs font-mono font-bold",
                  bar.status === "active" ? "text-[#1c1a17]" : bar.status === "success" ? "text-white" : "text-[#888]"
                )}>
                  {bar.value > 0 ? bar.value : ""}
                </span>
              </motion.div>

              {/* Index */}
              <div className="text-[10px] text-[#666] font-mono mt-1 shrink-0">
                [{index}]
              </div>
            </div>
          );
        })}
      </div>

      {result !== undefined && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="absolute bottom-4 right-4 bg-emerald-100 dark:bg-emerald-900/40 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 px-4 py-2 rounded-lg shadow-md font-mono text-sm z-20"
        >
          <span className="font-semibold mr-2">Result:</span>
          {Array.isArray(result) ? `[${result.join(", ")}]` : String(result)}
        </motion.div>
      )}
    </div>
  );
}
