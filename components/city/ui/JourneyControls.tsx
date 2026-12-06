"use client";

import {
  Compass,
  Home,
  Navigation,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
} from "lucide-react";
import { JOURNEY_STOPS } from "@/lib/cityData";
import { useJourneyStore } from "@/hooks/useJourneyStore";

export function JourneyControls() {
  const phase = useJourneyStore((s) => s.phase);
  const mode = useJourneyStore((s) => s.mode);
  const currentStopIndex = useJourneyStore((s) => s.currentStopIndex);
  const startJourney = useJourneyStore((s) => s.startJourney);
  const pauseJourney = useJourneyStore((s) => s.pauseJourney);
  const resumeJourney = useJourneyStore((s) => s.resumeJourney);
  const nextStop = useJourneyStore((s) => s.nextStop);
  const prevStop = useJourneyStore((s) => s.prevStop);
  const replayJourney = useJourneyStore((s) => s.replayJourney);
  const restartFromBeginning = useJourneyStore((s) => s.restartFromBeginning);
  const setMode = useJourneyStore((s) => s.setMode);

  if (phase === "intro") return null;

  const isPaused = phase === "paused";
  const isCompleted = phase === "completed";

  return (
    <div className="pointer-events-none fixed bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-6 z-30 flex items-center justify-between gap-2">
      {/* Bottom-Left Motto Pill (matching reference UI) */}
      <div className="pointer-events-auto hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-sky-400/20 bg-[#091126]/85 backdrop-blur-xl shadow-lg text-xs font-medium text-slate-300">
        <span className="w-6 h-6 rounded-full bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300">
          <Sparkles size={12} />
        </span>
        <span>Explore • Learn • Connect</span>
      </div>

      {/* Bottom-Right Playback & Progress Bar */}
      <div className="pointer-events-auto ml-auto flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-2xl border border-sky-400/25 bg-[#091126]/90 backdrop-blur-xl shadow-2xl max-w-full overflow-x-auto no-scrollbar">
        {mode === "guided" ? (
          <>
            <button
              onClick={prevStop}
              disabled={currentStopIndex <= 0}
              className="p-2 rounded-xl text-slate-300 hover:bg-white/10 disabled:opacity-35 transition-colors"
              title="Previous section"
              aria-label="Previous section"
            >
              <SkipBack size={15} />
            </button>

            {phase === "welcome" ? (
              <button
                onClick={startJourney}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs whitespace-nowrap"
              >
                <Play size={13} fill="currentColor" />
                Start
              </button>
            ) : isCompleted ? (
              <button
                onClick={replayJourney}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs whitespace-nowrap"
              >
                <RotateCcw size={13} />
                Replay
              </button>
            ) : isPaused ? (
              <button
                onClick={resumeJourney}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-400 text-slate-950 font-bold text-xs whitespace-nowrap"
              >
                <Play size={13} fill="currentColor" />
                Resume
              </button>
            ) : (
              <button
                onClick={pauseJourney}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-slate-100 font-semibold text-xs whitespace-nowrap"
              >
                <Pause size={13} />
                Pause
              </button>
            )}

            <button
              onClick={nextStop}
              disabled={currentStopIndex >= JOURNEY_STOPS.length - 1}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-slate-200 hover:bg-white/10 disabled:opacity-35 text-xs font-medium whitespace-nowrap transition-colors"
              title="Skip to next section"
            >
              <span>Skip</span>
              <SkipForward size={14} />
            </button>

            <button
              onClick={replayJourney}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-slate-300 hover:bg-white/10 text-xs font-medium whitespace-nowrap transition-colors"
              title="Replay Journey"
            >
              <RotateCcw size={13} />
              <span className="hidden md:inline">Replay</span>
            </button>

            <button
              onClick={restartFromBeginning}
              className="p-2 rounded-xl text-slate-300 hover:bg-white/10 transition-colors"
              title="Restart from Spawn Plaza"
              aria-label="Restart from Spawn Plaza"
            >
              <Home size={14} />
            </button>

            <button
              onClick={() => setMode("manual")}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 whitespace-nowrap"
              title="Manual exploration"
            >
              <Compass size={13} />
              <span className="hidden md:inline">Manual</span>
            </button>

            <span className="ml-1 px-2.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/25 text-[11px] font-mono text-sky-300 whitespace-nowrap">
              {currentStopIndex + 1} / {JOURNEY_STOPS.length}
            </span>
          </>
        ) : (
          <>
            <button
              onClick={() => {
                setMode("guided");
                if (currentStopIndex === 0) {
                  startJourney();
                } else {
                  resumeJourney();
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs whitespace-nowrap"
            >
              <Navigation size={13} />
              Return to Guided Tour
            </button>
            <button
              onClick={restartFromBeginning}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 whitespace-nowrap"
            >
              <Home size={13} />
              Spawn Plaza
            </button>
          </>
        )}
      </div>
    </div>
  );
}
