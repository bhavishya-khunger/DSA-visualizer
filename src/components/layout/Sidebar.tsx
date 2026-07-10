"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { problems } from "@/algorithms";
import { ProblemCategory, ProblemDefinition } from "@/types";
import { cn } from "@/utils/cn";
import { useState } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Sidebar() {
  const pathname = usePathname();
  const activeSlug = pathname.split("/").pop();

  // Group problems by category
  const groupedProblems = Object.entries(problems).reduce((acc, [slug, problem]) => {
    const category = problem.category;
    if (!acc[category]) acc[category] = [];
    acc[category].push({ slug, ...problem });
    return acc;
  }, {} as Record<ProblemCategory, (ProblemDefinition & { slug: string })[]>);

  const categories = Object.keys(groupedProblems) as ProblemCategory[];

  // State to manage expanded sections
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    categories.reduce((acc, cat) => ({ ...acc, [cat]: true }), {})
  );

  const toggleCategory = (cat: string) => {
    setExpanded(prev => ({ ...prev, [cat]: !prev[cat] }));
  };

  return (
    <div className="w-[280px] h-screen bg-[#1a1a1a] border-r border-[#282828] flex flex-col shrink-0 overflow-y-auto hidden md:flex text-[#eff2f6] font-sans">
      
      {/* Top Header */}
      <div className="p-5 flex flex-col gap-4 sticky top-0 bg-[#1a1a1a] z-10 border-b border-[#282828]">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-tight transition-colors">
          <span className="text-[#eff2f6]">DSA</span> <span className="text-[#ffa116]">Visualizer</span>
        </Link>
      </div>
      
      {/* Categories List */}
      <div className="p-3 flex flex-col gap-1 pb-20">
        {categories.map(category => {
          const isExpanded = expanded[category];
          const problemsInCategory = groupedProblems[category];
          
          return (
            <div key={category} className="mb-2">
              <button 
                onClick={() => toggleCategory(category)}
                className="w-full flex items-center gap-2 text-left py-2 px-2 hover:bg-[#282828] rounded-lg transition-colors group"
              >
                <span className="text-[#8c8c8c] group-hover:text-[#eff2f6] transition-colors">
                  {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </span>
                <h3 className="text-[15px] font-semibold text-[#eff2f6] tracking-wide">
                  {category} <span className="text-xs text-[#8c8c8c] font-normal ml-1">({problemsInCategory.length})</span>
                </h3>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col space-y-0.5 mt-1 ml-4 border-l border-[#282828] pl-2">
                      {problemsInCategory.map(problem => {
                        const isActive = activeSlug === problem.slug;
                        return (
                          <Link
                            key={problem.slug}
                            href={`/problems/${problem.slug}`}
                            className={cn(
                              "px-3 py-2 rounded-md text-sm transition-all flex flex-col gap-0.5",
                              isActive 
                                ? "bg-[#363636] text-[#ffa116] shadow-sm font-medium" 
                                : "text-[#8c8c8c] hover:text-[#eff2f6] hover:bg-[#282828] border border-transparent"
                            )}
                          >
                            <span>{problem.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
