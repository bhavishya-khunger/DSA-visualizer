"use client";

import { useMemo, useState, useEffect } from "react";
import { usePlayback } from "@/hooks/usePlayback";
import { ProblemLayout } from "@/components/layout/ProblemLayout";
import { PlaybackControls } from "@/components/controls/PlaybackControls";
import { PseudocodePanel } from "@/components/panels/PseudocodePanel";
import { ExplanationPanel } from "@/components/panels/ExplanationPanel";
import { TwoSumVisualizer } from "@/components/visualizers/TwoSumVisualizer";
import { BinarySearchVisualizer } from "@/components/visualizers/BinarySearchVisualizer";
import { ValidParenthesesVisualizer } from "@/components/visualizers/ValidParenthesesVisualizer";
import { MaxSubarrayVisualizer } from "@/components/visualizers/MaxSubarrayVisualizer";
import { ContainerWaterVisualizer } from "@/components/visualizers/ContainerWaterVisualizer";
import { MaxDepthVisualizer } from "@/components/visualizers/MaxDepthVisualizer";
import { BfsVisualizer } from "@/components/visualizers/BfsVisualizer";
import { ClimbingStairsVisualizer } from "@/components/visualizers/ClimbingStairsVisualizer";
import { GridVisualizer } from "@/components/visualizers/GridVisualizer";
import { LinkedListVisualizer } from "@/components/visualizers/LinkedListVisualizer";
import { GraphVisualizer } from "@/components/visualizers/GraphVisualizer";
import { TreeVisualizer } from "@/components/visualizers/TreeVisualizer";
import { problems, ProblemSlug } from "@/algorithms";

interface ProblemClientProps {
  slug: string;
}

