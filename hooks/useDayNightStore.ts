import { create } from "zustand";

export type DayNightMode = "auto" | "day" | "night";

/** Mutable 60fps lighting telemetry shared across 3D systems without React re-renders */
export const dayNightState = {
  /** 0.0 = Dawn, 0.25 = Noon Day, 0.5 = Sunset/Dusk, 0.75 = Cobalt Twilight Night */
  timeOfDay: 0.44,
  /** 0 = bright day, 1 = full twilight/night */
  nightFactor: 0.35,
};

interface DayNightStore {
  mode: DayNightMode;
  displayLabel: "Day" | "Sunset" | "Night" | "Dawn";
  setMode: (mode: DayNightMode) => void;
  setDisplayLabel: (label: "Day" | "Sunset" | "Night" | "Dawn") => void;
}

export const useDayNightStore = create<DayNightStore>((set) => ({
  mode: "auto",
  displayLabel: "Sunset",
  setMode: (mode) => {
    if (mode === "day") {
      dayNightState.timeOfDay = 0.25;
      dayNightState.nightFactor = 0.0;
      set({ mode, displayLabel: "Day" });
    } else if (mode === "night") {
      dayNightState.timeOfDay = 0.75;
      dayNightState.nightFactor = 1.0;
      set({ mode, displayLabel: "Night" });
    } else {
      set({ mode });
    }
  },
  setDisplayLabel: (displayLabel) => set({ displayLabel }),
}));
