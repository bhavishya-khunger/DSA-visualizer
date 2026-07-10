import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/utils/cn";

export interface QueueElementData {
  value: string | number;
  isPopped?: boolean;
  isHighlighted?: boolean;
}

export interface QueueVisualizerProps {
  queue: (string | number | QueueElementData)[];
  label?: string;
}

export function QueueVisualizer({ queue, label = "Queue" }: QueueVisualizerProps) {
  return (
    <div className="flex flex-col items-center max-w-full">
      <h3 className="text-[10px] font-semibold text-[#888] uppercase tracking-widest mb-2">{label}</h3>
      
      {/* Pipe Structure */}
      <div className="relative flex items-center p-2 min-w-[200px] h-14 border-y-2 border-slate-600 bg-[#161616] overflow-hidden overflow-x-auto custom-scrollbar">
        
        {/* Out arrow */}
        <div className="absolute left-1 top-1/2 -translate-y-1/2 text-slate-500 font-bold opacity-50">&larr; Out</div>
        
        {/* In arrow */}
        <div className="absolute right-1 top-1/2 -translate-y-1/2 text-slate-500 font-bold opacity-50">In &larr;</div>

        <div className="flex gap-2 mx-12">
            {queue.map((itemData, i) => {
              const isObj = typeof itemData === 'object' && itemData !== null;
              const value = isObj ? (itemData as QueueElementData).value : itemData;
              const isPopped = isObj ? (itemData as QueueElementData).isPopped : false;
              const isHighlighted = isObj ? (itemData as QueueElementData).isHighlighted : false;
              
              return (
                <div
                  key={`${value}-${i}`}
                  className={cn(
                    "flex items-center justify-center w-10 h-10 shrink-0 rounded text-sm font-bold font-mono shadow-sm relative transition-all duration-300",
                    isPopped 
                      ? "bg-[#222] text-[#555] border border-[#333] opacity-60"
                      : isHighlighted
                        ? "bg-[#ffa116] text-[#1c1a17] shadow-[0_0_10px_rgba(255,161,22,0.3)] border border-[#ffb347]" 
                        : "bg-[#2a2a2a] border border-[#333] text-[#ccc]"
                  )}
                >
                  {value}
                  {isPopped && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-12 h-[2px] bg-rose-500/70 rotate-45 rounded-full" />
                    </div>
                  )}
                </div>
              );
            })}
            {queue.length === 0 && (
              <div className="w-full flex justify-center items-center text-[#555] text-xs italic opacity-50 min-w-[100px]">
                Empty
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
