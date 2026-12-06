import type { VerificationTier } from "./data";

export type JourneyStopId =
  | "spawn-plaza"
  | "education"
  | "experience"
  | "network-engineering"
  | "network-security"
  | "project-ai-security"
  | "project-insightflow"
  | "project-career-copilot"
  | "project-voice-johan"
  | "project-forecasting"
  | "project-ecommerce"
  | "project-gensoft"
  | "research-innovation"
  | "contact-skydeck";

export type DistrictCategory =
  | "spawn"
  | "education"
  | "experience"
  | "network-engineering"
  | "network-security"
  | "ai-engineering"
  | "software-engineering"
  | "research-innovation"
  | "contact";

export interface JourneyStop {
  id: JourneyStopId;
  order: number;
  title: string;
  districtLabel: string;
  districtCategory: DistrictCategory;
  /** Waypoints Sudhanva walks through along roads/sidewalks to arrive at this stop */
  pathPoints: [number, number, number][];
  /** Direction Sudhanva faces when arriving at the stop (radians around Y) */
  arrivalYaw: number;
  /** Offset from character position for the camera when presenting this stop */
  cameraOffset: [number, number, number];
  /** Offset from character position for the camera lookAt target */
  lookAtOffset: [number, number, number];
  /** Associated project ID if this stop presents a Project Skyscraper */
  projectId?: string;
  /** Animation to trigger on arrival */
  arrivalAnimation: "wave" | "interact" | "idle";
  /** Narration subtitle spoken/displayed at this stop */
  narration: string;
  /** Short badge indicating verification tier of this domain */
  tierBadge?: VerificationTier;
  /** How long (ms) auto-tour pauses at this non-project stop before continuing */
  dwellMs: number;
}

