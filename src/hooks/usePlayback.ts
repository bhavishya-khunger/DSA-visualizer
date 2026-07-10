import { useState, useEffect, useCallback, useRef } from "react";
import { AlgorithmStep, PlaybackSpeed } from "../types";

export function usePlayback<T>(steps: AlgorithmStep<T>[]) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const stepForward = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, steps.length - 1));
  }, [steps.length]);

  const stepBackward = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const reset = useCallback(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  // Handle auto-playback
  useEffect(() => {
    if (isPlaying) {
      if (currentIndex >= steps.length - 1) {
        setIsPlaying(false);
        return;
      }
      
      const delay = 1000 / speed;
      timerRef.current = setTimeout(() => {
        stepForward();
      }, delay);
      
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }
  }, [isPlaying, currentIndex, steps.length, speed, stepForward]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default behaviors for our shortcuts if we are interacting with the visualizer
      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      } else if (e.code === "ArrowRight") {
        setIsPlaying(false);
        stepForward();
      } else if (e.code === "ArrowLeft") {
        setIsPlaying(false);
        stepBackward();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [togglePlay, stepForward, stepBackward]);

  return {
    currentIndex,
    currentStep: steps[currentIndex] || null,
    isPlaying,
    speed,
    setSpeed,
    stepForward,
    stepBackward,
    reset,
    togglePlay,
    progress: steps.length > 0 ? currentIndex / (steps.length - 1) : 0,
    isComplete: currentIndex === steps.length - 1
  };
}
