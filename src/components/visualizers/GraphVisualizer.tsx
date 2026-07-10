import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { ReactNode } from "react";

export interface GraphNodeElement {
  id: string | number;
  value: string | number;
  x: number; // 0 to 100
  y: number; // 0 to 100
  status: "default" | "active" | "success" | "error";
  color?: string; // Optional specific Tailwind color class, e.g. "bg-red-500"
}

export interface GraphEdge {
  from: string | number;
  to: string | number;
  status: "default" | "active" | "visited";
  weight?: number;
  directed?: boolean;
}

export interface GraphVisualizerState {
  nodes: GraphNodeElement[];
  edges: GraphEdge[];
  result?: any;
}

interface GraphVisualizerProps {
  state: GraphVisualizerState;
  renderTopExtras?: ReactNode;
}

export function GraphVisualizer({ state, renderTopExtras }: GraphVisualizerProps) {
  const { nodes, edges, result } = state;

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
          <defs>
            <marker id="arrowhead-default" markerWidth="10" markerHeight="7" refX="25" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#475569" className="dark:fill-slate-700" />
            </marker>
            <marker id="arrowhead-active" markerWidth="10" markerHeight="7" refX="25" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#ffa116" />
            </marker>
            <marker id="arrowhead-visited" markerWidth="10" markerHeight="7" refX="25" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#34d399" className="dark:fill-emerald-500" />
            </marker>
          </defs>
          {edges.map((edge, idx) => {
            const fromNode = nodes.find(n => n.id === edge.from);
            const toNode = nodes.find(n => n.id === edge.to);
            if (!fromNode || !toNode) return null;

            const midX = (fromNode.x + toNode.x) / 2;
            const midY = (fromNode.y + toNode.y) / 2;

            const markerId = edge.status === "active" ? "url(#arrowhead-active)" :
                             edge.status === "visited" ? "url(#arrowhead-visited)" :
                             "url(#arrowhead-default)";

            return (
              <g key={`edge-${edge.from}-${edge.to}-${idx}`}>
                <motion.line
                  x1={`${fromNode.x}%`}
                  y1={`${fromNode.y}%`}
                  x2={`${toNode.x}%`}
                  y2={`${toNode.y}%`}
                  strokeWidth="2"
                  markerEnd={edge.directed ? markerId : undefined}
                  className={cn(
                    "transition-colors duration-300",
                    edge.status === "active" ? "stroke-[#ffa116]" :
                    edge.status === "visited" ? "stroke-emerald-400 dark:stroke-emerald-500" :
                    "stroke-slate-600 dark:stroke-slate-700"
                  )}
                />
                {edge.weight !== undefined && (
                  <text
                    x={`${midX}%`}
                    y={`${midY}%`}
                    dy="-8"
                    dx="-8"
                    className="text-xs font-mono font-bold fill-slate-800 dark:fill-slate-200"
                    textAnchor="middle"
                  >
                    {edge.weight}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Draw Nodes */}
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            layout
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full text-sm md:text-base font-bold font-mono transition-colors shadow-sm z-10",
              node.color ? `${node.color} text-white border-2 border-white/20` : (
                node.status === "default" ? "bg-[#1e1e1e] text-[#ccc] border border-[#333]" :
                node.status === "active" ? "bg-[#ffa116] text-[#1c1a17] shadow-[0_0_15px_rgba(255,161,22,0.5)] border border-[#ffb347]" :
                "bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)] border border-emerald-400"
              )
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
          className="absolute bottom-4 right-4 bg-emerald-100 dark:bg-emerald-900/40 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 px-4 py-2 rounded-lg shadow-md font-mono text-sm z-20"
        >
          <span className="font-semibold mr-2">Result:</span>
          {Array.isArray(result) ? `[${result.join(", ")}]` : String(result)}
        </motion.div>
      )}
    </div>
  );
}
