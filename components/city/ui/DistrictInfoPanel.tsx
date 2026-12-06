"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileDown,
  FlaskConical,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Network,
  Phone,
  RotateCcw,
  Send,
  Shield,
} from "lucide-react";
import {
  certifications,
  educations,
  experiences,
  personalInfo,
  projects,
  skillCategories,
  technicalFocusAreas,
} from "@/lib/data";
import { JOURNEY_STOPS } from "@/lib/cityData";
import { useJourneyStore } from "@/hooks/useJourneyStore";

export function DistrictInfoPanel() {
  const phase = useJourneyStore((s) => s.phase);
  const currentStopIndex = useJourneyStore((s) => s.currentStopIndex);
  const activeProjectId = useJourneyStore((s) => s.activeProjectId);
  const openProjectShowcase = useJourneyStore((s) => s.openProjectShowcase);
  const replayJourney = useJourneyStore((s) => s.replayJourney);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [quickForm, setQuickForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [formErr, setFormErr] = useState<string | null>(null);

  const stop = JOURNEY_STOPS[currentStopIndex];
  const showPanel =
    (phase === "presenting" || phase === "completed" || phase === "paused") &&
    !activeProjectId &&
    stop &&
    stop.id !== "spawn-plaza";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      /* ignore */
    }
  };

  const submitQuickMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErr(null);
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(quickForm),
      });
      const json = await res.json();
      if (!res.ok) {
        setFormErr(json.error ?? "Failed to send");
        return;
      }
      setSent(true);
      setQuickForm({ name: "", email: "", message: "" });
    } catch {
      setFormErr("Unable to send right now.");
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence mode="wait">
      {showPanel && stop && (
        <motion.aside
          key={stop.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.28 }}
          className="pointer-events-auto fixed top-28 sm:top-20 right-3 sm:right-5 z-30 w-[calc(100vw-1.5rem)] sm:w-[390px] max-h-[38dvh] sm:max-h-[70dvh] overflow-y-auto no-scrollbar rounded-2xl border border-indigo-400/20 bg-[#0b1224]/88 backdrop-blur-xl shadow-2xl p-4 sm:p-5 text-[var(--text-primary)]"
        >
          {/* District Header */}
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-white/10">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-teal-300">
                {stop.districtLabel}
              </span>
              <h3 className="text-base sm:text-lg font-extrabold">
                {stop.title}
              </h3>
            </div>
            <div className="flex items-center gap-1.5">
              {stop.tierBadge && (
                <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-400/30">
                  {stop.tierBadge === "verified"
                    ? "Verified Work"
                    : stop.tierBadge === "studying"
                      ? "M.Tech. Focus"
                      : "Exploring"}
                </span>
              )}
              <button
                onClick={() => setCollapsed((c) => !c)}
                className="sm:hidden p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300"
                aria-label={collapsed ? "Expand district panel" : "Minimize district panel"}
              >
                {collapsed ? <ChevronDown size={15} /> : <ChevronUp size={15} />}
              </button>
            </div>
          </div>

          {!collapsed && (
          <>

          {/* District 2: Education */}
          {stop.districtCategory === "education" && (
            <div className="space-y-3">
              {educations.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-xl bg-slate-900/75 border border-white/10 p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-300">
                      <GraduationCap size={15} />
                      <span>{edu.status}</span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm font-bold mt-1.5">{edu.degree}</p>
                  <p className="text-xs text-teal-300 mt-0.5">{edu.institution}</p>
                  {edu.gradeLabel && (
                    <p className="text-xs text-emerald-300 mt-1 font-medium">
                      {edu.gradeLabel}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {edu.coursework.slice(0, 4).map((c) => (
                      <span key={c} className="tech-pill">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              <div className="rounded-xl bg-slate-900/60 border border-white/10 p-3">
                <p className="flex items-center gap-1.5 text-xs font-bold text-violet-300 mb-2">
                  <Award size={14} /> Certifications
                </p>
                {certifications.map((cert) => (
                  <p key={cert.name} className="text-xs text-slate-300 mb-1">
                    ✓ <strong className="text-white">{cert.issuer}:</strong>{" "}
                    {cert.name}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* District 3: Experience */}
          {stop.districtCategory === "experience" && (
            <div className="space-y-3">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-xl bg-slate-900/75 border border-white/10 p-3.5 space-y-2"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                    <Briefcase size={15} />
                    <span>
                      {exp.type} · {exp.period}
                    </span>
                  </div>
                  <p className="text-sm font-bold">{exp.role}</p>
                  <p className="text-xs text-indigo-300">
                    {exp.company} · {exp.location}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {exp.achievements.map((a) => (
                      <li key={a} className="text-xs text-slate-300 leading-relaxed">
                        • {a}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.tags.map((t) => (
                      <span key={t} className="tech-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* District 4: Network Engineering */}
          {stop.districtCategory === "network-engineering" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-300">
                <Network size={15} />
                <span>Network Architecture &amp; Protocols</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {technicalFocusAreas[0].summary}
              </p>
              {skillCategories
                .filter((c) => c.category === "Networking & Protocols")
                .map((cat) => (
                  <div key={cat.category} className="space-y-2">
                    {cat.detailedSkills?.map((sk) => (
                      <div
                        key={sk.name}
                        className="rounded-lg bg-slate-900/70 border border-white/10 p-2.5 flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="text-xs font-semibold text-white">
                            {sk.name}
                          </p>
                          {sk.context && (
                            <p className="text-[11px] text-slate-400">
                              {sk.context}
                            </p>
                          )}
                        </div>
                        <span
                          className={`text-[10px] uppercase px-2 py-0.5 rounded-full shrink-0 ${
                            sk.tier === "verified"
                              ? "bg-emerald-500/15 text-emerald-300"
                              : "bg-sky-500/15 text-sky-300"
                          }`}
                        >
                          {sk.tier === "verified" ? "Verified" : "M.Tech."}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
            </div>
          )}

          {/* District 5: Network Security */}
          {stop.districtCategory === "network-security" && !stop.projectId && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-300">
                <Shield size={15} />
                <span>Defense, Telemetry &amp; Secure Comms</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {technicalFocusAreas[1].summary}
              </p>
              {skillCategories
                .filter((c) => c.category === "Network & AI Security")
                .map((cat) => (
                  <div key={cat.category} className="space-y-1.5">
                    {cat.detailedSkills?.map((sk) => (
                      <div
                        key={sk.name}
                        className="rounded-lg bg-slate-900/70 border border-white/10 p-2.5 flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="text-xs font-semibold text-white">
                            {sk.name}
                          </p>
                          {sk.context && (
                            <p className="text-[11px] text-slate-400">
                              {sk.context}
                            </p>
                          )}
                        </div>
                        <span
                          className={`text-[10px] uppercase px-2 py-0.5 rounded-full shrink-0 ${
                            sk.tier === "verified"
                              ? "bg-emerald-500/15 text-emerald-300"
                              : "bg-rose-500/15 text-rose-300"
                          }`}
                        >
                          {sk.tier === "verified" ? "Verified" : "Exploring"}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              <button
                onClick={() => openProjectShowcase("ai-security-system", true)}
                className="btn-secondary w-full justify-center text-xs py-2"
              >
                Inspect AI Security System Skyscraper →
              </button>
            </div>
          )}

          {/* Project District Quick Launcher (when paused/staying outside modal) */}
          {(stop.districtCategory === "ai-engineering" ||
            stop.districtCategory === "software-engineering" ||
            Boolean(stop.projectId)) && (
            <div className="space-y-2.5">
              <p className="text-xs text-slate-300 leading-relaxed">
                Select any building in this district to enter its detailed
                engineering showcase:
              </p>
              <div className="space-y-1.5">
                {projects
                  .filter((p) => p.districtId === stop.districtCategory)
                  .map((p) => (
                    <button
                      key={p.id}
                      onClick={() => openProjectShowcase(p.id, true)}
                      className="w-full text-left rounded-xl bg-slate-900/75 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-400/40 p-2.5 transition-colors flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">
                          {p.title}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">
                          {p.techStack.slice(0, 4).join(" · ")}
                        </p>
                      </div>
                      <Building2 size={15} className="text-indigo-400 shrink-0" />
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* District 8: Research & Innovation */}
          {stop.districtCategory === "research-innovation" && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-violet-300">
                <FlaskConical size={15} />
                <span>Postgraduate Research &amp; Emerging Tech</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {technicalFocusAreas[3].summary}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {technicalFocusAreas[3].topics.map((t) => (
                  <span key={t} className="tech-pill">
                    {t}
                  </span>
                ))}
              </div>
              <div className="rounded-xl bg-slate-900/70 border border-white/10 p-3 space-y-2">
                <p className="text-xs font-bold text-indigo-300">
                  Core Engineering Approach
                </p>
                <p className="text-xs text-slate-300">
                  • <strong>Systems Reliability:</strong> Clean REST contracts, validation, and containerization.
                </p>
                <p className="text-xs text-slate-300">
                  • <strong>Security by Design:</strong> Execution sandboxing, auth boundaries, and traffic telemetry.
                </p>
                <p className="text-xs text-slate-300">
                  • <strong>Continuous Research:</strong> Advancing M.Tech. focus in eBPF, DDoS defense &amp; PQC.
                </p>
              </div>
            </div>
          )}

          {/* District 9: Contact Skydeck */}
          {stop.districtCategory === "contact" && (
            <div className="space-y-3">
              <p className="text-xs text-slate-300 leading-relaxed">
                {personalInfo.positioningStatement}
              </p>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-slate-900/80 hover:bg-white/10 border border-white/10 p-2.5 flex items-center gap-2 text-xs font-semibold"
                >
                  <Github size={15} /> GitHub
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-slate-900/80 hover:bg-white/10 border border-white/10 p-2.5 flex items-center gap-2 text-xs font-semibold"
                >
                  <Linkedin size={15} /> LinkedIn
                </a>
                <button
                  onClick={copyEmail}
                  className="rounded-xl bg-slate-900/80 hover:bg-white/10 border border-white/10 p-2.5 flex items-center gap-2 text-xs font-semibold text-left"
                >
                  {copiedEmail ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                  {copiedEmail ? "Copied!" : "Copy Email"}
                </button>
                <a
                  href={`tel:${personalInfo.phoneTel}`}
                  className="rounded-xl bg-slate-900/80 hover:bg-white/10 border border-white/10 p-2.5 flex items-center gap-2 text-xs font-semibold"
                >
                  <Phone size={15} /> {personalInfo.phone}
                </a>
              </div>

              <a
                href={personalInfo.resumePath}
                download="Sudhanva_Patil_Resume.pdf"
                className="btn-primary w-full justify-center text-xs py-2.5"
              >
                <FileDown size={15} />
                Download Resume (PDF)
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-xs text-indigo-300 hover:underline"
              >
                <Mail size={13} />
                {personalInfo.email}
              </a>

              {/* Compact Contact Form wired to /api/contact */}
              {!sent ? (
                <form
                  onSubmit={submitQuickMessage}
                  className="space-y-2 pt-2 border-t border-white/10"
                >
                  <p className="text-xs font-bold text-slate-300">
                    Send a Quick Message
                  </p>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={quickForm.name}
                    onChange={(e) =>
                      setQuickForm((f) => ({ ...f, name: e.target.value }))
                    }
                    className="input-field py-1.5 text-xs"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your email"
                    value={quickForm.email}
                    onChange={(e) =>
                      setQuickForm((f) => ({ ...f, email: e.target.value }))
                    }
                    className="input-field py-1.5 text-xs"
                  />
                  <textarea
                    rows={2}
                    required
                    placeholder="Message..."
                    value={quickForm.message}
                    onChange={(e) =>
                      setQuickForm((f) => ({ ...f, message: e.target.value }))
                    }
                    className="input-field py-1.5 text-xs resize-none"
                  />
                  {formErr && (
                    <p className="text-[11px] text-rose-400">{formErr}</p>
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-secondary w-full justify-center text-xs py-2"
                  >
                    <Send size={13} />
                    {sending ? "Sending..." : "Send Message"}
                  </button>
                </form>
              ) : (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3 text-xs text-emerald-300">
                  ✓ Message sent! Thanks for reaching out.
                </div>
              )}

              <button
                onClick={replayJourney}
                className="btn-ghost w-full flex items-center justify-center gap-2 text-xs"
              >
                <RotateCcw size={13} />
                Replay Full City Journey
              </button>
            </div>
          )}
          </>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
