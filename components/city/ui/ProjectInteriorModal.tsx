"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  ShieldAlert,
  Wrench,
  X,
} from "lucide-react";
import { projects, type ArchitectureNode } from "@/lib/data";
import { useJourneyStore } from "@/hooks/useJourneyStore";

const LAYER_STYLES: Record<
  ArchitectureNode["layer"],
  { border: string; bg: string; label: string }
> = {
  client: {
    border: "border-sky-400/40",
    bg: "bg-sky-500/10 text-sky-300",
    label: "Client / UI",
  },
  network: {
    border: "border-teal-400/40",
    bg: "bg-teal-500/10 text-teal-300",
    label: "Network / API",
  },
  compute: {
    border: "border-indigo-400/40",
    bg: "bg-indigo-500/10 text-indigo-300",
    label: "Compute / AI",
  },
  security: {
    border: "border-rose-400/40",
    bg: "bg-rose-500/10 text-rose-300",
    label: "Security Layer",
  },
  storage: {
    border: "border-amber-400/40",
    bg: "bg-amber-500/10 text-amber-300",
    label: "Persistence / Output",
  },
};

export function ProjectInteriorModal() {
  const activeProjectId = useJourneyStore((s) => s.activeProjectId);
  const mode = useJourneyStore((s) => s.mode);
  const phase = useJourneyStore((s) => s.phase);
  const projectOpenedManually = useJourneyStore((s) => s.projectOpenedManually);
  const closeProjectShowcase = useJourneyStore((s) => s.closeProjectShowcase);

  const [hovered, setHovered] = useState(false);
  const [autoProgress, setAutoProgress] = useState(0);

  const project = projects.find((p) => p.id === activeProjectId) ?? null;
  const isGuidedAuto =
    Boolean(project) &&
    mode === "guided" &&
    phase === "presenting" &&
    !projectOpenedManually;

  // Gentle auto-advance while inside guided tour (pauses on hover)
  useEffect(() => {
    setAutoProgress(0);
    if (!isGuidedAuto) return;

    const totalMs = 11500;
    const stepMs = 100;
    let elapsed = 0;

    const timer = window.setInterval(() => {
      if (hovered) return;
      elapsed += stepMs;
      const ratio = Math.min(1, elapsed / totalMs);
      setAutoProgress(ratio);
      if (ratio >= 1) {
        window.clearInterval(timer);
        closeProjectShowcase(true);
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [activeProjectId, isGuidedAuto, hovered, closeProjectShowcase]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex items-center justify-end p-3 sm:p-6 bg-slate-950/30 backdrop-blur-[2px] pointer-events-auto"
          onClick={() => closeProjectShowcase(false)}
        >
          <motion.div
            initial={{ opacity: 0, x: 32, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24, scale: 0.98 }}
            transition={{ duration: 0.28 }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full lg:w-[60%] max-w-3xl max-h-[82dvh] overflow-y-auto no-scrollbar rounded-2xl border border-indigo-400/30 bg-[#0a1122]/90 backdrop-blur-xl shadow-2xl p-5 sm:p-7 text-[var(--text-primary)]"
          >
            {/* Guided Auto-Advance Indicator */}
            {isGuidedAuto && (
              <div className="mb-4">
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
                  <span>
                    {hovered
                      ? "Auto-tour paused while reading"
                      : "Inside Skyscraper Showcase · Auto-advancing"}
                  </span>
                  <span>{Math.round(autoProgress * 100)}%</span>
                </div>
                <div className="h-1 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 via-teal-400 to-amber-400 transition-all duration-100"
                    style={{ width: `${autoProgress * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="badge-ai">{project.domain}</span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    {project.complexity}
                  </span>
                  {project.isFlagshipSkyscraper && (
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                      Flagship Skyscraper
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight">
                  {project.title}
                </h2>
                <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                  {project.shortDesc}
                </p>
              </div>
              <button
                onClick={() => closeProjectShowcase(false)}
                className="shrink-0 w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors"
                aria-label="Close project showcase"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body Grid */}
            <div className="grid md:grid-cols-2 gap-5 my-6">
              {/* 1. Engineering Problem */}
              <div className="rounded-xl bg-slate-900/70 border border-white/10 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-300 mb-2">
                  <ShieldAlert size={15} />
                  The Engineering Problem
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.engineeringProblem}
                </p>
              </div>

              {/* 2. Why It Matters */}
              <div className="rounded-xl bg-slate-900/70 border border-white/10 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-300 mb-2">
                  <Layers size={15} />
                  Why It Matters
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.whyItMatters}
                </p>
              </div>
            </div>

            {/* 3. Visual System Architecture */}
            <div className="rounded-xl bg-slate-900/80 border border-indigo-400/20 p-4 sm:p-5 mb-6">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300">
                  <Cpu size={15} />
                  System Architecture
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  Data &amp; Control Pipeline
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 overflow-x-auto pb-1">
                {project.architectureNodes.map((node, idx) => {
                  const style = LAYER_STYLES[node.layer];
                  return (
                    <div
                      key={node.id}
                      className="flex sm:flex-row flex-col items-center gap-2 shrink-0 flex-1"
                    >
                      <div
                        className={`w-full rounded-xl border ${style.border} bg-[#0a1020] p-3`}
                      >
                        <span
                          className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded-full mb-1.5 ${style.bg}`}
                        >
                          {style.label}
                        </span>
                        <p className="text-xs font-bold text-white">
                          {node.label}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {node.detail}
                        </p>
                      </div>
                      {idx < project.architectureNodes.length - 1 && (
                        <ArrowRight
                          size={16}
                          className="text-indigo-400 shrink-0 rotate-90 sm:rotate-0"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. My Implementation & 6. Technical Challenges */}
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              <div className="rounded-xl bg-slate-900/70 border border-white/10 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300 mb-3">
                  <Wrench size={15} />
                  My Implementation
                </div>
                <ul className="space-y-2">
                  {project.myImplementation.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-xs sm:text-sm text-slate-300 leading-relaxed"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl bg-slate-900/70 border border-white/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
                    Technical Challenges
                  </p>
                  <ul className="space-y-1.5">
                    {project.technicalChallenges.map((c) => (
                      <li
                        key={c}
                        className="text-xs sm:text-sm text-slate-300 leading-relaxed"
                      >
                        • {c}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 7. Verified Results */}
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300 mb-2">
                    <CheckCircle2 size={15} />
                    Verified Outcomes
                  </div>
                  <ul className="space-y-1.5">
                    {project.verifiedResults.map((res) => (
                      <li
                        key={res}
                        className="text-xs sm:text-sm text-emerald-100 leading-relaxed"
                      >
                        ✓ {res}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 5. Technologies Used */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                Technologies Used
              </p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <div className="flex flex-wrap gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-sm py-2 px-4"
                  >
                    <Github size={16} />
                    GitHub Repository
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-sm py-2 px-4"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => closeProjectShowcase(false)}
                  className="btn-ghost text-sm"
                >
                  Stay in City
                </button>
                {mode === "guided" && (
                  <button
                    onClick={() => closeProjectShowcase(true)}
                    className="btn-primary text-sm py-2 px-4"
                  >
                    Continue Guided Journey →
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
