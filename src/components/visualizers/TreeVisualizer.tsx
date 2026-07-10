import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { ReactNode } from "react";

export interface TreeNodeElement {
  id: string | number;
  value: string | number;
  x: number; // 0 to 100 relative percentage
  y: number; // 0 to 100 relative percentage
  status: "default" | "active" | "success" | "error";
  childrenIds?: (string | number)[];
}

export interface TreeVisualizerState {
  nodes: TreeNodeElement[];
  result?: any;
}

interface TreeVisualizerProps {
  state: TreeVisualizerState;
  renderTopExtras?: ReactNode;
}

export function TreeVisualizer({ state, renderTopExtras }: TreeVisualizerProps) {
  const { nodes, result } = state;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 relative">
      {renderTopExtras && (
        <div className="absolute top-4 left-4 flex gap-4 z-20">
          {renderTopExtras}
        </div>
      )}

      <div className="relative w-full max-w-xl aspect-square max-h-[400px]">
        {/* Draw Edges */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
          {nodes.map((node) => {
            const children = [];
            if (node.childrenIds) {
              for (const childId of node.childrenIds) {
                const childNode = nodes.find(n => n.id === childId);
                if (childNode) children.push(childNode);
              }
            }

            return children.map((child) => (
              <motion.line
                key={`edge-${node.id}-${child.id}`}
                x1={`${node.x}%`}
                y1={`${node.y}%`}
                x2={`${child.x}%`}
                y2={`${child.y}%`}
                strokeWidth="2"
                className={cn(
                  "transition-colors duration-300",
                  child.status === "active" || child.status === "success" 
                    ? "stroke-[#ffa116]" 
                    : "stroke-slate-600 dark:stroke-slate-700"
                )}
              />
            ));
          })}
        </svg>

        {/* Draw Nodes */}
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            layout
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full text-sm md:text-base font-bold font-mono transition-colors shadow-sm z-10",
              node.status === "default" && "bg-[#1e1e1e] text-[#ccc] border border-[#333]",
              node.status === "active" && "bg-[#ffa116] text-[#1c1a17] shadow-[0_0_15px_rgba(255,161,22,0.5)] border border-[#ffb347]",
              node.status === "success" && "bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)] border border-emerald-400"
            )}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            {node.value}
          </motion.div>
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
