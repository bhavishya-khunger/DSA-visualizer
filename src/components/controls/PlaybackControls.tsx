import { PlaybackSpeed } from "@/types";
import { cn } from "@/utils/cn";

interface PlaybackControlsProps {
  isPlaying: boolean;
  progress: number;
  speed: PlaybackSpeed;
  onPlayPause: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onReset: () => void;
  onSpeedChange: (speed: PlaybackSpeed) => void;
  isComplete: boolean;
}

export function PlaybackControls({
  isPlaying,
  progress,
  speed,
  onPlayPause,
  onStepForward,
  onStepBackward,
  onReset,
  onSpeedChange,
  isComplete
}: PlaybackControlsProps) {
  const speeds: PlaybackSpeed[] = [0.25, 0.5, 1, 2, 4];

  return (
    <div className="flex flex-col gap-4 bg-[#282828] p-4 rounded-xl shadow-sm border border-[#363636]">
      
      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-[#1a1a1a] rounded-full overflow-hidden">
        <div 
          className="h-full bg-[#ffa116] transition-all duration-300 ease-linear"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="p-2 rounded-lg text-[#8c8c8c] hover:bg-[#363636] hover:text-[#eff2f6] transition-colors"
            title="Reset"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
          </button>
          <button
            onClick={onStepBackward}
            className="p-2 rounded-lg text-[#8c8c8c] hover:bg-[#363636] hover:text-[#eff2f6] transition-colors"
            title="Step Backward (Left Arrow)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg>
          </button>
          
          <button
            onClick={onPlayPause}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-[#ffa116] hover:bg-[#e89012] text-[#1a1a1a] transition-colors shadow-sm"
            title={isPlaying ? "Pause (Space)" : "Play (Space)"}
          >
            {isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            ) : isComplete ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="ml-1"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            )}
          </button>

          <button
            onClick={onStepForward}
            className="p-2 rounded-lg text-[#8c8c8c] hover:bg-[#363636] hover:text-[#eff2f6] transition-colors"
            title="Step Forward (Right Arrow)"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>
          </button>
        </div>

        {/* Speed Controls */}
        <div className="flex items-center gap-1 bg-[#1a1a1a] p-1 rounded-lg">
          {speeds.map((s) => (
            <button
              key={s}
              onClick={() => onSpeedChange(s)}
              className={cn(
                "px-3 py-1.5 text-xs font-semibold rounded-md transition-colors",
                speed === s 
                  ? "bg-[#363636] text-[#ffa116] shadow-sm" 
                  : "text-[#8c8c8c] hover:text-[#eff2f6]"
              )}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
