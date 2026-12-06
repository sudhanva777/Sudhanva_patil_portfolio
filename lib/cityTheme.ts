/**
 * Centralized color palette derived directly from the user's visual references:
 * - Twilight cosmic indigo zenith -> electric cobalt mid-sky -> luminous azure horizon mist
 * - Silhouetted deep indigo/cobalt towers contrasted against glowing azure & rose-pink signage
 * - Glossy violet-slate reflective plazas with crisp rose-magenta inlaid floor lines
 * - Soft warm coral-amber accents for streetlamps, windows, and terminal buttons
 */
export const CITY_THEME = {
  sky: {
    zenith: "#091642",
    mid: "#164bc4",
    horizon: "#46b1ff",
    fog: "#1d4ea8",
    cloudDark: "#243a7a",
    cloudLight: "#3b5ba8",
  },
  ground: {
    baseTerrain: "#0d1636",
    asphalt: "#151d3b",
    plazaBase: "#242759",
    plazaAlt: "#2c306b",
    plazaGridLine: "#f43f97",
    sidewalk: "#232a54",
    curb: "#38bdf8",
  },
  architecture: {
    towerSilhouetteDark: "#122152",
    towerBody: "#162861",
    towerAccentFrame: "#1f357a",
    universityBrick: "#272e5c",
    glassReflect: "#38bdf8",
  },
  accents: {
    cyan: "#38bdf8",
    rosePink: "#f43f97",
    coralAmber: "#fb923c",
    warmGold: "#fbbf24",
    violet: "#8b5cf6",
    teal: "#14b8a6",
    emerald: "#10b981",
  },
  lighting: {
    hemiSky: "#7dd3fc",
    hemiGround: "#1e1b4b",
    sunColor: "#dbeafe",
    rimColor: "#f472b6",
    lanternGlow: "#fbbf24",
  },
} as const;