export interface BuildingCollider {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface SkyscraperVisualSpec {
  projectId: string;
  position: [number, number, number];
  doorPosition: [number, number, number];
  width: number;
  depth: number;
  height: number;
  primaryColor: string;
  accentColor: string;
  emissiveColor: string;
  crownStyle: "spire" | "stepped" | "beacon" | "fins" | "modular" | "sloped";
  facing: "north" | "south" | "east" | "west";
}

export const CITY_BOUNDS = {
  minX: -66,
  maxX: 66,
  minZ: -84,
  maxZ: 46,
};

/** Axis-aligned colliders for manual exploration mode so Sudhanva walks around buildings */
export const BUILDING_COLLIDERS: BuildingCollider[] = [
  // Central fountain & terraced plaza steps
  { id: "fountain-terrace", minX: -4.2, maxX: 4.2, minZ: 21.8, maxZ: 27.6 },
  // Education & Experience (moved to wider plaza wings for clean skyline vista)
  { id: "education-hall", minX: -30.5, maxX: -17.5, minZ: 23.5, maxZ: 34.5 },
  { id: "experience-office", minX: 17.5, maxX: 30.5, minZ: 23.5, maxZ: 34.5 },
  // Network Engineering & Security Hubs
  { id: "network-hub", minX: -56.5, maxX: -39.5, minZ: -8.5, maxZ: 4.5 },
  { id: "security-gateway", minX: -24.5, maxX: -11.5, minZ: -7.5, maxZ: 3.5 },
  // Project Skyscrapers & Companions
  { id: "ai-security-system", minX: -23.5, maxX: -12.5, minZ: -37.5, maxZ: -26.5 },
  { id: "insight-flow-agent", minX: 12.0, maxX: 24.0, minZ: -8.0, maxZ: 4.0 },
  { id: "ai-career-copilot", minX: 12.5, maxX: 23.5, minZ: -37.5, maxZ: -26.5 },
  { id: "ai-voice-assistant", minX: 40.5, maxX: 51.5, minZ: -7.5, maxZ: 3.5 },
  { id: "time-series-forecasting", minX: 40.5, maxX: 51.5, minZ: -37.5, maxZ: -26.5 },
  { id: "qa-da-agent", minX: 55.0, maxX: 63.0, minZ: -6.0, maxZ: 2.0 },
  { id: "drug-safety-dashboard", minX: 55.0, maxX: 63.0, minZ: -36.0, maxZ: -28.0 },
  { id: "time-series-analysis-dashboard", minX: 41.5, maxX: 50.5, minZ: -64.5, maxZ: -55.5 },
  { id: "ecommerce-backend-api", minX: -53.5, maxX: -42.5, minZ: -37.5, maxZ: -26.5 },
  { id: "systems-pavilion", minX: -64.0, maxX: -56.0, minZ: -36.0, maxZ: -28.0 },
  { id: "gensoft-ai-labs", minX: -53.5, maxX: -42.5, minZ: -65.5, maxZ: -54.5 },
  { id: "healthcare-dashboard-powerbi", minX: -64.0, maxX: -56.0, minZ: -64.0, maxZ: -56.0 },
  { id: "spiral-galaxy-sim", minX: -23.0, maxX: -13.0, minZ: -65.0, maxZ: -55.0 },
  // Research Dome
  { id: "research-dome", minX: 10.5, maxX: 25.5, minZ: -66.5, maxZ: -53.5 },
];

export const FLAGSHIP_SKYSCRAPERS: SkyscraperVisualSpec[] = [
  {
    projectId: "ai-security-system",
    position: [-18, 0, -32],
    doorPosition: [-12.2, 0.15, -32],
    width: 10,
    depth: 10,
    height: 30,
    primaryColor: "#161d2f",
    accentColor: "#f43f5e",
    emissiveColor: "#fb7185",
    crownStyle: "spire",
    facing: "east",
  },
  {
    projectId: "insight-flow-agent",
    position: [18, 0, -2],
    doorPosition: [11.5, 0.15, -2],
    width: 11,
    depth: 11,
    height: 36,
    primaryColor: "#162038",
    accentColor: "#6366f1",
    emissiveColor: "#818cf8",
    crownStyle: "stepped",
    facing: "west",
  },
  {
    projectId: "ai-career-copilot",
    position: [18, 0, -32],
    doorPosition: [12.0, 0.15, -32],
    width: 10,
    depth: 10,
    height: 28,
    primaryColor: "#1b1c36",
    accentColor: "#8b5cf6",
    emissiveColor: "#a78bfa",
    crownStyle: "beacon",
    facing: "west",
  },
  {
    projectId: "ai-voice-assistant",
    position: [46, 0, -2],
    doorPosition: [40.0, 0.15, -2],
    width: 10,
    depth: 10,
    height: 27,
    primaryColor: "#132638",
    accentColor: "#14b8a6",
    emissiveColor: "#2dd4bf",
    crownStyle: "fins",
    facing: "west",
  },
  {
    projectId: "time-series-forecasting",
    position: [46, 0, -32],
    doorPosition: [40.0, 0.15, -32],
    width: 10,
    depth: 10,
    height: 25,
    primaryColor: "#132934",
    accentColor: "#10b981",
    emissiveColor: "#34d399",
    crownStyle: "sloped",
    facing: "west",
  },
  {
    projectId: "ecommerce-backend-api",
    position: [-48, 0, -32],
    doorPosition: [-42.0, 0.15, -32],
    width: 10,
    depth: 10,
    height: 29,
    primaryColor: "#1e2433",
    accentColor: "#f59e0b",
    emissiveColor: "#fbbf24",
    crownStyle: "modular",
    facing: "east",
  },
  {
    projectId: "gensoft-ai-labs",
    position: [-48, 0, -60],
    doorPosition: [-42.0, 0.15, -60],
    width: 10,
    depth: 10,
    height: 24,
    primaryColor: "#172336",
    accentColor: "#38bdf8",
    emissiveColor: "#7dd3fc",
    crownStyle: "stepped",
    facing: "east",
  },
];

export interface CompanionProjectSpec {
  projectId: string;
  position: [number, number, number];
  width: number;
  depth: number;
  height: number;
  accentColor: string;
}

export const COMPANION_PROJECT_BUILDINGS: CompanionProjectSpec[] = [
  {
    projectId: "qa-da-agent",
    position: [59, 0, -2],
    width: 7.5,
    depth: 7.5,
    height: 11,
    accentColor: "#818cf8",
  },
  {
    projectId: "drug-safety-dashboard",
    position: [59, 0, -32],
    width: 7.5,
    depth: 7.5,
    height: 10,
    accentColor: "#10b981",
  },
  {
    projectId: "time-series-analysis-dashboard",
    position: [46, 0, -60],
    width: 8,
    depth: 8,
    height: 12,
    accentColor: "#14b8a6",
  },
  {
    projectId: "spiral-galaxy-sim",
    position: [-18, 0, -60],
    width: 9,
    depth: 9,
    height: 13,
    accentColor: "#a855f7",
  },
  {
    projectId: "healthcare-dashboard-powerbi",
    position: [-60, 0, -60],
    width: 7.5,
    depth: 7.5,
    height: 9,
    accentColor: "#f59e0b",
  },
];

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    id: "spawn-plaza",
    order: 0,
    title: "Spawn Plaza",
    districtLabel: "Central Plaza",
    districtCategory: "spawn",
    pathPoints: [[0, 0.15, 35]],
    arrivalYaw: Math.PI - 0.22,
    cameraOffset: [1.1, 3.2, 6.8],
    lookAtOffset: [0, 4.2, -26],
    arrivalAnimation: "wave",
    narration:
      "Hey! I'm Sudhanva. Welcome to my world! I'm a Network Engineering postgraduate focused on building secure, intelligent, and scalable systems across networking, cybersecurity, and AI.",
    dwellMs: 5500,
  },
  {
    id: "education",
    order: 1,
    title: "Education Quarter",
    districtLabel: "University Hall",
    districtCategory: "education",
    pathPoints: [
      [-6.5, 0.15, 34],
      [-15.5, 0.15, 29.5],
    ],
    arrivalYaw: -Math.PI / 2,
    cameraOffset: [7.0, 4.8, 8.8],
    lookAtOffset: [-5.5, 3.0, 0],
    arrivalAnimation: "interact",
    tierBadge: "studying",
    narration:
      "First stop: Education Quarter. I am pursuing my M.Tech. in Computer Network Engineering at R V College of Engineering, Bengaluru (2026–2028), building on my B.E. in CSE (Data Science) with an 8.18 CGPA.",
    dwellMs: 8500,
  },
  {
    id: "experience",
    order: 2,
    title: "Experience Tower",
    districtLabel: "Inventeron Office",
    districtCategory: "experience",
    pathPoints: [
      [-6.5, 0.15, 34],
      [6.5, 0.15, 34],
      [15.5, 0.15, 29.5],
    ],
    arrivalYaw: Math.PI / 2,
    cameraOffset: [-7.0, 4.8, 8.8],
    lookAtOffset: [5.5, 3.0, 0],
    arrivalAnimation: "interact",
    tierBadge: "verified",
    narration:
      "Across the plaza is Experience Tower. At Inventeron Technologies in Bengaluru, I served as an Artificial Intelligence Intern building a full-stack React and Python sales forecasting platform using Prophet, TimeGPT, and deep learning.",
    dwellMs: 8500,
  },
  {
    id: "network-engineering",
    order: 3,
    title: "Network Engineering District",
    districtLabel: "Topology & Protocol Hub",
    districtCategory: "network-engineering",
    pathPoints: [
      [6.5, 0.15, 19],
      [-6.5, 0.15, 19],
      [-37, 0.15, 19],
      [-37.5, 0.15, 2],
    ],
    arrivalYaw: -Math.PI / 2,
    cameraOffset: [7.5, 5.2, 8.5],
    lookAtOffset: [-6, 2.5, -1],
    arrivalAnimation: "interact",
    tierBadge: "studying",
    narration:
      "Welcome to the Network Engineering District. Building on verified TCP/HTTPS/IP and HTTP/JSON backend foundations, my M.Tech. focus deepens across network infrastructure, routing and switching, and distributed systems architecture.",
    dwellMs: 8500,
  },
  {
    id: "network-security",
    order: 4,
    title: "Network Security District",
    districtLabel: "SOC & Defense Gateway",
    districtCategory: "network-security",
    pathPoints: [
      [-28, 0.15, 6],
      [-10.5, 0.15, 6],
      [-10.2, 0.15, -2],
    ],
    arrivalYaw: -Math.PI / 2,
    cameraOffset: [6.5, 4.6, 8.2],
    lookAtOffset: [-5, 2.6, 0],
    arrivalAnimation: "interact",
    tierBadge: "exploring",
    narration:
      "Entering the Network Security District. Here I combine practical API hardening—JWT authentication, input validation, and execution sandboxing—with ongoing postgraduate study in traffic analysis, intrusion and DDoS mitigation, eBPF, and cryptography.",
    dwellMs: 8500,
  },
  {
    id: "project-ai-security",
    order: 5,
    title: "AI Security System",
    districtLabel: "Network Security Skyscraper",
    districtCategory: "network-security",
    pathPoints: [
      [-5.5, 0.15, -2],
      [-5.5, 0.15, -32],
      [-11.8, 0.15, -32],
    ],
    arrivalYaw: -Math.PI / 2,
    cameraOffset: [7.5, 5.5, 9.5],
    lookAtOffset: [-4.5, 6, 0],
    projectId: "ai-security-system",
    arrivalAnimation: "interact",
    tierBadge: "verified",
    narration:
      "Stepping inside the AI Security System tower: a multi-model threat detection pipeline uniting YOLOv8, MediaPipe Pose and Face Mesh, MOG2 motion pre-filtering for 2 to 3x FPS speedup, weighted threat scoring, and automated SMTP alerts.",
    dwellMs: 10000,
  },
  {
    id: "project-insightflow",
    order: 6,
    title: "InsightFlow Agent",
    districtLabel: "AI Engineering Skyscraper",
    districtCategory: "ai-engineering",
    pathPoints: [
      [-5.5, 0.15, -32],
      [-5.5, 0.15, -19],
      [5.5, 0.15, -19],
      [5.5, 0.15, -2],
      [11.4, 0.15, -2],
    ],
    arrivalYaw: Math.PI / 2,
    cameraOffset: [-7.5, 5.8, 9.5],
    lookAtOffset: [4.5, 7, 0],
    projectId: "insight-flow-agent",
    arrivalAnimation: "interact",
    tierBadge: "verified",
    narration:
      "Welcome to AI Engineering District's flagship InsightFlow tower. It translates natural-language questions into executable pandas code inside an isolated sandboxed runtime, protecting the host environment via FastAPI, SQLite, and React.",
    dwellMs: 10000,
  },
  {
    id: "project-career-copilot",
    order: 7,
    title: "AI Career Copilot",
    districtLabel: "AI Engineering Skyscraper",
    districtCategory: "ai-engineering",
    pathPoints: [
      [5.5, 0.15, -2],
      [5.5, 0.15, -32],
      [11.8, 0.15, -32],
    ],
    arrivalYaw: Math.PI / 2,
    cameraOffset: [-7.2, 5.2, 9.0],
    lookAtOffset: [4.5, 5.5, 0],
    projectId: "ai-career-copilot",
    arrivalAnimation: "interact",
    tierBadge: "verified",
    narration:
      "Inside AI Career Copilot: combining Sentence-Transformers semantic ATS scoring, local Ollama Llama 3 inference, JWT authentication, and SlowAPI rate limiting over FastAPI and PostgreSQL.",
    dwellMs: 9500,
  },
  {
    id: "project-voice-johan",
    order: 8,
    title: "AI Voice Assistant (Johan)",
    districtLabel: "AI Engineering Skyscraper",
    districtCategory: "ai-engineering",
    pathPoints: [
      [5.5, 0.15, -32],
      [5.5, 0.15, -19],
      [34, 0.15, -19],
      [34, 0.15, -2],
      [39.8, 0.15, -2],
    ],
    arrivalYaw: Math.PI / 2,
    cameraOffset: [-7.0, 5.2, 9.0],
    lookAtOffset: [4.5, 5.5, 0],
    projectId: "ai-voice-assistant",
    arrivalAnimation: "interact",
    tierBadge: "verified",
    narration:
      "Here is Johan, a real-time local voice companion streaming Silero VAD, GPU Whisper ASR, SpeechBrain emotion recognition, Ollama Mistral tokens, and Piper TTS over FastAPI WebSockets.",
    dwellMs: 9500,
  },
  {
    id: "project-forecasting",
    order: 9,
    title: "Time Series Forecasting DL",
    districtLabel: "AI & Forecasting Tower",
    districtCategory: "ai-engineering",
    pathPoints: [
      [34, 0.15, -2],
      [34, 0.15, -32],
      [39.8, 0.15, -32],
    ],
    arrivalYaw: Math.PI / 2,
    cameraOffset: [-7.0, 5.0, 8.8],
    lookAtOffset: [4.5, 5.2, 0],
    projectId: "time-series-forecasting",
    arrivalAnimation: "interact",
    tierBadge: "verified",
    narration:
      "Inside the Forecasting Tower: a full-stack React and Python forecasting application comparing Prophet, TimeGPT, and deep learning sales forecasts—flanked in this block by Drug Safety and TimesFM drift-monitoring systems.",
    dwellMs: 9500,
  },
  {
    id: "project-ecommerce",
    order: 10,
    title: "E-Commerce Backend API",
    districtLabel: "Software Engineering Skyscraper",
    districtCategory: "software-engineering",
    pathPoints: [
      [34, 0.15, -32],
      [34, 0.15, -19],
      [-34, 0.15, -19],
      [-34, 0.15, -32],
      [-41.8, 0.15, -32],
    ],
    arrivalYaw: -Math.PI / 2,
    cameraOffset: [7.5, 5.4, 9.2],
    lookAtOffset: [-4.5, 5.5, 0],
    projectId: "ecommerce-backend-api",
    arrivalAnimation: "interact",
    tierBadge: "verified",
    narration:
      "Crossing into the Software Engineering District. The E-Commerce Backend tower showcases modular FastAPI routers, strict input validation, SQLAlchemy ORM, a normalized PostgreSQL schema, and Docker containerization.",
    dwellMs: 9500,
  },
  {
    id: "project-gensoft",
    order: 11,
    title: "GENSOFT AI LABS & Systems",
    districtLabel: "Software Engineering District",
    districtCategory: "software-engineering",
    pathPoints: [
      [-34, 0.15, -32],
      [-34, 0.15, -60],
      [-41.8, 0.15, -60],
    ],
    arrivalYaw: -Math.PI / 2,
    cameraOffset: [7.2, 5.0, 8.8],
    lookAtOffset: [-4.5, 5.0, 0],
    projectId: "gensoft-ai-labs",
    arrivalAnimation: "interact",
    tierBadge: "verified",
    narration:
      "At GENSOFT AI LABS tower: production Next.js 14 TypeScript delivery with automated SMTP and Twilio notifications—alongside Spiral 3D WebGL shaders, Power BI analytics, and our pytest testing pavilion.",
    dwellMs: 9000,
  },
  {
    id: "research-innovation",
    order: 12,
    title: "Research & Innovation District",
    districtLabel: "Postgraduate Research Dome",
    districtCategory: "research-innovation",
    pathPoints: [
      [-34, 0.15, -60],
      [-34, 0.15, -53],
      [6.5, 0.15, -53],
      [8.5, 0.15, -59],
    ],
    arrivalYaw: Math.PI / 2,
    cameraOffset: [-6.5, 4.8, 8.5],
    lookAtOffset: [6, 3.0, 0],
    arrivalAnimation: "interact",
    tierBadge: "exploring",
    narration:
      "Welcome to the Research & Innovation Dome. Here my M.Tech. research explores post-quantum cryptography, eBPF Linux packet telemetry, DDoS mitigation, and resilient agentic systems—guided by engineering discipline and continuous learning.",
    dwellMs: 9000,
  },
  {
    id: "contact-skydeck",
    order: 13,
    title: "Contact Skydeck",
    districtLabel: "City Overlook Rooftop",
    districtCategory: "contact",
    pathPoints: [
      [6.5, 0.15, -53],
      [0, 0.15, -53],
      [0, 0.15, -62],
      [0, 1.65, -67],
      [0, 3.2, -73.5],
    ],
    arrivalYaw: 0,
    cameraOffset: [0, 4.2, 9.5],
    lookAtOffset: [0, 1.6, -2],
    arrivalAnimation: "wave",
    narration:
      "We've reached the Contact Skydeck overlooking the entire city. Thank you for exploring my journey—connect with me via GitHub, LinkedIn, Email, or download my resume right here!",
    dwellMs: 12000,
  },
];

/** Helper to compute cumulative path length and interpolate smoothly along pathPoints */
export function getStopById(id: JourneyStopId): JourneyStop {
  return JOURNEY_STOPS.find((s) => s.id === id) ?? JOURNEY_STOPS[0];
}
