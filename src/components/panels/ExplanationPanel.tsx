import { motion, AnimatePresence } from "framer-motion";

interface ExplanationPanelProps {
  explanation: string;
}

export function ExplanationPanel({ explanation }: ExplanationPanelProps) {
  return (
    <div className="bg-white dark:bg-[#1f1e1c] text-slate-800 dark:text-slate-300 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800 h-full flex items-center px-4 py-2">
      <div className="mr-3 text-indigo-500 dark:text-indigo-400">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
      </div>
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={explanation}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="text-sm md:text-base font-medium truncate"
          >
            {explanation}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
