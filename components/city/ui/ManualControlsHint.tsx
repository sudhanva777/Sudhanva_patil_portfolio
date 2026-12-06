"use client";

import { useRef, useState } from "react";
import { useJourneyStore } from "@/hooks/useJourneyStore";

export function ManualControlsHint() {
  const mode = useJourneyStore((s) => s.mode);
  const setMobileMove = useJourneyStore((s) => s.setMobileMove);
  const padRef = useRef<HTMLDivElement>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });

  if (mode !== "manual") return null;

  const updateStick = (clientX: number, clientY: number) => {
    const el = padRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width / 2 - 14;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    setKnob({ x: dx, y: dy });
    // Note: up on screen (negative dy) = forward (+y in mobileMove)
    setMobileMove(dx / maxR, -dy / maxR);
  };

  const resetStick = () => {
    setKnob({ x: 0, y: 0 });
    setMobileMove(0, 0);
  };

  return (
    <>
      {/* Desktop Keyboard Hint */}
      <div className="pointer-events-none fixed bottom-20 left-5 z-20 hidden md:block rounded-xl border border-indigo-400/20 bg-[#090f1f]/85 backdrop-blur-lg px-3.5 py-2.5 text-xs text-slate-300 space-y-1">
        <p className="font-bold text-teal-300">Manual Exploration</p>
        <p>WASD / Arrows: Walk · Shift: Sprint</p>
        <p>Drag: Orbit Camera · Click Building: Inspect</p>
      </div>

      {/* Touch Virtual Thumbpad for Mobile/Tablet */}
      <div
        ref={padRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateStick(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 0 && e.pointerType === "mouse") return;
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            updateStick(e.clientX, e.clientY);
          }
        }}
        onPointerUp={resetStick}
        onPointerCancel={resetStick}
        className="pointer-events-auto md:hidden fixed bottom-20 left-4 z-30 w-28 h-28 rounded-full border border-indigo-400/35 bg-[#090f1f]/70 backdrop-blur-md touch-none flex items-center justify-center"
        aria-label="Movement joystick"
      >
        <div
          className="w-10 h-10 rounded-full bg-indigo-400/80 border border-white/40 shadow-lg"
          style={{
            transform: `translate(${knob.x}px, ${knob.y}px)`,
          }}
        />
      </div>
    </>
  );
}
