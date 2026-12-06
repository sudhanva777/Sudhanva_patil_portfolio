import { create } from "zustand";
import { JOURNEY_STOPS, type JourneyStopId } from "@/lib/cityData";

export type JourneyPhase =
  | "intro"
  | "welcome"
  | "walking"
  | "presenting"
  | "paused"
  | "completed"
  | "manual";

export type CharacterAnimState = "idle" | "walk" | "turn" | "wave" | "interact";

/** Shared mutable 60fps pose read directly by Three.js useFrame without React re-renders */
export const characterPose = {
  x: 0,
  y: 0.15,
  z: 62,
  yaw: Math.PI - 0.18,
  speed: 0,
  anim: "wave" as CharacterAnimState,
};

export interface JourneyStore {
  phase: JourneyPhase;
  mode: "guided" | "manual";
  currentStopIndex: number;
  activeProjectId: string | null;
  projectOpenedManually: boolean;
  voiceEnabled: boolean;
  dwellProgress: number; // 0..1 progress bar while presenting a stop
  teleportNonce: number; // incremented when jumping directly or restarting
  mobileMove: { x: number; y: number }; // touch joystick for mobile manual mode

  // Actions
  skipIntro: () => void;
  startJourney: () => void;
  pauseJourney: () => void;
  resumeJourney: () => void;
  nextStop: () => void;
  prevStop: () => void;
  jumpToStop: (stopId: JourneyStopId, instant?: boolean) => void;
  replayJourney: () => void;
  restartFromBeginning: () => void;
  setMode: (mode: "guided" | "manual") => void;
  setPhase: (phase: JourneyPhase) => void;
  setDwellProgress: (p: number) => void;
  openProjectShowcase: (projectId: string, manual?: boolean) => void;
  closeProjectShowcase: (continueTour?: boolean) => void;
  toggleVoice: () => void;
  setMobileMove: (x: number, y: number) => void;
}

