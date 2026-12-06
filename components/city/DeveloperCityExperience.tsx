"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useJourneyStore } from "@/hooks/useJourneyStore";
import { CityHUD } from "./ui/CityHUD";
import { WelcomeOverlay } from "./ui/WelcomeOverlay";
import { DistrictInfoPanel } from "./ui/DistrictInfoPanel";
import { DialogueBar } from "./ui/DialogueBar";
import { JourneyControls } from "./ui/JourneyControls";
import { ManualControlsHint } from "./ui/ManualControlsHint";
import { ProjectInteriorModal } from "./ui/ProjectInteriorModal";
import { LoadingScreen } from "./ui/LoadingScreen";

const CityCanvas = dynamic(
  () => import("./CityCanvas").then((mod) => mod.CityCanvas),
  { ssr: false }
);

export function DeveloperCityExperience() {
  const [canvasReady, setCanvasReady] = useState(false);

  // Respect prefers-reduced-motion: skip cinematic aerial flyover automatically
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      useJourneyStore.getState().skipIntro();
    }
  }, []);

  // Keyboard accessibility shortcuts: Space pauses/resumes guided tour, Escape closes modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const state = useJourneyStore.getState();
      if (e.code === "Escape" && state.activeProjectId) {
        state.closeProjectShowcase(false);
        return;
      }
      if (e.code === "Space" && state.mode === "guided" && !state.activeProjectId) {
        if (state.phase === "walking" || state.phase === "presenting") {
          e.preventDefault();
          state.pauseJourney();
        } else if (state.phase === "paused") {
          e.preventDefault();
          state.resumeJourney();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Fallback timeout in case onCreated takes longer or WebGL falls back cleanly
  useEffect(() => {
    const timer = window.setTimeout(() => setCanvasReady(true), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden select-none bg-[#0a0f1d]">
      <CityCanvas onReady={() => setCanvasReady(true)} />
      <LoadingScreen ready={canvasReady} />
      <CityHUD />
      <WelcomeOverlay />
      <DistrictInfoPanel />
      <DialogueBar />
      <JourneyControls />
      <ManualControlsHint />
      <ProjectInteriorModal />
    </div>
  );
}
