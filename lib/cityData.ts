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
  pathPoints: [number, number, number][];
  arrivalYaw: number;
  cameraOffset: [number, number, number];
  lookAtOffset: [number, number, number];
  projectId?: string;
  arrivalAnimation: "wave" | "interact" | "idle";
  narration: string;
  tierBadge?: VerificationTier;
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
  minX: -115,
  maxX: 115,
  minZ: -136,
  maxZ: 74,
};

export const BUS_STOPS: {
  id: string;
  position: [number, number, number];
  rotY: number;
  label: string;
}[] = [
  { id: "bus-central-w", position: [-8.4, 0.15, 6], rotY: Math.PI / 2, label: "Central Security Stop" },
  { id: "bus-central-e", position: [8.4, 0.15, -14], rotY: -Math.PI / 2, label: "AI District Stop" },
  { id: "bus-west", position: [-51.0, 0.15, -10], rotY: -Math.PI / 2, label: "Network Hub Stop" },
  { id: "bus-east", position: [51.0, 0.15, -60], rotY: Math.PI / 2, label: "Forecasting Stop" },
];

export const BUILDING_COLLIDERS: BuildingCollider[] = [
  // Central Fountain Terrace
  { id: "fountain-terrace", minX: -7.2, maxX: 7.2, minZ: 36.8, maxZ: 51.2 },
  // Education & Experience on spacious Plaza Wings
  { id: "education-hall", minX: -47.5, maxX: -32.5, minZ: 49.5, maxZ: 62.5 },
  { id: "experience-office", minX: 32.5, maxX: 47.5, minZ: 49.5, maxZ: 62.5 },
  // Network Engineering & Security Hubs
  { id: "network-hub", minX: -95.5, maxX: -76.5, minZ: -9.5, maxZ: 5.5 },
  { id: "security-gateway", minX: -39.5, maxX: -24.5, minZ: -8.5, maxZ: 4.5 },
  // Project Skyscrapers & Exhibition Labs
  { id: "ai-security-system", minX: -38.5, maxX: -25.5, minZ: -67.5, maxZ: -54.5 },
  { id: "insight-flow-agent", minX: 25.5, maxX: 38.5, minZ: -8.5, maxZ: 4.5 },
  { id: "ai-career-copilot", minX: 25.5, maxX: 38.5, minZ: -67.5, maxZ: -54.5 },
  { id: "ai-voice-assistant", minX: 77.5, maxX: 90.5, minZ: -8.5, maxZ: 4.5 },
  { id: "time-series-forecasting", minX: 77.5, maxX: 90.5, minZ: -67.5, maxZ: -54.5 },
  { id: "qa-da-agent", minX: 99.5, maxX: 108.5, minZ: -6.5, maxZ: 2.5 },
  { id: "drug-safety-dashboard", minX: 99.5, maxX: 108.5, minZ: -65.5, maxZ: -56.5 },
  { id: "time-series-analysis-dashboard", minX: 78.5, maxX: 89.5, minZ: -109.5, maxZ: -98.5 },
  { id: "ecommerce-backend-api", minX: -92.5, maxX: -79.5, minZ: -67.5, maxZ: -54.5 },
  { id: "systems-pavilion", minX: -108.5, maxX: -99.5, minZ: -65.5, maxZ: -56.5 },
  { id: "gensoft-ai-labs", minX: -92.5, maxX: -79.5, minZ: -110.5, maxZ: -97.5 },
  { id: "healthcare-dashboard-powerbi", minX: -108.5, maxX: -99.5, minZ: -108.5, maxZ: -99.5 },
  { id: "spiral-galaxy-sim", minX: -37.5, maxX: -26.5, minZ: -109.5, maxZ: -98.5 },
  // Research Dome
  { id: "research-dome", minX: 23.5, maxX: 40.5, minZ: -111.5, maxZ: -96.5 },
];

