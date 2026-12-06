"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { JOURNEY_STOPS } from "@/lib/cityData";
import { useJourneyStore } from "@/hooks/useJourneyStore";
import { useVoiceNarration } from "@/hooks/useVoiceNarration";
import { RobloxAvatarPortrait } from "./RobloxAvatarPortrait";

export function DialogueBar() {
  const phase = useJourneyStore((s) => s.phase);
  const mode = useJourneyStore((s) => s.mode);
  const currentStopIndex = useJourneyStore((s) => s.currentStopIndex);
  const dwellProgress = useJourneyStore((s) => s.dwellProgress);
  const voiceEnabled = useJourneyStore((s) => s.voiceEnabled);
  const toggleVoice = useJourneyStore((s) => s.toggleVoice);

  const stop = JOURNEY_STOPS[currentStopIndex];
  const isVisible =
    phase !== "intro" &&
    phase !== "welcome" &&
    mode === "guided" &&
    Boolean(stop);

  const shouldSpeak =
    isVisible && (phase === "presenting" || phase === "completed");

  const { isSpeaking, supported } = useVoiceNarration(
    stop?.narration ?? null,
    voiceEnabled,
    shouldSpeak
  );

  const subtitleText =
    phase === "walking"
      ? `Walking toward ${stop.title} (${stop.districtLabel})...`
      : stop?.narration ?? "";

  return (
    <AnimatePresence>
      {isVisible && stop && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 18 }}
          className="pointer-events-auto fixed bottom-16 sm:bottom-[4.5rem] left-3 sm:left-6 z-30 w-[calc(100vw-1.5rem)] sm:w-[460px] rounded-2xl border border-sky-400/25 bg-[#091126]/90 backdrop-blur-xl shadow-2xl px-4 py-3"
        >
          <div className="flex items-start gap-3">
            <RobloxAvatarPortrait size={40} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isSpeaking
                        ? "bg-sky-400 animate-ping"
                        : phase === "walking"
                          ? "bg-indigo-400 animate-pulse"
                          : "bg-emerald-400"
                    }`}
                  />
                  Sudhanva · {stop.title}
                </span>
                {phase === "paused" && (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300">
                    Paused
                  </span>
                )}
              </div>

              <motion.p
                key={`${stop.id}-${phase === "walking" ? "walk" : "talk"}`}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="text-xs sm:text-sm text-slate-200 leading-relaxed"
              >
                {subtitleText}
              </motion.p>
            </div>

            {supported && (
              <button
                onClick={toggleVoice}
                className="shrink-0 w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 transition-colors"
                title={voiceEnabled ? "Mute voice narration" : "Unmute voice narration"}
                aria-label={voiceEnabled ? "Mute voice narration" : "Unmute voice narration"}
              >
                {voiceEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
              </button>
            )}
          </div>

          {phase === "presenting" && (
            <div className="mt-2.5 h-1 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 transition-all duration-150"
                style={{ width: `${Math.round(dwellProgress * 100)}%` }}
              />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