export function ProblemClient({ slug }: ProblemClientProps) {
  const problem = problems[slug as ProblemSlug];
  
  const hasMultipleApproaches = problem.approaches.length > 1;
  const approaches = useMemo(() => {
    if (!hasMultipleApproaches) return problem.approaches;
    return [
      {
        id: "composite-all",
        title: "Brute + Optimized",
        timeComplexity: "Varies",
        spaceComplexity: "Varies",
        pseudocode: [], 
        generateSteps: () => [] 
      } as any,
      ...problem.approaches
    ];
  }, [problem.approaches, hasMultipleApproaches]);

  const [activeApproachId, setActiveApproachId] = useState<string>(
    hasMultipleApproaches ? "composite-all" : problem.approaches[0].id
  );
  const [compositeIndex, setCompositeIndex] = useState<number>(0);
  const [showSequenceModal, setShowSequenceModal] = useState(false);

  const [customInputStr, setCustomInputStr] = useState<string>("");
  
  const activeApproach = useMemo(() => {
    return approaches.find(a => a.id === activeApproachId) || approaches[0];
  }, [approaches, activeApproachId]);

  const actualApproach = useMemo(() => {
    if (activeApproachId === "composite-all") {
      return problem.approaches[compositeIndex] || problem.approaches[0];
    }
    return activeApproach;
  }, [activeApproachId, compositeIndex, problem.approaches, activeApproach]);

  // Try to parse custom input, fallback to default
  const inputToUse = useMemo(() => {
    if (!customInputStr) return problem.defaultInput;
    try {
      const parsed = JSON.parse(customInputStr);
      // Basic validation could go here
      return parsed;
    } catch (e) {
      console.error("Invalid custom input format", e);
      return problem.defaultInput;
    }
  }, [customInputStr, problem.defaultInput]);

  // Generate steps once on mount or when approach/input changes
  const steps = useMemo(() => {
    try {
      return (actualApproach as any).generateSteps(inputToUse);
    } catch (e) {
      console.error("Error generating steps with custom input", e);
      return (actualApproach as any).generateSteps(problem.defaultInput);
    }
  }, [actualApproach, inputToUse, problem.defaultInput]);
  
  const playback = usePlayback(steps);
  const currentStep = playback.currentStep || steps[0];

  // Reset playback when switching approaches or custom input changes
  useEffect(() => {
    playback.reset();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeApproachId, customInputStr, compositeIndex]);

  // Sequence Modal logic
  useEffect(() => {
    if (playback.isComplete && activeApproachId === "composite-all") {
      if (compositeIndex < problem.approaches.length - 1) {
        setShowSequenceModal(true);
      }
    }
  }, [playback.isComplete, activeApproachId, compositeIndex, problem.approaches.length]);

  const handleNextApproach = () => {
    setCompositeIndex(prev => prev + 1);
    setShowSequenceModal(false);
  };

  const handleCustomInput = (input: string) => {
    setCustomInputStr(input);
  };

  const finalResultDisplay = useMemo(() => {
    if (!playback.isComplete) return null;
    const state = currentStep.state as any;
    if (state.result !== undefined) return JSON.stringify(state.result);
    if (state.isValid !== undefined) return JSON.stringify(state.isValid);
    if (state.maxArea !== undefined) return state.maxArea;
    if (state.maxSum !== undefined) return state.maxSum;
    if (state.maxDepth !== undefined) return state.maxDepth;
    return null;
  }, [playback.isComplete, currentStep.state]);

  const renderVisualizer = () => {
    const topExtras = renderStateViewer();
    const wrappedTopExtras = topExtras ? (
      <div className="absolute top-4 right-4 z-50 bg-[#1e1e1e]/90 backdrop-blur-sm border border-[#333] rounded-lg p-3 shadow-lg min-w-[200px]">
        <div className="text-[10px] font-bold text-[#888] uppercase tracking-wider mb-2 border-b border-[#333] pb-1">State Variables</div>
        {topExtras}
      </div>
    ) : null;

    let visualizerContent;
    switch (problem.id) {
      case "two-sum":
        visualizerContent = <TwoSumVisualizer state={currentStep.state as any} />;
        break;
      case "three-sum":
      case "four-sum":
      case "binary-search":
        visualizerContent = <BinarySearchVisualizer state={currentStep.state as any} />;
        break;
      case "container-with-most-water":
        visualizerContent = <ContainerWaterVisualizer state={currentStep.state as any} />;
        break;
      case "valid-parentheses":
        visualizerContent = <ValidParenthesesVisualizer state={currentStep.state as any} />;
        break;
      case "maximum-subarray":
        visualizerContent = <MaxSubarrayVisualizer state={currentStep.state as any} />;
        break;
      case "maximum-depth-of-binary-tree":
        visualizerContent = <MaxDepthVisualizer state={currentStep.state as any} />;
        break;
      case "breadth-first-search":
        visualizerContent = <BfsVisualizer state={currentStep.state as any} />;
        break;
      case "climbing-stairs":
        visualizerContent = <ClimbingStairsVisualizer state={currentStep.state as any} />;
        break;
      case "sudoku-solver":
      case "n-queens":
      case "rat-in-a-maze":
        visualizerContent = <GridVisualizer state={currentStep.state as any} />;
        break;
      case "aggressive-cows":
        visualizerContent = <BinarySearchVisualizer state={currentStep.state as any} />;
        break;
      case "linked-list-cycle":
        visualizerContent = <LinkedListVisualizer state={currentStep.state as any} />;
        break;
      case "network-delay-time":
      case "m-coloring-problem":
        visualizerContent = <GraphVisualizer state={currentStep.state as any} />;
        break;
      case "search-suggestion-system":
      case "construct-binary-tree-from-preorder-and-postorder-traversal":
        visualizerContent = <TreeVisualizer state={currentStep.state as any} />;
        break;
      default:
        visualizerContent = <div>Visualizer not found for this problem.</div>;
    }

    return (
      <div className="relative w-full h-full">
        {wrappedTopExtras}
        {visualizerContent}
      </div>
    );
  };

  const renderStateViewer = () => {
    switch (problem.id) {
      case "two-sum":
        return (
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">target</span>
              <span className="text-[#fff]">{(currentStep.state as any).target}</span>
            </div>
            {(currentStep.state as any).complement !== undefined && (
              <div className="flex justify-between border-b border-[#222] pb-1">
                <span className="text-[#888]">complement</span>
                <span className="text-[#fff]">{(currentStep.state as any).complement}</span>
              </div>
            )}
            {(currentStep.state as any).hashMap && (
              <div className="mt-2">
                <div className="text-[#888] mb-1">hashMap</div>
                {Object.entries((currentStep.state as any).hashMap).map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs pl-2 border-l border-[#333] ml-1 mb-1">
                    <span className="text-[#aaa]">key: {k}</span>
                    <span className="text-[#4ade80]">val: {v as number}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case "maximum-subarray":
        return (
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">currSum</span>
              <span className="text-[#fff]">{(currentStep.state as any).currentSum ?? "-"}</span>
            </div>
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">maxSum</span>
              <span className="text-[#fff]">{(currentStep.state as any).maxSum ?? "-"}</span>
            </div>
          </div>
        );
      case "maximum-depth-of-binary-tree":
        return (
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">currDepth</span>
              <span className="text-[#fff]">{(currentStep.state as any).currentDepth ?? "-"}</span>
            </div>
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">maxDepth</span>
              <span className="text-[#fff]">{(currentStep.state as any).maxDepth ?? "-"}</span>
            </div>
          </div>
        );
      case "container-with-most-water":
        return (
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">currArea</span>
              <span className="text-[#fff]">{(currentStep.state as any).currentArea ?? "-"}</span>
            </div>
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">maxArea</span>
              <span className="text-[#fff]">{(currentStep.state as any).maxArea ?? "-"}</span>
            </div>
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">left</span>
              <span className="text-[#fff]">{(currentStep.state as any).left ?? "-"}</span>
            </div>
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">right</span>
              <span className="text-[#fff]">{(currentStep.state as any).right ?? "-"}</span>
            </div>
          </div>
        );
      case "aggressive-cows":
        return (
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">low</span>
              <span className="text-[#fff]">{(currentStep.state as any).low ?? "-"}</span>
            </div>
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">high</span>
              <span className="text-[#fff]">{(currentStep.state as any).high ?? "-"}</span>
            </div>
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">mid (dist)</span>
              <span className="text-[#fff]">{(currentStep.state as any).mid ?? "-"}</span>
            </div>
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">cowsPlaced</span>
              <span className="text-[#fff]">{(currentStep.state as any).cowsPlaced ?? "-"}/{(currentStep.state as any).cowsNeeded ?? "-"}</span>
            </div>
          </div>
        );
      case "construct-binary-tree-from-preorder-and-postorder-traversal":
        return (
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="text-[#888] font-bold text-xs uppercase mb-1">Data Given:</div>
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">preorder</span>
              <span className="text-[#fff]">{(currentStep.state as any).preorder?.join(", ")}</span>
            </div>
            <div className="flex justify-between border-b border-[#222] pb-1 mb-2">
              <span className="text-[#888]">postorder</span>
              <span className="text-[#fff]">{(currentStep.state as any).postorder?.join(", ")}</span>
            </div>
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">preIdx</span>
              <span className="text-emerald-400">{(currentStep.state as any).preIdx ?? "-"}</span>
            </div>
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">postIdx</span>
              <span className="text-indigo-400">{(currentStep.state as any).postIdx ?? "-"}</span>
            </div>
          </div>
        );
      case "n-queens":
        return (
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">solutionsFound</span>
              <span className="text-emerald-400 font-bold">{(currentStep.state as any).solutionsFound ?? 0}</span>
            </div>
          </div>
        );
      case "rat-in-a-maze":
        return (
          <div className="flex flex-col gap-2 font-mono text-sm">
            <div className="flex justify-between border-b border-[#222] pb-1">
              <span className="text-[#888]">currentPath</span>
              <span className="text-[#ffa116]">"{(currentStep.state as any).currentPath ?? ""}"</span>
            </div>
            <div className="flex flex-col gap-1 pt-2">
              <span className="text-[#888]">Found Paths:</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {((currentStep.state as any).paths || []).map((p: string, i: number) => (
                  <span key={i} className="text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">
                    {p}
                  </span>
                ))}
                {((currentStep.state as any).paths || []).length === 0 && (
                  <span className="text-[#555] italic">None yet</span>
                )}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <ProblemLayout
      problem={{...problem, approaches}}
      activeApproachId={activeApproachId}
      onApproachChange={(id) => {
        setActiveApproachId(id);
        if (id === "composite-all") setCompositeIndex(0);
      }}
      onCustomInputSubmit={handleCustomInput}
      visualizer={
        <>
          {renderVisualizer()}
          
          {/* Final Result Overlay */}
          {playback.isComplete && finalResultDisplay !== null && !showSequenceModal && (
            <div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none bg-black/40 backdrop-blur-[2px] animate-in fade-in duration-500">
              <div className="bg-[#1a1a1a] border border-[#363636] p-8 rounded-2xl shadow-2xl flex flex-col items-center transform scale-110 pointer-events-auto">
                <span className="text-[#8c8c8c] uppercase tracking-widest text-xs font-bold mb-2">Final Result</span>
                <span className="text-5xl font-black text-[#ffa116] drop-shadow-[0_0_15px_rgba(255,161,22,0.5)] font-mono">
                  {finalResultDisplay}
                </span>
              </div>
            </div>
          )}

          {/* Sequence Modal */}
          {showSequenceModal && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
              <div className="bg-[#282828] border border-[#363636] p-6 rounded-xl shadow-2xl max-w-sm w-full mx-4 flex flex-col items-center text-center">
                <h3 className="text-xl font-bold text-[#eff2f6] mb-2">Approach Finished</h3>
                <p className="text-[#9e9e9e] text-sm mb-6">
                  You've seen the <strong className="text-[#ffa116]">{problem.approaches[compositeIndex].title}</strong>. Ready to see the next approach?
                </p>
                <div className="flex gap-3 w-full">
                  <button 
                    onClick={() => {
                      setShowSequenceModal(false);
                      setActiveApproachId(problem.approaches[compositeIndex].id); // Exit sequence
                    }}
                    className="flex-1 px-4 py-2 bg-[#363636] hover:bg-[#444] text-[#eff2f6] rounded-lg transition-colors font-semibold text-sm"
                  >
                    Stay Here
                  </button>
                  <button 
                    onClick={handleNextApproach}
                    className="flex-1 px-4 py-2 bg-[#ffa116] hover:bg-[#e89012] text-[#1a1a1a] rounded-lg transition-colors font-bold text-sm"
                  >
                    Next Approach
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      }
      pseudocode={
        <PseudocodePanel 
          code={actualApproach.pseudocode} 
          activeLines={currentStep.activeLines} 
        />
      }
      explanation={
        <ExplanationPanel 
          explanation={currentStep.explanation} 
        />
      }
      controls={
        <PlaybackControls
          isPlaying={playback.isPlaying}
          progress={playback.progress}
          speed={playback.speed}
          onPlayPause={playback.togglePlay}
          onStepForward={playback.stepForward}
          onStepBackward={playback.stepBackward}
          onReset={playback.reset}
          onSpeedChange={playback.setSpeed}
          isComplete={playback.isComplete}
        />
      }
    />
  );
}