export const FLAGSHIP_SKYSCRAPERS: SkyscraperVisualSpec[] = [
  {
    projectId: "ai-security-system",
    position: [-32, 0, -61],
    doorPosition: [-25.2, 0.15, -61],
    width: 11.5,
    depth: 11.5,
    height: 36,
    primaryColor: "#142357",
    accentColor: "#f43f97",
    emissiveColor: "#f43f97",
    crownStyle: "spire",
    facing: "east",
  },
  {
    projectId: "insight-flow-agent",
    position: [32, 0, -2],
    doorPosition: [24.8, 0.15, -2],
    width: 12,
    depth: 12,
    height: 44,
    primaryColor: "#162966",
    accentColor: "#38bdf8",
    emissiveColor: "#38bdf8",
    crownStyle: "stepped",
    facing: "west",
  },
  {
    projectId: "ai-career-copilot",
    position: [32, 0, -61],
    doorPosition: [25.2, 0.15, -61],
    width: 11.5,
    depth: 11.5,
    height: 34,
    primaryColor: "#1c2763",
    accentColor: "#8b5cf6",
    emissiveColor: "#a78bfa",
    crownStyle: "beacon",
    facing: "west",
  },
  {
    projectId: "ai-voice-assistant",
    position: [84, 0, -2],
    doorPosition: [77.2, 0.15, -2],
    width: 11.5,
    depth: 11.5,
    height: 33,
    primaryColor: "#13295e",
    accentColor: "#38bdf8",
    emissiveColor: "#38bdf8",
    crownStyle: "fins",
    facing: "west",
  },
  {
    projectId: "time-series-forecasting",
    position: [84, 0, -61],
    doorPosition: [77.2, 0.15, -61],
    width: 11.5,
    depth: 11.5,
    height: 30,
    primaryColor: "#132d5e",
    accentColor: "#14b8a6",
    emissiveColor: "#2dd4bf",
    crownStyle: "sloped",
    facing: "west",
  },
  {
    projectId: "ecommerce-backend-api",
    position: [-86, 0, -61],
    doorPosition: [-79.2, 0.15, -61],
    width: 11.5,
    depth: 11.5,
    height: 35,
    primaryColor: "#1a2961",
    accentColor: "#fb923c",
    emissiveColor: "#fbbf24",
    crownStyle: "modular",
    facing: "east",
  },
  {
    projectId: "gensoft-ai-labs",
    position: [-86, 0, -104],
    doorPosition: [-79.2, 0.15, -104],
    width: 11.5,
    depth: 11.5,
    height: 29,
    primaryColor: "#162963",
    accentColor: "#f43f97",
    emissiveColor: "#f472b6",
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
    position: [104, 0, -2],
    width: 8,
    depth: 8,
    height: 12,
    accentColor: "#8b5cf6",
  },
  {
    projectId: "drug-safety-dashboard",
    position: [104, 0, -61],
    width: 8,
    depth: 8,
    height: 11,
    accentColor: "#14b8a6",
  },
  {
    projectId: "time-series-analysis-dashboard",
    position: [84, 0, -104],
    width: 9,
    depth: 9,
    height: 14,
    accentColor: "#38bdf8",
  },
  {
    projectId: "spiral-galaxy-sim",
    position: [-32, 0, -104],
    width: 10,
    depth: 10,
    height: 15,
    accentColor: "#f43f97",
  },
  {
    projectId: "healthcare-dashboard-powerbi",
    position: [-104, 0, -104],
    width: 8,
    depth: 8,
    height: 10,
    accentColor: "#fb923c",
  },
];

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    id: "spawn-plaza",
    order: 0,
    title: "Spawn Plaza",
    districtLabel: "Central Plaza",
    districtCategory: "spawn",
    pathPoints: [[0, 0.15, 62]],
    arrivalYaw: Math.PI - 0.18,
    cameraOffset: [1.5, 3.6, 8.2],
    lookAtOffset: [0, 5.2, -38],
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
      [-10, 0.15, 60],
      [-28.5, 0.15, 56],
    ],
    arrivalYaw: -Math.PI / 2,
    cameraOffset: [9.5, 5.8, 10.5],
    lookAtOffset: [-8.5, 3.6, 0],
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
      [-10, 0.15, 56],
      [10, 0.15, 56],
      [28.5, 0.15, 56],
    ],
    arrivalYaw: Math.PI / 2,
    cameraOffset: [-9.5, 5.8, 10.5],
    lookAtOffset: [8.5, 3.6, 0],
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
      [10, 0.15, 56],
      [10, 0.15, 29],
      [-65.5, 0.15, 29],
      [-65.5, 0.15, 2],
      [-72, 0.15, -2],
    ],
    arrivalYaw: -Math.PI / 2,
    cameraOffset: [10.0, 6.2, 10.5],
    lookAtOffset: [-10, 3.5, 0],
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
      [-51, 0.15, 9],
      [-21, 0.15, 9],
      [-21, 0.15, -2],
    ],
    arrivalYaw: -Math.PI / 2,
    cameraOffset: [8.5, 5.5, 9.5],
    lookAtOffset: [-7.5, 3.5, 0],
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
      [-8.5, 0.15, -2],
      [-8.5, 0.15, -61],
      [-22, 0.15, -61],
    ],
    arrivalYaw: -Math.PI / 2,
    cameraOffset: [9.5, 6.5, 11.5],
    lookAtOffset: [-7.5, 7.5, 0],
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
      [-8.5, 0.15, -61],
      [-8.5, 0.15, -35],
      [8.5, 0.15, -35],
      [8.5, 0.15, -2],
      [21.5, 0.15, -2],
    ],
    arrivalYaw: Math.PI / 2,
    cameraOffset: [-9.5, 6.8, 11.5],
    lookAtOffset: [7.5, 8.5, 0],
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
      [8.5, 0.15, -2],
      [8.5, 0.15, -61],
      [22, 0.15, -61],
    ],
    arrivalYaw: Math.PI / 2,
    cameraOffset: [-9.0, 6.2, 11.0],
    lookAtOffset: [7.0, 7.0, 0],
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
      [8.5, 0.15, -61],
      [8.5, 0.15, -35],
      [65.5, 0.15, -35],
      [65.5, 0.15, -2],
      [74, 0.15, -2],
    ],
    arrivalYaw: Math.PI / 2,
    cameraOffset: [-9.0, 6.2, 11.0],
    lookAtOffset: [7.0, 7.0, 0],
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
      [65.5, 0.15, -2],
      [65.5, 0.15, -61],
      [74, 0.15, -61],
    ],
    arrivalYaw: Math.PI / 2,
    cameraOffset: [-9.0, 6.0, 10.8],
    lookAtOffset: [7.0, 6.5, 0],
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
      [65.5, 0.15, -61],
      [65.5, 0.15, -35],
      [-65.5, 0.15, -35],
      [-65.5, 0.15, -61],
      [-76, 0.15, -61],
    ],
    arrivalYaw: -Math.PI / 2,
    cameraOffset: [9.5, 6.4, 11.2],
    lookAtOffset: [-7.5, 7.0, 0],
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
      [-65.5, 0.15, -61],
      [-65.5, 0.15, -104],
      [-76, 0.15, -104],
    ],
    arrivalYaw: -Math.PI / 2,
    cameraOffset: [9.0, 6.0, 10.8],
    lookAtOffset: [-7.0, 6.5, 0],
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
      [-65.5, 0.15, -88],
      [8.5, 0.15, -88],
      [18.5, 0.15, -102],
    ],
    arrivalYaw: Math.PI / 2,
    cameraOffset: [-8.5, 5.8, 10.5],
    lookAtOffset: [8, 3.8, 0],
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
      [8.5, 0.15, -88],
      [0, 0.15, -88],
      [0, 0.15, -104],
      [0, 1.68, -110],
      [0, 3.2, -119],
    ],
    arrivalYaw: 0,
    cameraOffset: [0, 4.8, 11.2],
    lookAtOffset: [0, 2.2, 6],
    arrivalAnimation: "wave",
    narration:
      "We've reached the Contact Skydeck overlooking the entire city. Thank you for exploring my journey—connect with me via GitHub, LinkedIn, Email, or download my resume right here!",
    dwellMs: 12000,
  },
];

export function getStopById(id: JourneyStopId): JourneyStop {
  return JOURNEY_STOPS.find((s) => s.id === id) ?? JOURNEY_STOPS[0];
}
