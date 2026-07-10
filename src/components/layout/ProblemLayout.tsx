import { ReactNode, useState } from "react";
import Link from "next/link";
import { ProblemDefinition } from "@/types";
import { cn } from "@/utils/cn";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, ChevronDown, ChevronUp, PlayCircle } from "lucide-react";

interface ProblemLayoutProps {
  problem: ProblemDefinition;
  activeApproachId: string;
  onApproachChange: (id: string) => void;
  visualizer: ReactNode;
  pseudocode: ReactNode;
  explanation: ReactNode;
  controls: ReactNode;
  onCustomInputSubmit?: (input: string) => void;
}

export function ProblemLayout({
  problem,
  activeApproachId,
  onApproachChange,
  visualizer,
  pseudocode,
  explanation,
  controls,
  onCustomInputSubmit
}: ProblemLayoutProps) {
  const [isDescOpen, setIsDescOpen] = useState(false);
  const [customInput, setCustomInput] = useState("");
  const [isInputOpen, setIsInputOpen] = useState(false);

  // Panes State
  const [isRightExpanded, setIsRightExpanded] = useState(true);
  const [isBottomExpanded, setIsBottomExpanded] = useState(true);

  const handleCustomInput = () => {
    if (onCustomInputSubmit && customInput.trim()) {
      onCustomInputSubmit(customInput);
      setIsInputOpen(false);
    }
  };

  const activeApproach = problem.approaches.find(a => a.id === activeApproachId);

  return (
    <div className="h-full flex flex-col font-sans overflow-hidden bg-[#1a1a1a] text-[#eff2f6]">
      
      {/* Header */}
      <header className="shrink-0 flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#363636] p-4 md:p-6 bg-[#282828]">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#eff2f6]">
              {problem.title}
            </h1>
            <span className={cn(
              "px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider",
              problem.difficulty === "EASY" ? "bg-emerald-900/40 text-emerald-400 border border-emerald-800" :
              problem.difficulty === "MEDIUM" ? "bg-amber-900/40 text-amber-400 border border-amber-800" :
              "bg-rose-900/40 text-rose-400 border border-rose-800"
            )}>
              {problem.difficulty}
            </span>
            {problem.leetcodeUrl && (
              <a href={problem.leetcodeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs font-medium bg-[#363636] text-[#8c8c8c] px-2 py-1 rounded border border-[#444] hover:bg-[#444] hover:text-[#eff2f6] transition-colors">
                LeetCode ↗
              </a>
            )}
            
            <button 
              onClick={() => setIsDescOpen(!isDescOpen)}
              className="text-xs font-medium bg-[#363636] text-[#8c8c8c] px-2 py-1 rounded border border-[#444] hover:bg-[#444] hover:text-[#eff2f6] transition-colors ml-auto"
            >
              {isDescOpen ? "Hide Details" : "Show Details"}
            </button>
          </div>
          
          <AnimatePresence>
            {isDescOpen && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <p className="text-sm text-[#9e9e9e] max-w-3xl mb-4 leading-relaxed mt-2">
                  {problem.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Approaches Tabs */}
          <div className="flex items-center gap-4 mt-2 border-b border-[#363636] pb-1">
            {problem.approaches.map((approach) => (
              <button
                key={approach.id}
                onClick={() => onApproachChange(approach.id)}
                className={cn(
                  "text-sm font-medium transition-colors relative pb-1",
                  activeApproachId === approach.id
                    ? "text-[#fff]"
                    : "text-[#8c8c8c] hover:text-[#eff2f6]"
                )}
              >
                {approach.title}
                {activeApproachId === approach.id && (
                  <motion.div layoutId="approach-tab" className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#ffa116]" />
                )}
              </button>
            ))}
          </div>
        </div>
        
        {/* Right side info (Complexity & Custom Input) */}
        <div className="flex flex-col items-end gap-2">
          {activeApproach && (
            <div className="flex items-center gap-4 text-xs font-mono text-[#9e9e9e] bg-[#1a1a1a] px-3 py-1.5 rounded-md border border-[#363636]">
              <div><span className="text-[#8c8c8c]">time</span> {activeApproach.timeComplexity}</div>
              <div><span className="text-[#8c8c8c]">space</span> {activeApproach.spaceComplexity}</div>
            </div>
          )}
          
          {onCustomInputSubmit && (
            <div className="relative">
              <button 
                onClick={() => setIsInputOpen(!isInputOpen)}
                className="text-xs font-medium bg-[#363636] text-[#eff2f6] px-3 py-1.5 rounded-md border border-[#444] hover:bg-[#444] transition-colors shadow-sm"
              >
                Practice (Custom Input)
              </button>
              
              <AnimatePresence>
                {isInputOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 top-full mt-2 w-64 p-3 bg-[#282828] border border-[#363636] rounded-lg shadow-2xl z-50"
                  >
                    <p className="text-xs text-[#9e9e9e] mb-2">Enter input as JSON (e.g. <code>[1,2,3]</code>)</p>
                    <textarea 
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      className="w-full bg-[#1a1a1a] border border-[#363636] rounded p-2 text-sm text-[#eff2f6] font-mono focus:outline-none focus:border-[#ffa116] mb-2 h-20"
                      placeholder='{"nums": [1,2,3]}'
                    />
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setIsInputOpen(false)} className="px-2 py-1 text-xs text-[#9e9e9e] hover:text-[#eff2f6]">Cancel</button>
                      <button onClick={handleCustomInput} className="px-2 py-1 text-xs bg-[#ffa116] text-[#1a1a1a] font-semibold rounded hover:bg-[#e89012]">Apply</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </header>

      {/* Main Layout Area */}
      <div className="flex-1 flex overflow-hidden min-h-0 bg-[#1a1a1a]">
        
        {/* Left/Center Column (Visualizer & Playback) */}
        <div className="flex-1 flex flex-col min-w-0 h-full relative">
          
          {/* Visualizer */}
          <div className="flex-1 relative overflow-hidden flex flex-col p-4">
            <div className="w-full h-full flex items-center justify-center">
              {visualizer}
            </div>
          </div>

          {/* Collapsible Playback/Explanation Bottom Panel */}
          <div className="shrink-0 flex flex-col border-t border-[#363636] bg-[#282828]">
            {/* Toggle Tab */}
            <div className="w-full flex justify-end px-4">
              <button 
                onClick={() => setIsBottomExpanded(!isBottomExpanded)}
                className="bg-[#363636] hover:bg-[#444] text-[#8c8c8c] px-3 py-1 rounded-t-md text-[10px] uppercase font-bold tracking-widest flex items-center gap-1 -translate-y-full absolute right-4 transition-colors"
              >
                {isBottomExpanded ? <><ChevronDown size={14}/> Hide Controls</> : <><ChevronUp size={14}/> Show Controls</>}
              </button>
            </div>
            
            <AnimatePresence initial={false}>
              {isBottomExpanded && (
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 flex flex-col gap-3">
                    <div className="h-10 shrink-0 text-center">
                      {explanation}
                    </div>
                    {controls}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column (Code & State) */}
        <div className={cn(
          "flex flex-col border-l border-[#363636] bg-[#282828] transition-all duration-300 relative",
          isRightExpanded ? "w-80 lg:w-[400px]" : "w-0 border-l-0"
        )}>
          {/* Toggle Tab for Right Panel */}
          <button 
            onClick={() => setIsRightExpanded(!isRightExpanded)}
            className="absolute top-1/2 -translate-y-1/2 -left-6 w-6 h-12 bg-[#363636] hover:bg-[#444] rounded-l-md flex items-center justify-center text-[#8c8c8c] border border-r-0 border-[#363636] z-10 transition-colors"
          >
            {isRightExpanded ? <ChevronRight size={16}/> : <ChevronLeft size={16}/>}
          </button>

          <div className="w-full h-full flex flex-col overflow-hidden whitespace-nowrap">
            {/* Code */}
            <div className="flex-1 overflow-hidden p-4 border-b border-[#363636] flex flex-col">
              <h3 className="text-xs font-semibold text-[#8c8c8c] uppercase tracking-widest mb-3">Pseudocode</h3>
              <div className="flex-1 overflow-hidden bg-[#1e1e1e] rounded-lg border border-[#363636]">
                {pseudocode}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
