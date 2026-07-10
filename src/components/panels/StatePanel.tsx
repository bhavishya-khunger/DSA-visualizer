import { motion } from "framer-motion";

interface StatePanelProps {
  state: Record<string, any>;
}

export function StatePanel({ state }: StatePanelProps) {
  // Extract primitive values and the "result" field to display in the state panel
  const displayableEntries = Object.entries(state).filter(([key, value]) => {
    if (key === "array" || key === "pointers" || key === "hashMap" || key === "stringArray" || key === "stackState") return false;
    return typeof value === "string" || typeof value === "number" || typeof value === "boolean" || key === "result";
  });

  return (
    <div className="bg-slate-900 text-slate-300 rounded-xl overflow-hidden shadow-lg border border-slate-800 flex flex-col mt-4">
      <div className="bg-slate-800/50 px-4 py-2 border-b border-slate-800 text-sm font-semibold tracking-wide text-slate-400">
        State
      </div>
      <div className="p-4 flex flex-col gap-2 font-mono text-sm max-h-48 overflow-y-auto">
        {displayableEntries.length === 0 && (
          <div className="text-slate-500 italic text-center">No variables</div>
        )}
        {displayableEntries.map(([key, value]) => (
          <div key={key} className="flex items-center justify-between py-1 border-b border-slate-800/50 last:border-0">
            <span className="text-indigo-400 font-medium">{key}</span>
            <motion.span 
              key={String(value)}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-slate-200 bg-slate-800 px-2 py-0.5 rounded"
            >
              {Array.isArray(value) ? `[${value.join(", ")}]` : String(value)}
            </motion.span>
          </div>
        ))}
      </div>
    </div>
  );
}