export const useJourneyStore = create<JourneyStore>((set, get) => ({
  phase: "intro",
  mode: "guided",
  currentStopIndex: 0,
  activeProjectId: null,
  projectOpenedManually: false,
  voiceEnabled: true,
  dwellProgress: 0,
  teleportNonce: 0,
  mobileMove: { x: 0, y: 0 },

  skipIntro: () => {
    set((s) => ({
      phase: "welcome",
      currentStopIndex: 0,
      teleportNonce: s.teleportNonce + 1,
    }));
  },

  startJourney: () => {
    set({
      mode: "guided",
      phase: "walking",
      currentStopIndex: 1, // Walk from Spawn Plaza -> Education Quarter
      activeProjectId: null,
      projectOpenedManually: false,
      dwellProgress: 0,
    });
  },

  pauseJourney: () => {
    const { phase } = get();
    if (phase === "walking" || phase === "presenting") {
      characterPose.anim = "idle";
      set({ phase: "paused" });
    }
  },

  resumeJourney: () => {
    const { phase, activeProjectId } = get();
    if (phase === "paused" || phase === "manual") {
      set({
        mode: "guided",
        phase: activeProjectId ? "presenting" : "walking",
      });
    }
  },

  nextStop: () => {
    const { currentStopIndex } = get();
    const nextIdx = Math.min(currentStopIndex + 1, JOURNEY_STOPS.length - 1);
    if (currentStopIndex >= JOURNEY_STOPS.length - 1) {
      set({ phase: "completed", activeProjectId: null, dwellProgress: 1 });
      return;
    }
    set({
      mode: "guided",
      phase: "walking",
      currentStopIndex: nextIdx,
      activeProjectId: null,
      projectOpenedManually: false,
      dwellProgress: 0,
    });
  },

  prevStop: () => {
    const { currentStopIndex } = get();
    const prevIdx = Math.max(currentStopIndex - 1, 0);
    set({
      mode: "guided",
      phase: "walking",
      currentStopIndex: prevIdx,
      activeProjectId: null,
      projectOpenedManually: false,
      dwellProgress: 0,
    });
  },

  jumpToStop: (stopId, instant = false) => {
    const idx = JOURNEY_STOPS.findIndex((s) => s.id === stopId);
    if (idx < 0) return;
    const stop = JOURNEY_STOPS[idx];
    const targetPt = stop.pathPoints[stop.pathPoints.length - 1];

    if (instant) {
      characterPose.x = targetPt[0];
      characterPose.y = targetPt[1];
      characterPose.z = targetPt[2];
      characterPose.yaw = stop.arrivalYaw;
      characterPose.speed = 0;
      characterPose.anim = stop.arrivalAnimation;
      set((s) => ({
        mode: "guided",
        phase: idx === JOURNEY_STOPS.length - 1 ? "completed" : "presenting",
        currentStopIndex: idx,
        activeProjectId: stop.projectId ?? null,
        projectOpenedManually: false,
        dwellProgress: 0,
        teleportNonce: s.teleportNonce + 1,
      }));
    } else {
      set({
        mode: "guided",
        phase: "walking",
        currentStopIndex: idx,
        activeProjectId: null,
        projectOpenedManually: false,
        dwellProgress: 0,
      });
    }
  },

  replayJourney: () => {
    const spawn = JOURNEY_STOPS[0].pathPoints[0];
    characterPose.x = spawn[0];
    characterPose.y = spawn[1];
    characterPose.z = spawn[2];
    characterPose.yaw = JOURNEY_STOPS[0].arrivalYaw;
    characterPose.speed = 0;
    characterPose.anim = "wave";

    set((s) => ({
      mode: "guided",
      phase: "walking",
      currentStopIndex: 1,
      activeProjectId: null,
      projectOpenedManually: false,
      dwellProgress: 0,
      teleportNonce: s.teleportNonce + 1,
    }));
  },

  restartFromBeginning: () => {
    const spawn = JOURNEY_STOPS[0].pathPoints[0];
    characterPose.x = spawn[0];
    characterPose.y = spawn[1];
    characterPose.z = spawn[2];
    characterPose.yaw = JOURNEY_STOPS[0].arrivalYaw;
    characterPose.speed = 0;
    characterPose.anim = "wave";

    set((s) => ({
      mode: "guided",
      phase: "welcome",
      currentStopIndex: 0,
      activeProjectId: null,
      projectOpenedManually: false,
      dwellProgress: 0,
      teleportNonce: s.teleportNonce + 1,
    }));
  },

  setMode: (mode) => {
    if (mode === "manual") {
      characterPose.anim = "idle";
      set({ mode: "manual", phase: "manual", activeProjectId: null });
    } else {
      set({
        mode: "guided",
        phase: "presenting",
        activeProjectId: null,
        projectOpenedManually: false,
      });
    }
  },

  setPhase: (phase) => set({ phase }),

  setDwellProgress: (dwellProgress) => set({ dwellProgress }),

  openProjectShowcase: (projectId, manual = true) => {
    characterPose.anim = "interact";
    const matchIdx = JOURNEY_STOPS.findIndex((s) => s.projectId === projectId);
    set((s) => ({
      activeProjectId: projectId,
      projectOpenedManually: manual,
      currentStopIndex: matchIdx >= 0 ? matchIdx : s.currentStopIndex,
      phase: manual ? (s.mode === "manual" ? "manual" : "paused") : "presenting",
    }));
  },

  closeProjectShowcase: (continueTour = true) => {
    const { mode, currentStopIndex, projectOpenedManually } = get();
    if (mode === "manual") {
      characterPose.anim = "idle";
      set({ activeProjectId: null, projectOpenedManually: false, phase: "manual" });
      return;
    }

    if (continueTour && !projectOpenedManually) {
      const nextIdx = Math.min(currentStopIndex + 1, JOURNEY_STOPS.length - 1);
      if (currentStopIndex >= JOURNEY_STOPS.length - 1) {
        set({
          activeProjectId: null,
          projectOpenedManually: false,
          phase: "completed",
        });
      } else {
        set({
          activeProjectId: null,
          projectOpenedManually: false,
          currentStopIndex: nextIdx,
          phase: "walking",
          dwellProgress: 0,
        });
      }
    } else {
      set({
        activeProjectId: null,
        projectOpenedManually: false,
        phase: "presenting",
      });
    }
  },

  toggleVoice: () => set((s) => ({ voiceEnabled: !s.voiceEnabled })),

  setMobileMove: (x, y) => set({ mobileMove: { x, y } }),
}));
