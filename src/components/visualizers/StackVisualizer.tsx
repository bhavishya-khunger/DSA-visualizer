import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/utils/cn";

export interface StackElementData {
  value: string | number;
  isHighlighted?: boolean;
}

export interface StackVisualizerProps {
  stack: (string | number | StackElementData)[];
  label?: string;
}

export function StackVisualizer({ stack, label = "Stack" }: StackVisualizerProps) {
  return (
    <div className="flex flex-col items-center">
      <h3 className="text-[10px] font-semibold text-[#888] uppercase tracking-widest mb-2">{label}</h3>
      
      {/* U-Shape Structure */}
      <div className="relative flex flex-col-reverse items-center justify-start p-2 min-h-[250px] w-24 border-x-2 border-b-2 border-slate-600 rounded-b-lg bg-[#161616] overflow-hidden">
        
        {/* Open Top Indicator */}
        <div className="absolute top-1 left-1/2 -translate-x-1/2 text-slate-500 font-bold opacity-50 text-[10px]">&uarr; Top &darr;</div>

        <div className="flex flex-col-reverse gap-2 mt-4 w-full items-center">
          <AnimatePresence initial={false}>
            {stack.map((itemData, i) => {
              const isObj = typeof itemData === 'object' && itemData !== null;
              const value = isObj ? (itemData as StackElementData).value : itemData;
              const isHighlighted = isObj ? (itemData as StackElementData).isHighlighted : false;

              return (
                <motion.div
                  key={`${value}-${i}`}
                  initial={{ opacity: 0, y: -50, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -50, scale: 0.8 }}
                  layout
                  className={cn(
                    "flex items-center justify-center w-16 h-10 shrink-0 rounded text-sm font-bold font-mono shadow-sm",
                    isHighlighted ? "bg-[#ffa116] text-[#1c1a17] shadow-[0_0_10px_rgba(255,161,22,0.3)] border border-[#ffb347]" : "bg-[#2a2a2a] border border-[#333] text-[#ccc]"
                  )}
                >
                  {value}
                </motion.div>
              );
            })}
            {stack.length === 0 && (
              <div className="w-full h-full flex justify-center items-center text-[#555] text-xs italic opacity-50 mt-10">
                Empty
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
