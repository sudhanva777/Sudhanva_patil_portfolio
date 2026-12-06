"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  ChevronDown,
  Clock,
  FileText,
  FolderGit2,
  Home,
  Layers,
  Mail,
  MapPin,
  Moon,
  Sun,
} from "lucide-react";
import { JOURNEY_STOPS } from "@/lib/cityData";
import { personalInfo } from "@/lib/data";
import { useJourneyStore } from "@/hooks/useJourneyStore";
import { useDayNightStore } from "@/hooks/useDayNightStore";
import { RobloxAvatarPortrait } from "./RobloxAvatarPortrait";

export function CityHUD() {
  const currentStopIndex = useJourneyStore((s) => s.currentStopIndex);
  const jumpToStop = useJourneyStore((s) => s.jumpToStop);
  const [mapOpen, setMapOpen] = useState(false);
  const dayNightMode = useDayNightStore((s) => s.mode);
  const dayNightLabel = useDayNightStore((s) => s.displayLabel);
  const setDayNightMode = useDayNightStore((s) => s.setMode);

  const currentStop = JOURNEY_STOPS[currentStopIndex] ?? JOURNEY_STOPS[0];

  return (
    <header className="pointer-events-none fixed top-0 inset-x-0 z-30 p-3 sm:p-4 flex items-start justify-between gap-2">
      {/* Top-Left Identity Card + Quick District Jump */}
      <div className="pointer-events-auto flex flex-col sm:flex-row sm:items-center gap-2">
        <div className="flex items-center gap-3 px-3 py-2 rounded-2xl border border-sky-400/25 bg-[#091024]/85 backdrop-blur-xl shadow-xl">
          <RobloxAvatarPortrait size={40} />
          <div className="leading-tight pr-1">
            <p className="text-xs sm:text-sm font-extrabold text-white tracking-tight">
              {personalInfo.name}
            </p>
            <p className="text-[11px] font-semibold text-sky-300">
              {personalInfo.title}
            </p>
            <p className="hidden lg:block text-[10px] text-slate-400 mt-0.5">
              Explore my journey in networking, security &amp; AI...
            </p>
          </div>
        </div>

        {/* District Navigator Dropdown */}
        <div className="relative">
          <button
            onClick={() => setMapOpen((o) => !o)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-indigo-400/25 bg-[#091024]/85 hover:bg-[#101a38] backdrop-blur-xl shadow-lg text-xs font-semibold text-white transition-colors"
          >
            <MapPin size={13} className="text-sky-400 shrink-0" />
            <span className="truncate max-w-[130px] sm:max-w-[175px]">
              {currentStop.title}
            </span>
            <ChevronDown
              size={13}
              className={`text-slate-400 transition-transform ${
                mapOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {mapOpen && (
            <div className="absolute left-0 mt-2 w-72 sm:w-80 max-h-[62dvh] overflow-y-auto no-scrollbar rounded-2xl border border-indigo-400/30 bg-[#091024]/96 backdrop-blur-xl shadow-2xl p-2 space-y-1">
              <p className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                City District Teleport
              </p>
              {JOURNEY_STOPS.map((stop, idx) => {
                const active = idx === currentStopIndex;
                return (
                  <button
                    key={stop.id}
                    onClick={() => {
                      jumpToStop(stop.id, true);
                      setMapOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between gap-2 ${
                      active
                        ? "bg-sky-500/20 border border-sky-400/40 text-white"
                        : "hover:bg-white/5 text-slate-300"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{stop.title}</p>
                      <p className="text-[10px] text-slate-400 truncate">
                        {stop.districtLabel}
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">
                      #{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Top-Right Compact Nav Dock + Day/Night Cycle Control */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
        {/* Auto / Day / Night Switcher Pill */}
        <div
          role="group"
          aria-label="City lighting cycle"
          className="flex items-center gap-1 p-1 rounded-2xl border border-sky-400/20 bg-[#091024]/85 backdrop-blur-xl shadow-xl"
        >
          <span className="hidden xl:inline-flex items-center px-2 text-[10px] font-mono uppercase tracking-wider text-sky-300/90">
            {dayNightLabel}
          </span>
          <button
            onClick={() => setDayNightMode("auto")}
            title="Automatic Day-to-Night Cycle"
            className={`flex items-center gap-1 px-2 py-1.5 rounded-xl text-[10px] font-semibold transition-colors ${
              dayNightMode === "auto"
                ? "bg-sky-500/25 border border-sky-400/40 text-sky-200"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Clock size={12} />
            <span>Auto</span>
          </button>
          <button
            onClick={() => setDayNightMode("day")}
            title="Switch to Daytime Lighting"
            className={`flex items-center gap-1 px-2 py-1.5 rounded-xl text-[10px] font-semibold transition-colors ${
              dayNightMode === "day"
                ? "bg-amber-500/25 border border-amber-400/45 text-amber-200"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Sun size={12} />
            <span className="hidden sm:inline">Day</span>
          </button>
          <button
            onClick={() => setDayNightMode("night")}
            title="Switch to Nighttime Lighting"
            className={`flex items-center gap-1 px-2 py-1.5 rounded-xl text-[10px] font-semibold transition-colors ${
              dayNightMode === "night"
                ? "bg-fuchsia-500/25 border border-fuchsia-400/45 text-fuchsia-200"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Moon size={12} />
            <span className="hidden sm:inline">Night</span>
          </button>
        </div>

        <nav
          aria-label="Portfolio sections"
          className="flex items-center gap-1 p-1.5 rounded-2xl border border-sky-400/20 bg-[#091024]/85 backdrop-blur-xl shadow-xl"
        >
        <button
          onClick={() => jumpToStop("spawn-plaza", true)}
          className="flex flex-col items-center justify-center px-2.5 py-1.5 rounded-xl bg-sky-500/25 border border-sky-400/40 text-sky-200 text-[10px] font-semibold transition-colors"
          title="3D City Spawn"
        >
          <Home size={14} className="mb-0.5" />
          <span className="hidden sm:inline">City</span>
        </button>
        <Link
          href="/projects"
          className="flex flex-col items-center justify-center px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white text-[10px] font-medium transition-colors"
        >
          <FolderGit2 size={14} className="mb-0.5" />
          <span className="hidden sm:inline">Projects</span>
        </Link>
        <Link
          href="/skills"
          className="flex flex-col items-center justify-center px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white text-[10px] font-medium transition-colors"
        >
          <Layers size={14} className="mb-0.5" />
          <span className="hidden sm:inline">Skills</span>
        </Link>
        <Link
          href="/experience"
          className="hidden md:flex flex-col items-center justify-center px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white text-[10px] font-medium transition-colors"
        >
          <Briefcase size={14} className="mb-0.5" />
          <span>Experience</span>
        </Link>
        <Link
          href="/resume"
          className="flex flex-col items-center justify-center px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-amber-300 hover:text-amber-200 text-[10px] font-semibold transition-colors"
        >
          <FileText size={14} className="mb-0.5" />
          <span className="hidden sm:inline">Resume</span>
        </Link>
        <Link
          href="/contact"
          className="flex flex-col items-center justify-center px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white text-[10px] font-medium transition-colors"
        >
          <Mail size={14} className="mb-0.5" />
          <span className="hidden sm:inline">Contact</span>
        </Link>
        </nav>
      </div>
    </header>
  );
}
