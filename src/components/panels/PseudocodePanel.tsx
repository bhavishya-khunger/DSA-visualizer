import { cn } from "@/utils/cn";

interface PseudocodePanelProps {
  code: string[];
  activeLines: number[];
}

export function PseudocodePanel({ code, activeLines }: PseudocodePanelProps) {
  return (
    <div className="bg-[#1e1e1e] text-[#eff2f6] rounded-xl overflow-hidden shadow-lg flex flex-col h-full h-full">
      <div className="bg-[#282828] px-4 py-2 border-b border-[#363636] text-sm font-semibold tracking-wide text-[#9e9e9e]">
        Pseudocode
      </div>
      <div className="p-4 font-mono text-sm leading-relaxed overflow-y-auto flex-1">
        {code.map((line, index) => {
          const isActive = activeLines.includes(index);
          return (
            <div
              key={index}
              className={cn(
                "px-2 py-0.5 rounded transition-colors duration-200",
                isActive 
                  ? "bg-[#ffa116]/10 text-[#ffa116] border-l-2 border-[#ffa116]" 
                  : "border-l-2 border-transparent hover:bg-[#282828]"
              )}
            >
              <span className="inline-block w-6 text-[#666] select-none text-right mr-3 text-xs">
                {index + 1}
              </span>
              <span className="whitespace-pre">{line}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
