"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronRight, Compass, Play } from "lucide-react";
import { JOURNEY_STOPS, type JourneyStopId } from "@/lib/cityData";
import { useJourneyStore } from "@/hooks/useJourneyStore";
import { RobloxAvatarPortrait } from "./RobloxAvatarPortrait";

const MILESTONE_PREVIEW: {
  id: JourneyStopId;
  label: string;
}[] = [
  { id: "education", label: "Explore My Education (M.Tech. RVCE)" },
  { id: "experience", label: "View My Industry Experience" },
  { id: "network-engineering", label: "Network & Security Districts" },
  { id: "project-insightflow", label: "Discover Flagship Skyscrapers" },
  { id: "contact-skydeck", label: "Research Dome & Contact Skydeck" },
];

export function WelcomeOverlay() {
  const phase = useJourneyStore((s) => s.phase);
  const currentStopIndex = useJourneyStore((s) => s.currentStopIndex);
  const startJourney = useJourneyStore((s) => s.startJourney);
  const setMode = useJourneyStore((s) => s.setMode);
  const jumpToStop = useJourneyStore((s) => s.jumpToStop);

  const activeStopId = JOURNEY_STOPS[currentStopIndex]?.id;

  return (
    <AnimatePresence>
      {phase === "welcome" && (
        <>
          {/* Bottom-Left Hero Greeting & Start Journey CTA (matching reference layout) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.38 }}
            className="pointer-events-auto fixed bottom-16 sm:bottom-20 left-3 sm:left-6 z-30 max-w-[380px] w-[calc(100vw-1.5rem)] space-y-3"
          >
            {/* Avatar Speech Card */}
            <div className="rounded-2xl border border-sky-400/30 bg-[#091126]/88 backdrop-blur-xl shadow-2xl p-4 flex items-start gap-3.5">
              <RobloxAvatarPortrait size={52} />
              <div className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                <p className="font-bold text-white mb-0.5">
                  Hey! I&apos;m Sudhanva!
                </p>
                <p className="text-slate-300">
                  Welcome to my world. Let me take you through my journey across
                  networking, security &amp; AI.
                </p>
              </div>
            </div>

            {/* Luminous Primary Start CTA + Classic / Manual Actions */}
            <div className="flex flex-col gap-2">
              <button
                onClick={startJourney}
                className="w-full flex items-center justify-between px-6 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 border border-sky-300/40 shadow-[0_0_32px_rgba(56,189,248,0.45)] transition-all hover:scale-[1.01]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Play size={17} fill="currentColor" />
                  Start Journey
                </span>
                <ChevronRight size={18} />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-white/15 bg-[#091126]/85 hover:bg-white/10 backdrop-blur-xl text-xs font-semibold text-slate-200 transition-colors"
                >
                  <BookOpen size={14} className="text-sky-300" />
                  Classic Portfolio
                </Link>
                <button
                  onClick={() => setMode("manual")}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-white/15 bg-[#091126]/85 hover:bg-white/10 backdrop-blur-xl text-xs font-semibold text-slate-200 transition-colors"
                >
                  <Compass size={14} className="text-teal-300" />
                  Manual Walk
                </button>
              </div>
            </div>
          </motion.div>

          {/* Bottom-Right "Your Journey Awaits..." Stepper Card (Desktop/Tablet) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.38, delay: 0.08 }}
            className="pointer-events-auto fixed bottom-20 right-6 z-30 hidden md:block w-72 rounded-2xl border border-sky-400/25 bg-[#091126]/88 backdrop-blur-xl shadow-2xl p-4"
          >
            <p className="text-xs font-extrabold text-white mb-3 pb-2 border-b border-white/10">
              Your Journey Awaits...
            </p>
            <ul className="space-y-2.5">
              {MILESTONE_PREVIEW.map((m) => {
                const isActive = activeStopId === m.id;
                return (
                  <li key={m.id}>
                    <button
                      onClick={() => jumpToStop(m.id, true)}
                      className="w-full text-left flex items-center gap-2.5 text-xs text-slate-300 hover:text-sky-300 transition-colors group"
                    >
                      <span
                        className={`w-3 h-3 rounded-full border shrink-0 transition-colors ${
                          isActive
                            ? "border-sky-300 bg-sky-400 shadow-[0_0_8px_#38bdf8]"
                            : "border-sky-400/60 group-hover:border-sky-300"
                        }`}
                      />
                      <span className="truncate">{m.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
