import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { ReactNode } from "react";

export interface GridCell {
  row: number;
  col: number;
  value?: string | number | null;
  status: "default" | "active" | "success" | "error" | "fixed" | "blocked" | "path";
  icon?: "queen" | "rat" | null;
}

export interface GridVisualizerState {
  grid: GridCell[][];
  result?: any;
}

interface GridVisualizerProps {
  state: GridVisualizerState;
  renderTopExtras?: ReactNode;
}

export function GridVisualizer({ state, renderTopExtras }: GridVisualizerProps) {
  const { grid, result } = state;
  const rows = grid.length;
  const cols = grid[0]?.length || 0;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 relative">
      {renderTopExtras && (
        <div className="absolute top-4 left-4 flex gap-4 z-20">
          {renderTopExtras}
        </div>
      )}

      <div 
        className="grid gap-1 md:gap-2 max-w-full"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          width: Math.min(cols * 60, 500) + 'px',
        }}
      >
        {grid.map((row, r) => (
          row.map((cell, c) => (
            <motion.div
              key={`${r}-${c}`}
              layout
              initial={false}
              className={cn(
                "aspect-square flex items-center justify-center rounded font-bold font-mono transition-colors shadow-sm",
                cols > 5 ? "text-base md:text-lg" : "text-lg md:text-2xl",
                cell.status === "default" && "bg-[#1e1e1e] text-[#ccc] border border-[#333]",
                cell.status === "fixed" && "bg-[#282828] text-[#eff2f6] border border-[#444]",
                cell.status === "active" && "bg-[#ffa116]/20 text-[#ffa116] border-2 border-[#ffa116] shadow-[0_0_15px_rgba(255,161,22,0.5)] z-10 scale-105",
                cell.status === "success" && "bg-emerald-600/20 text-emerald-400 border-2 border-emerald-500",
                cell.status === "error" && "bg-red-900/40 text-red-400 border-2 border-red-500",
                cell.status === "blocked" && "bg-[#111] text-[#444] border border-[#222]",
                cell.status === "path" && "bg-indigo-600/20 text-indigo-400 border-2 border-indigo-500"
              )}
            >
              {cell.icon === "queen" ? "♛" : cell.icon === "rat" ? "🐀" : cell.value}
            </motion.div>
          ))
        ))}
      </div>

      {result !== undefined && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="absolute bottom-4 right-4 bg-[#282828] border border-[#363636] text-[#ffa116] px-4 py-2 rounded-lg shadow-md font-mono text-sm z-20"
        >
          <span className="font-semibold mr-2 text-[#eff2f6]">Result:</span>
          {Array.isArray(result) ? `[${result.join(", ")}]` : String(result)}
        </motion.div>
      )}
    </div>
  );
}
