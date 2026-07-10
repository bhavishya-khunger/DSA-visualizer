import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { ReactNode } from "react";

export interface LinkedListNode {
  id: string | number;
  value: string | number;
  next?: string | number | null; // id of the next node
  status: "default" | "active" | "success" | "error" | "visited";
}

export interface LinkedListPointer {
  nodeId: string | number;
  label: string;
  color?: string; // e.g. "text-red-500"
}

export interface LinkedListState {
  nodes: LinkedListNode[];
  pointers?: LinkedListPointer[];
  result?: any;
}

interface LinkedListVisualizerProps {
  state: LinkedListState;
  renderTopExtras?: ReactNode;
}

export function LinkedListVisualizer({ state, renderTopExtras }: LinkedListVisualizerProps) {
  const { nodes, pointers = [], result } = state;

  // For a simple Linked List visualizer, we can layout nodes horizontally.
  // If there's a cycle, we can draw a curved SVG line back to the target node.
  // We'll calculate simple X positions assuming sequential layout, but order them by traversal if possible, 
  // or just layout in the order provided in the array.
  
  const nodeRadius = 24;
  const spacing = 80; // Distance between centers
  
  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 relative overflow-x-auto">
      {renderTopExtras && (
        <div className="absolute top-4 left-4 flex gap-4 z-20">
          {renderTopExtras}
        </div>
      )}

      <div className="relative flex items-center min-w-max h-48 py-12 px-8">
        
        {/* Draw Edges */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#888" />
            </marker>
          </defs>
          {nodes.map((node, i) => {
            if (node.next === undefined || node.next === null) return null;
            
            const nextIdx = nodes.findIndex(n => n.id === node.next);
            if (nextIdx === -1) return null;
            
            // Center of node i = padding + i*spacing + (spacing/2)
            const nodeCenterX = 32 + (i * spacing) + (spacing / 2);
            const nextCenterX = 32 + (nextIdx * spacing) + (spacing / 2);
            
            const startX = nodeCenterX + nodeRadius;
            const startY = 96; // Center of the 48px height div
            const endX = nextCenterX - nodeRadius - 2; // -2 to account for arrow marker width
            const endY = 96;

            if (nextIdx > i) {
              // Forward edge
              return (
                <line
                  key={`edge-${node.id}-${node.next}`}
                  x1={startX}
                  y1={startY}
                  x2={endX}
                  y2={endY}
                  stroke="#888"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
              );
            } else {
              // Backward edge (Cycle) - Rectangular path
              const bottomY = 96 + nodeRadius;
              const dropY = bottomY + 30 + (i - nextIdx) * 5; // offset slightly if multiple cycles (unlikely but safe)
              
              return (
                <path
                  key={`edge-cycle-${node.id}-${node.next}`}
                  d={`M ${nodeCenterX} ${bottomY} L ${nodeCenterX} ${dropY} L ${nextCenterX} ${dropY} L ${nextCenterX} ${bottomY + 2}`}
                  fill="none"
                  stroke="#ef4444" // red to highlight cycle
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  markerEnd="url(#arrowhead)"
                  className="animate-pulse"
                />
              );
            }
          })}
        </svg>

        {/* Draw Nodes */}
        {nodes.map((node, i) => (
          <div key={node.id} className="relative flex flex-col items-center" style={{ width: spacing, left: 0 }}>
            {/* Pointers above */}
            <div className="absolute -top-10 flex flex-col items-center justify-end h-8">
              {pointers.filter(p => p.nodeId === node.id).map((p, pIdx) => (
                <span key={pIdx} className={cn("text-xs font-bold font-mono tracking-tight", p.color || "text-[#ffa116]")}>
                  {p.label}↓
                </span>
              ))}
            </div>

            <motion.div
              layout
              className={cn(
                "flex items-center justify-center w-12 h-12 rounded-full text-base font-bold font-mono transition-colors shadow-sm z-10",
                node.status === "default" && "bg-[#1e1e1e] text-[#ccc] border border-[#333]",
                node.status === "visited" && "bg-[#282828] text-[#888] border border-[#444]",
                node.status === "active" && "bg-[#ffa116]/20 text-[#ffa116] border-2 border-[#ffa116] shadow-[0_0_15px_rgba(255,161,22,0.5)] scale-110",
                node.status === "success" && "bg-emerald-600/20 text-emerald-400 border-2 border-emerald-500",
                node.status === "error" && "bg-red-900/40 text-red-400 border-2 border-red-500"
              )}
            >
              {node.value}
            </motion.div>
          </div>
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
