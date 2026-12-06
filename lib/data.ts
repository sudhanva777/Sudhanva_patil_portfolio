export type Domain =
  | "Network Security"
  | "AI Engineering"
  | "Backend & Systems"
  | "Data Science"
  | "Data Analytics";

export type Complexity = "Advanced" | "Intermediate" | "Foundation";

export type VerificationTier = "verified" | "studying" | "exploring";

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
  layer: "client" | "network" | "compute" | "security" | "storage";
}

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  shortDesc: string;
  fullDesc: string;
  domain: Domain;
  districtId: "network-security" | "ai-engineering" | "software-engineering";
  complexity: Complexity;
  priorityRank: number;
  isFlagshipSkyscraper: boolean;
  techStack: string[];
  impact?: string;
  highlights: string[];
  engineeringProblem: string;
  whyItMatters: string;
  architectureNodes: ArchitectureNode[];
  architectureSummary: string;
  myImplementation: string[];
  technicalChallenges: string[];
  verifiedResults: string[];
  github?: string;
  demo?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  shortLabel: string;
  institution: string;
  location: string;
  period: string;
  status: "Ongoing" | "Completed";
  gradeLabel?: string;
  coursework: string[];
  focusAreas?: string[];
}

export interface SkillItem {
  name: string;
  tier: VerificationTier;
  context?: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: string[];
  detailedSkills?: SkillItem[];
}

export interface Certification {
  name: string;
  issuer: string;
  badge?: string;
}

export interface TechnicalFocusArea {
  id: string;
  title: string;
  tier: VerificationTier;
  summary: string;
  topics: string[];
}

export const projects: Project[] = [
  {
    id: "ai-security-system",
    title: "AI Security System",
    shortTitle: "AI SECURITY",
    domain: "Network Security",
    districtId: "network-security",
    complexity: "Advanced",
    priorityRank: 1,
    isFlagshipSkyscraper: true,
    shortDesc:
      "Multi-model real-time threat detection system combining YOLOv8 weapon detection, MediaPipe pose/face analysis, weighted threat scoring, and automated SMTP alerts.",
    fullDesc:
      "A comprehensive AI security detection system in Python. Features real-time weapon detection with YOLOv8, facial emotion recognition with MediaPipe Face Mesh, and pose-based suspicious behavior classification (fighting, falling, sneaking, loitering). Incorporates MOG2 motion pre-filtering for 2-3x FPS improvement, a weighted threat-level scoring engine, automated SMTP email alerts, and an adaptive color-coded HUD interface.",
    impact:
      "Combines 4 computer vision models with weighted threat scoring, automated SMTP alerting, and 2-3x FPS motion pre-filtering.",
    techStack: [
      "Python",
      "OpenCV",
      "YOLOv8",
      "MediaPipe",
      "PyTorch",
      "DeepFace",
      "Computer Vision",
      "SMTP",
    ],
    highlights: [
      "Multi-model vision pipeline combining YOLOv8 weapon detection and MediaPipe pose/face analysis",
      "Pose-based behavior classification detecting fighting, falling, sneaking, and loitering",
      "MOG2 motion pre-filtering boosting system processing speeds by 2-3x FPS",
      "Unified threat engine with automated SMTP email alerts and dynamic color-coded HUD",
    ],
    engineeringProblem:
      "Single-signal surveillance streams struggle to distinguish benign activity from real threats without drowning operators in false alerts or exhausting CPU/GPU compute on static frames.",
    whyItMatters:
      "Intelligent physical and perimeter security systems require low-latency multimodal fusion, efficient motion gating, and deterministic alert thresholds before triggering incident notifications.",
    architectureSummary:
      "Video Frame Stream -> MOG2 Motion Pre-Filter -> Parallel Vision Inference (YOLOv8 Weapon + MediaPipe Pose/Face + DeepFace) -> Weighted Threat-Level Engine -> Color-Coded HUD & Automated SMTP Alert Dispatch.",
    architectureNodes: [
      { id: "ingest", label: "Camera / Stream", detail: "OpenCV frame capture", layer: "client" },
      { id: "gate", label: "MOG2 Pre-Filter", detail: "Background subtraction motion gate", layer: "network" },
      { id: "models", label: "Multi-Model CV", detail: "YOLOv8 + MediaPipe + DeepFace", layer: "compute" },
      { id: "score", label: "Threat Engine", detail: "Weighted risk scoring & classification", layer: "security" },
      { id: "alert", label: "HUD & SMTP Alert", detail: "Adaptive interface + email alerts", layer: "storage" },
    ],
    myImplementation: [
      "Built the modular Python computer vision pipeline orchestrating YOLOv8 object detection alongside MediaPipe Face Mesh and Pose landmarks.",
      "Implemented MOG2 motion pre-filtering to bypass heavy model inference when scenes remain static.",
      "Engineered a weighted threat-scoring engine unifying object detections and suspicious posture classifications.",
      "Connected automated SMTP email notifications and an adaptive color-coded HUD reflecting real-time threat states.",
    ],
    technicalChallenges: [
      "Balancing inference throughput across four concurrent vision models without dropping live video responsiveness.",
      "Fusing heterogeneous model outputs (weapons, facial emotion, pose kinematics) into a coherent threat score.",
    ],
    verifiedResults: [
      "Achieved 2-3x FPS processing improvement via MOG2 motion pre-filtering.",
      "Integrates 4 distinct CV capabilities with automated SMTP threat alerting.",
    ],
    github:
      "https://github.com/sudhanva777/AI-Security-System---Full-Security-Detection-System",
    demo: undefined,
    featured: true,
  },
  {
    id: "insight-flow-agent",
    title: "Q&A Data Analysis Agent (InsightFlow)",
    shortTitle: "INSIGHTFLOW",
    domain: "AI Engineering",
    districtId: "ai-engineering",
    complexity: "Advanced",
    priorityRank: 2,
    isFlagshipSkyscraper: true,
    shortDesc:
      "Full-stack AI agent translating natural-language queries into pandas code executed inside a sandboxed Python isolation layer via FastAPI and React.",
    fullDesc:
      "Built a full-stack agent that converts natural-language questions into executable pandas code, run against uploaded datasets via a FastAPI backend and React frontend. Designed a sandboxed execution layer to safely validate and run LLM-generated code, isolating dataset analysis from the host environment. Built REST endpoints for dataset upload, querying, history, and health checks, with SQLite-backed persistence; deployed live on Vercel.",
    impact:
      "Automates dataset querying from natural language with isolated sandboxed Python execution.",
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "Groq API",
      "Pandas",
      "SQLite",
      "Docker",
      "REST APIs",
    ],
    highlights: [
      "Converts natural-language questions into executable pandas code",
      "Sandboxed execution layer to safely validate and run LLM-generated code",
      "REST endpoints for dataset upload, querying, history, and health checks",
      "SQLite-backed persistence and live frontend deployment on Vercel",
    ],
    engineeringProblem:
      "Executing raw LLM-generated Python code directly on a backend server introduces severe remote code execution and host-compromise risks, while pure LLM text answers hallucinate numerical metrics.",
    whyItMatters:
      "Safe AI tooling requires strict execution sandboxing and deterministic computation so users receive grounded results without exposing host infrastructure.",
    architectureSummary:
      "React UI -> FastAPI REST Gateway (/upload, /query, /history, /health) -> Groq LLM Code Synthesis -> Sandboxed Python Validation & Execution Layer -> Pandas Computation -> SQLite Persistence.",
    architectureNodes: [
      { id: "ui", label: "React Client", detail: "Vercel-deployed query UI", layer: "client" },
      { id: "api", label: "FastAPI REST API", detail: "Upload, query, history, health", layer: "network" },
      { id: "llm", label: "Groq LLM Agent", detail: "NL to pandas translation", layer: "compute" },
      { id: "sandbox", label: "Execution Sandbox", detail: "Code validation & host isolation", layer: "security" },
      { id: "db", label: "SQLite Store", detail: "Session & query persistence", layer: "storage" },
    ],
    myImplementation: [
      "Engineered a FastAPI backend exposing REST endpoints for dataset ingestion, natural-language querying, query history, and health checks.",
      "Designed a sandboxed Python execution layer to validate and run LLM-generated pandas expressions isolated from the host environment.",
      "Integrated Groq API for low-latency code generation and SQLite for query history persistence.",
      "Built and deployed the React frontend to Vercel for interactive dataset exploration.",
    ],
    technicalChallenges: [
      "Preventing unsafe imports, filesystem access, or infinite operations in dynamically generated LLM code.",
      "Keeping analytical answers grounded in actual DataFrame computations instead of LLM approximations.",
    ],
    verifiedResults: [
      "Full-stack application with isolated sandbox execution, SQLite persistence, and live Vercel deployment.",
    ],
    github: "https://github.com/sudhanva777/AI-Data-Science-Agent-AI-for-Bharat",
    demo: undefined,
    featured: true,
  },
  {
    id: "ecommerce-backend-api",
    title: "E-Commerce Backend API",
    shortTitle: "E-COMMERCE API",
    domain: "Backend & Systems",
    districtId: "software-engineering",
    complexity: "Intermediate",
    priorityRank: 3,
    isFlagshipSkyscraper: true,
    shortDesc:
      "Scalable modular RESTful backend engineered with FastAPI, PostgreSQL, SQLAlchemy ORM, strict input validation, and Docker containerization.",
    fullDesc:
      "Engineered a scalable RESTful backend application using FastAPI and PostgreSQL to support core e-commerce operations. Implemented modular APIs for product, inventory, cart, and order management with robust input validation and exception handling. Designed a normalized relational database schema using SQLAlchemy and PostgreSQL, ensuring efficient data retrieval and integrity. Containerized the application using Docker.",
    impact:
      "Delivers modular REST architecture, normalized relational integrity, and reproducible Docker containerization.",
    techStack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker",
      "REST APIs",
      "SQL",
    ],
    highlights: [
      "Modular APIs for product, inventory, cart, and order management",
      "Robust input validation and comprehensive exception handling",
      "Normalized relational database schema design using SQLAlchemy and PostgreSQL",
      "Fully containerized using Docker for scalable deployment",
    ],
    engineeringProblem:
      "Transactional commerce workflows fail under concurrent inventory, cart, and order updates if schemas are unnormalized or API boundaries lack strict validation and error handling.",
    whyItMatters:
      "Clean relational data modeling, atomic ORM transactions, and containerized service boundaries form the backbone of reliable production backend infrastructure.",
    architectureSummary:
      "HTTP/JSON Clients -> FastAPI Modular Routers (Products, Inventory, Cart, Orders) -> Input Validation & Exception Layer -> SQLAlchemy ORM -> Normalized PostgreSQL Schema (Containerized with Docker).",
    architectureNodes: [
      { id: "http", label: "HTTP/JSON API", detail: "Versioned REST endpoints", layer: "network" },
      { id: "routers", label: "FastAPI Routers", detail: "Product, Inventory, Cart, Order", layer: "compute" },
      { id: "val", label: "Validation Guard", detail: "Strict schema & exception handling", layer: "security" },
      { id: "orm", label: "SQLAlchemy ORM", detail: "Transactional relational layer", layer: "compute" },
      { id: "pg", label: "PostgreSQL + Docker", detail: "Normalized DB & isolated container", layer: "storage" },
    ],
    myImplementation: [
      "Structured modular FastAPI routers covering product catalog, inventory tracking, shopping cart, and order processing.",
      "Implemented strict request payload validation and centralized exception handling across endpoints.",
      "Designed a normalized relational schema in PostgreSQL mapped cleanly through SQLAlchemy models.",
      "Containerized the backend runtime using Docker for consistent local and cloud deployment.",
    ],
    technicalChallenges: [
      "Maintaining relational referential integrity across interconnected inventory, cart, and order entities.",
      "Enforcing clean separation between API contracts, validation rules, and ORM persistence.",
    ],
    verifiedResults: [
      "Completed modular RESTful service with normalized PostgreSQL schema and Docker container packaging.",
    ],
    github: "https://github.com/sudhanva777",
    demo: undefined,
    featured: true,
  },
  {
    id: "ai-career-copilot",
    title: "AI Career Copilot",
    shortTitle: "CAREER COPILOT",
    domain: "AI Engineering",
    districtId: "ai-engineering",
    complexity: "Advanced",
    priorityRank: 4,
    isFlagshipSkyscraper: true,
    shortDesc:
      "Secure full-stack AI platform featuring Sentence-Transformers ATS scoring, local Llama 3 interview coaching, JWT authentication, and SlowAPI rate limiting.",
    fullDesc:
      "A full-stack career platform built with FastAPI and React. Analyzes uploaded resumes using Sentence-Transformers semantic embeddings to calculate ATS scores (0–100) and extract missing skills. Integrates local Ollama (Llama 3) for contextual resume bullet improvements and role-specific mock interviews across 5 question categories with automated 0–10 scoring, radar chart analytics, and print-ready PDF reports.",
    impact:
      "Combines local zero-cost Llama 3 inference, semantic ATS scoring, JWT authentication, and SlowAPI rate limiting.",
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "Ollama",
      "Llama 3",
      "Sentence-Transformers",
      "spaCy",
      "PostgreSQL",
      "Docker",
    ],
    highlights: [
      "Semantic skill extraction and ATS scoring using Sentence-Transformers embeddings",
      "Interactive AI interview coach with 5 evaluation categories powered by local Llama 3",
      "Context-aware resume bullet rewrite suggestions and job description matching",
      "Secure JWT authentication, rate limiting with SlowAPI, and print-safe PDF export",
    ],
    engineeringProblem:
      "AI coaching platforms often send sensitive user resumes to third-party APIs and leave inference endpoints exposed to abuse without authentication or rate controls.",
    whyItMatters:
      "Local LLM execution paired with JWT authentication and SlowAPI rate limiting preserves data privacy while protecting compute-intensive AI endpoints.",
    architectureSummary:
      "React Dashboard -> FastAPI Gateway (JWT Auth + SlowAPI Rate Limiter) -> NLP & Embedding Engine (spaCy + Sentence-Transformers) + Local Ollama (Llama 3) -> PostgreSQL Persistence (Docker).",
    architectureNodes: [
      { id: "client", label: "React Dashboard", detail: "Resume upload, radar charts, PDF", layer: "client" },
      { id: "sec", label: "JWT & SlowAPI", detail: "Stateless auth & request throttling", layer: "security" },
      { id: "nlp", label: "spaCy + Embeddings", detail: "Semantic skill & ATS scoring", layer: "compute" },
      { id: "llama", label: "Local Llama 3", detail: "Ollama private interview & rewrites", layer: "compute" },
      { id: "pg", label: "PostgreSQL", detail: "User profiles & scores in Docker", layer: "storage" },
    ],
    myImplementation: [
      "Built the FastAPI + React full-stack architecture backed by PostgreSQL and Docker.",
      "Implemented semantic skill extraction and 0–100 ATS scoring using Sentence-Transformers and spaCy.",
      "Integrated local Ollama (Llama 3) to run contextual bullet rewrites and 5-category mock interviews with 0–10 scoring.",
      "Added JWT authentication, SlowAPI rate limiting, and print-safe PDF reporting.",
    ],
    technicalChallenges: [
      "Protecting local LLM inference endpoints from burst traffic via SlowAPI rate limiting.",
      "Aligning deterministic embedding similarity scores with structured Llama 3 qualitative feedback.",
    ],
    verifiedResults: [
      "Delivers local privacy-preserving LLM coaching across 5 interview categories with JWT and rate-limited APIs.",
    ],
    github: "https://github.com/sudhanva777/ai_career_copilot-",
    demo: undefined,
    featured: false,
  },
  {
    id: "ai-voice-assistant",
    title: "AI Voice Assistant (Johan)",
    shortTitle: "VOICE JOHAN",
    domain: "AI Engineering",
    districtId: "ai-engineering",
    complexity: "Advanced",
    priorityRank: 5,
    isFlagshipSkyscraper: true,
    shortDesc:
      "Real-time local voice companion with Silero VAD, GPU Whisper ASR, SpeechBrain emotion detection, Wav2Vec2 scoring, and FastAPI WebSocket streaming.",
    fullDesc:
      "A local-inference, real-time German conversation companion built with Python, PyTorch, and React. Integrates Silero VAD for voice-triggered recording, faster-whisper on GPU for transcription, SpeechBrain for acoustic emotion recognition, Wav2Vec2 for pronunciation scoring, and streaming Ollama (Mistral) with Piper TTS adaptive prosody. Features both a standalone CLI mode and a FastAPI WebSocket server with an interactive React dashboard.",
    impact:
      "Enables local real-time streaming conversation with acoustic emotion detection and adaptive TTS prosody.",
    techStack: [
      "Python",
      "FastAPI",
      "Whisper",
      "Ollama",
      "PyTorch",
      "WebSockets",
      "React",
      "SpeechBrain",
      "Piper TTS",
      "SQLite",
    ],
    highlights: [
      "Real-time streaming pipeline using Silero VAD and GPU Whisper transcription",
      "SpeechBrain acoustic emotion detection and Wav2Vec2 pronunciation scoring",
      "Concurrent token streaming and sentence-by-sentence Piper TTS audio playback",
      "Dual-mode architecture: CLI companion and FastAPI WebSocket control server with React UI",
    ],
    engineeringProblem:
      "Turn-based cloud voice bots suffer from round-trip latency and lack real-time acoustic feedback such as speaker emotion and pronunciation fidelity.",
    whyItMatters:
      "Streaming audio over WebSockets with concurrent local ASR, LLM token generation, and sentence-level TTS demonstrates real-time systems coordination.",
    architectureSummary:
      "Mic Audio -> Silero VAD -> Parallel GPU Analysis (faster-whisper + SpeechBrain + Wav2Vec2) -> Streaming Ollama (Mistral) -> Sentence-Chunked Piper TTS -> FastAPI WebSockets & React Dashboard / CLI.",
    architectureNodes: [
      { id: "vad", label: "Silero VAD", detail: "Voice-triggered frame capture", layer: "client" },
      { id: "ws", label: "FastAPI WebSocket", detail: "Bi-directional event stream", layer: "network" },
      { id: "asr", label: "Whisper + SpeechBrain", detail: "ASR, emotion & Wav2Vec2 scoring", layer: "compute" },
      { id: "llm", label: "Ollama Mistral", detail: "Streaming token generation", layer: "compute" },
      { id: "tts", label: "Piper TTS + SQLite", detail: "Adaptive audio & session state", layer: "storage" },
    ],
    myImplementation: [
      "Integrated Silero VAD, GPU faster-whisper, SpeechBrain emotion recognition, and Wav2Vec2 pronunciation scoring in PyTorch.",
      "Implemented concurrent token streaming from Ollama (Mistral) directly into sentence-by-sentence Piper TTS playback.",
      "Built dual operation modes: a standalone CLI loop and a FastAPI WebSocket server driving a React control dashboard.",
    ],
    technicalChallenges: [
      "Coordinating concurrent ASR, acoustic analysis, token streaming, and audio synthesis without blocking the WebSocket event loop.",
      "Managing local GPU memory across multiple speech and language models.",
    ],
    verifiedResults: [
      "Operational local dual-mode voice system with real-time WebSocket streaming and adaptive prosody.",
    ],
    github: "https://github.com/sudhanva777/AI-voice-assistent",
    demo: undefined,
    featured: false,
  },
  {
    id: "time-series-forecasting",
    title: "Time Series Forecasting Using Deep Learning",
    shortTitle: "FORECASTING DL",
    domain: "Data Science",
    districtId: "ai-engineering",
    complexity: "Advanced",
    priorityRank: 6,
    isFlagshipSkyscraper: true,
    shortDesc:
      "Full-stack enterprise sales forecasting system built with React and Python/FastAPI comparing Prophet, TimeGPT, and deep learning pipelines.",
    fullDesc:
      "Developed a full-stack sales forecasting application with a React frontend and Python backend for analyzing historical company sales data and generating future forecasts. Implemented and integrated time-series forecasting approaches using Prophet, TimeGPT, and a deep learning model to compare and generate sales predictions.",
    impact:
      "Delivered multi-model sales forecasting and comparative validation workflows during industry internship.",
    techStack: [
      "Python",
      "React",
      "JavaScript",
      "Prophet",
      "TimeGPT",
      "Deep Learning",
      "FastAPI",
    ],
    highlights: [
      "Full-stack sales forecasting application with React frontend and Python backend",
      "Time-series pipelines integrating Prophet, TimeGPT, and deep learning",
      "Comparative prediction models for historical company sales analysis",
      "Integrated data processing, model execution, and validation workflows",
    ],
    engineeringProblem:
      "Single forecasting algorithms struggle across changing seasonal regimes and trend shifts in historical company sales data.",
    whyItMatters:
      "Providing an end-to-end pipeline that executes and compares classical, foundation-model, and deep learning forecasts supports reliable operational planning.",
    architectureSummary:
      "React Frontend -> Python / FastAPI Forecasting Backend -> Historical Data Preprocessing -> Multi-Model Runners (Prophet, TimeGPT, Deep Learning) -> Comparative Forecast Output & Validation.",
    architectureNodes: [
      { id: "react", label: "React Frontend", detail: "Interactive forecast visualization", layer: "client" },
      { id: "api", label: "Python Backend", detail: "FastAPI execution endpoints", layer: "network" },
      { id: "prep", label: "Data Pipeline", detail: "Historical series preprocessing", layer: "compute" },
      { id: "models", label: "Prophet / TimeGPT / DL", detail: "Multi-model forecasting suite", layer: "compute" },
      { id: "eval", label: "Comparative Output", detail: "Validation & forecast delivery", layer: "storage" },
    ],
    myImplementation: [
      "Built the React, HTML, CSS, and JavaScript frontend paired with a Python forecasting backend.",
      "Implemented and integrated Prophet, TimeGPT, and a deep learning forecasting pipeline.",
      "Contributed to testing, debugging, validation, and end-to-end delivery.",
    ],
    technicalChallenges: [
      "Aligning preprocessing formats and forecast horizons consistently across Prophet, TimeGPT, and deep learning architectures.",
    ],
    verifiedResults: [
      "Delivered integrated multi-model sales forecasting application during Artificial Intelligence Internship at Inventeron Technologies.",
    ],
    github: "https://github.com/sudhanva777",
    demo: undefined,
    featured: true,
  },
  {
    id: "gensoft-ai-labs",
    title: "GENSOFT AI LABS Official Website",
    shortTitle: "GENSOFT LABS",
    domain: "Backend & Systems",
    districtId: "software-engineering",
    complexity: "Intermediate",
    priorityRank: 7,
    isFlagshipSkyscraper: true,
    shortDesc:
      "Production Next.js 14 TypeScript web platform featuring App Router API routes, Nodemailer SMTP dispatch, and Twilio WhatsApp integration.",
    fullDesc:
      "The official responsive web platform for GENSOFT AI LABS, an AI and software development company. Built with Next.js 14 App Router, TypeScript, and Tailwind CSS. Features smooth Framer Motion animations, mobile-first responsive layouts, SEO optimization, and a secure contact dispatch pipeline with Nodemailer email delivery and optional WhatsApp integration via Twilio.",
    impact:
      "Production company platform with automated SMTP/Twilio lead dispatch and SEO-ready App Router architecture.",
    techStack: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Nodemailer",
      "Twilio",
      "REST APIs",
    ],
    highlights: [
      "Modern Next.js 14 App Router architecture with modular component design",
      "Fluid page transitions and scroll animations powered by Framer Motion",
      "Secure API routes for contact inquiries with Nodemailer SMTP dispatch",
      "Mobile-first responsive design and Lighthouse SEO optimization",
    ],
    engineeringProblem:
      "Enterprise service websites need reliable server-side inquiry routing and strong SEO/accessibility performance without bloated client bundles.",
    whyItMatters:
      "Combining Next.js App Router server endpoints with verified SMTP/WhatsApp dispatch pipelines demonstrates full-lifecycle production web delivery.",
    architectureSummary:
      "Next.js 14 App Router UI -> Server Route Handlers -> Validation Layer -> Nodemailer SMTP & Optional Twilio WhatsApp Webhook.",
    architectureNodes: [
      { id: "next", label: "Next.js 14 UI", detail: "TypeScript + Tailwind + Motion", layer: "client" },
      { id: "route", label: "App Router API", detail: "REST contact route handlers", layer: "network" },
      { id: "guard", label: "Input Validation", detail: "Server-side payload sanitization", layer: "security" },
      { id: "smtp", label: "Nodemailer + Twilio", detail: "SMTP email & WhatsApp dispatch", layer: "storage" },
    ],
    myImplementation: [
      "Architected modular Next.js 14 App Router pages with TypeScript and Tailwind CSS.",
      "Implemented server-side contact API routes dispatching via Nodemailer SMTP and Twilio.",
      "Added Framer Motion transitions and responsive mobile-first layouts.",
    ],
    technicalChallenges: [
      "Securing server-side SMTP/Twilio dispatch credentials cleanly behind Next.js API routes.",
    ],
    verifiedResults: [
      "Shipped production responsive company web platform for GENSOFT AI LABS.",
    ],
    github: "https://github.com/sudhanva777/gensoft-ai-labs-official",
    demo: undefined,
    featured: false,
  },
  {
    id: "qa-da-agent",
    title: "Q&A Data Analysis Agent",
    shortTitle: "QA DA AGENT",
    domain: "AI Engineering",
    districtId: "ai-engineering",
    complexity: "Advanced",
    priorityRank: 8,
    isFlagshipSkyscraper: false,
    shortDesc:
      "Split-architecture conversational analytics system translating natural language into sandboxed pandas execution via Groq API.",
    fullDesc:
      "Full-stack analytical agent designed as a split architecture with a FastAPI backend and React frontend. Translates natural language questions into executable pandas code run in a sandboxed Python execution runtime to ensure metrics are computed directly from uploaded datasets rather than LLM guesswork. Exposes REST endpoints for dataset upload, conversational querying, session history, and health checks.",
    impact:
      "Grounds natural-language queries in sandboxed pandas execution to deliver verified analytical metrics.",
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "Groq API",
      "Pandas",
      "Docker",
      "Tailwind CSS",
      "REST APIs",
    ],
    highlights: [
      "Sandboxed Python execution layer protecting host environment during dynamic code execution",
      "High-throughput Groq LLM integration for natural language to pandas translation",
      "Modular FastAPI backend with endpoints for file ingestion, chat queries, and query history",
      "Modern React and Tailwind CSS UI with dataset preview tables and chat interface",
    ],
    engineeringProblem:
      "Separating LLM code generation from safe host execution while maintaining responsive multi-turn dataset inspection.",
    whyItMatters:
      "Enforces deterministic runtime boundaries around untrusted LLM-generated code.",
    architectureSummary:
      "React & Tailwind UI -> FastAPI REST Service -> Groq LLM -> Sandboxed Python Runtime -> Dataset Preview & Chat History.",
    architectureNodes: [
      { id: "ui", label: "React + Tailwind", detail: "Dataset preview & chat UI", layer: "client" },
      { id: "api", label: "FastAPI Backend", detail: "Ingestion & session routes", layer: "network" },
      { id: "sandbox", label: "Sandboxed Runtime", detail: "Isolated pandas execution", layer: "security" },
      { id: "groq", label: "Groq Inference", detail: "Fast NL-to-code synthesis", layer: "compute" },
    ],
    myImplementation: [
      "Implemented split React/Tailwind frontend and modular FastAPI REST backend.",
      "Built the sandboxed Python execution runtime and integrated Groq API.",
    ],
    technicalChallenges: [
      "Designing clean API boundaries between dataset uploads, session history, and isolated code execution.",
    ],
    verifiedResults: [
      "Containerized split architecture with isolated Python execution and live dataset preview.",
    ],
    github: "https://github.com/sudhanva777/QA_DA_Agent",
    demo: undefined,
    featured: false,
  },
  {
    id: "drug-safety-dashboard",
    title: "Drug Safety Analysis Dashboard",
    shortTitle: "DRUG SAFETY",
    domain: "Data Science",
    districtId: "ai-engineering",
    complexity: "Advanced",
    priorityRank: 9,
    isFlagshipSkyscraper: false,
    shortDesc:
      "Clinical pharmacovigilance platform ingesting 528K+ FDA FAERS adverse event reports with LightGBM, Random Forest, and Logistic Regression.",
    fullDesc:
      "A pharmacological intelligence platform designed to ingest, clean, and model adverse drug reactions from the FDA FAERS database. Ingests over 528,000 pharmacovigilance reports with an automated data sanitizer and synonyms mapper. Compiles and trains multi-model AI classifiers (LightGBM, Random Forest, Logistic Regression) to assess fatality and hospitalization risks, featuring live training log streaming and epidemiological maps.",
    impact:
      "Processes 528K+ FDA FAERS records across 162 countries with multi-model outcome classification.",
    techStack: [
      "Python",
      "Streamlit",
      "LightGBM",
      "Scikit-Learn",
      "Pandas",
      "Plotly",
      "EDA",
    ],
    highlights: [
      "Ingestion and automated cleaning pipeline for 528,000+ FDA FAERS reports",
      "Multi-model risk prediction using LightGBM, Random Forest, and Logistic Regression",
      "Dynamic application state manager with live Python stdout training log streaming",
      "Interactive demographic and geographic visualizations across 162 countries",
    ],
    engineeringProblem:
      "Raw pharmacovigilance reporting datasets contain noisy synonyms and massive scale (528K+ records) that break naive analysis workflows.",
    whyItMatters:
      "Automated sanitization and risk stratification turn fragmented safety reports into actionable epidemiological insights.",
    architectureSummary:
      "FDA FAERS Ingestion -> Automated Sanitizer & Synonyms Mapper -> Multi-Model Training (LightGBM / RF / LR) -> Live Log Stream & Plotly Geo Analytics.",
    architectureNodes: [
      { id: "ingest", label: "FAERS Ingestion", detail: "528K+ adverse event records", layer: "storage" },
      { id: "clean", label: "Sanitizer & Mapper", detail: "Automated synonym normalization", layer: "compute" },
      { id: "ml", label: "Multi-Model ML", detail: "LightGBM, Random Forest, LR", layer: "compute" },
      { id: "viz", label: "Streamlit + Plotly", detail: "Live stdout logs & 162-country maps", layer: "client" },
    ],
    myImplementation: [
      "Built the data ingestion, sanitization, and drug-synonym mapping pipeline in Pandas.",
      "Integrated LightGBM, Random Forest, and Logistic Regression training with live stdout log streaming.",
    ],
    technicalChallenges: [
      "Sanitizing inconsistent pharmacological naming across half a million adverse event rows.",
    ],
    verifiedResults: [
      "Ingests 528,000+ FDA FAERS records and maps demographic trends across 162 countries.",
    ],
    github: "https://github.com/sudhanva777/drug-safty-analysis-dashboard-",
    demo: undefined,
    featured: false,
  },
  {
    id: "time-series-analysis-dashboard",
    title: "Time Series Analysis Dashboard",
    shortTitle: "TIMESFM DRIFT",
    domain: "Data Science",
    districtId: "ai-engineering",
    complexity: "Advanced",
    priorityRank: 10,
    isFlagshipSkyscraper: false,
    shortDesc:
      "Demand forecasting intelligence platform integrating zero-shot TimesFM and Chronos models, probabilistic intervals, and data drift detection.",
    fullDesc:
      "A modular forecasting intelligence platform built with Streamlit for multi-product demand forecasting, model benchmarking, and operational monitoring. Features zero-shot foundation model forecasting using Google TimesFM and Amazon Chronos, dual-stage covariate handling with Ridge residualization, probabilistic confidence intervals (80/90/95th percentiles), and automated data drift and anomaly alerts.",
    impact:
      "Combines zero-shot foundation models (TimesFM, Chronos) with automated drift and anomaly detection.",
    techStack: [
      "Python",
      "Streamlit",
      "TimesFM",
      "Chronos",
      "Plotly",
      "Pandas",
      "Scikit-Learn",
    ],
    highlights: [
      "Zero-shot forecasting leveraging Google TimesFM and Amazon Chronos foundation models",
      "Dual-stage covariate handling for promotional drivers using Ridge residualization",
      "Automated probabilistic forecasting with 80th, 90th, and 95th percentile confidence bands",
      "Operational monitoring with data drift detection and spike/anomaly alerting",
    ],
    engineeringProblem:
      "Traditional per-SKU statistical tuning fails on sparse histories and silently degrades when underlying demand distributions shift.",
    whyItMatters:
      "Zero-shot foundation models paired with automated drift and anomaly alerts improve resilience in operational forecasting systems.",
    architectureSummary:
      "Time-Series Input -> Ridge Covariate Residualization -> Zero-Shot Models (TimesFM & Chronos) -> Quantile Bands (80/90/95%) & Drift/Anomaly Monitor.",
    architectureNodes: [
      { id: "cov", label: "Ridge Residualizer", detail: "Dual-stage covariate handling", layer: "compute" },
      { id: "fm", label: "TimesFM & Chronos", detail: "Zero-shot foundation forecasting", layer: "compute" },
      { id: "drift", label: "Drift & Anomaly Engine", detail: "Distribution shift alerting", layer: "security" },
      { id: "ui", label: "Streamlit + Plotly", detail: "80/90/95% quantile bands", layer: "client" },
    ],
    myImplementation: [
      "Integrated Google TimesFM and Amazon Chronos zero-shot pipelines alongside Ridge residualization.",
      "Implemented 80/90/95th percentile intervals and automated data drift/anomaly alerts.",
    ],
    technicalChallenges: [
      "Incorporating exogenous promotional covariates into zero-shot univariate foundation models via dual-stage residualization.",
    ],
    verifiedResults: [
      "Modular Streamlit platform delivering probabilistic intervals and automated drift/spike alerts.",
    ],
    github: "https://github.com/sudhanva777/Time-series-analysis-dashboard-",
    demo: undefined,
    featured: false,
  },
  {
    id: "spiral-galaxy-sim",
    title: "Spiral (Aether 3D Simulation)",
    shortTitle: "SPIRAL 3D",
    domain: "Backend & Systems",
    districtId: "software-engineering",
    complexity: "Advanced",
    priorityRank: 11,
    isFlagshipSkyscraper: false,
    shortDesc:
      "GPU-accelerated Three.js & GLSL shader particle simulation rendering up to 300,000 live particles with Keplerian dynamics and Web Audio.",
    fullDesc:
      "A cinematic, GPU-accelerated astrophysical particle simulation built with Three.js, React, and custom GLSL shaders. Simulates Keplerian differential galactic rotation curves, 3D simplex/curl noise turbulence, gravitational raycasting wells, and multi-band spectral color mapping across up to 300,000 live particles. Includes cinematic post-processing and a generative Web Audio ambient synthesizer.",
    impact:
      "Renders up to 300,000 live GPU particles at 60 FPS with custom GLSL shaders and Web Audio synthesis.",
    techStack: [
      "Three.js",
      "React",
      "TypeScript",
      "GLSL Shaders",
      "WebGL",
      "Web Audio API",
      "Vite",
    ],
    highlights: [
      "Custom vertex and fragment shaders simulating Keplerian galactic rotation curves",
      "Simplex noise and curl noise for procedural plasma filaments and magnetic jets",
      "Interactive gravitational well with 3D mouse raycasting and camera parallax",
      "Cinematic UnrealBloomPass post-processing and generative Web Audio synthesis",
    ],
    engineeringProblem:
      "Updating hundreds of thousands of dynamic particles on the CPU saturates JavaScript threads and drops browser frame rates.",
    whyItMatters:
      "Offloading orbital kinematics and curl-noise turbulence into custom GLSL vertex/fragment shaders demonstrates low-level GPU graphics optimization.",
    architectureSummary:
      "React & TypeScript Shell -> Three.js BufferGeometry (300K attributes) -> Custom GLSL Shaders (Keplerian + Curl Noise) -> Raycasting Gravity Well & Web Audio Synth.",
    architectureNodes: [
      { id: "buf", label: "GPU BufferGeometry", detail: "300K particle attribute buffers", layer: "storage" },
      { id: "glsl", label: "Custom GLSL Shaders", detail: "Keplerian curves & curl noise", layer: "compute" },
      { id: "ray", label: "3D Raycasting", detail: "Interactive gravity well & parallax", layer: "network" },
      { id: "audio", label: "Bloom & Web Audio", detail: "Post-processing + generative synth", layer: "client" },
    ],
    myImplementation: [
      "Wrote custom GLSL vertex/fragment shaders for Keplerian rotation and simplex/curl turbulence.",
      "Implemented mouse raycasting gravitational wells, UnrealBloomPass, and Web Audio synthesis.",
    ],
    technicalChallenges: [
      "Sustaining 60 FPS across 300,000 particles by moving physics evaluation strictly onto GPU shader stages.",
    ],
    verifiedResults: [
      "Renders up to 300,000 live GPU particles at 60 FPS in WebGL.",
    ],
    github: "https://github.com/sudhanva777/spiral",
    demo: undefined,
    featured: false,
  },
  {
    id: "healthcare-dashboard-powerbi",
    title: "Healthcare Analytics Dashboard (Power BI)",
    shortTitle: "HEALTHCARE BI",
    domain: "Data Analytics",
    districtId: "software-engineering",
    complexity: "Foundation",
    priorityRank: 12,
    isFlagshipSkyscraper: false,
    shortDesc:
      "Interactive clinical and operational healthcare BI dashboard built with Power BI, relational data modeling, and custom DAX KPI measures.",
    fullDesc:
      "An interactive healthcare analytics dashboard in Microsoft Power BI visualizing inpatient and outpatient trends. Features comprehensive DAX-computed KPIs for patient wait times, bed occupancy rates, departmental load distribution, and clinical outcome metrics, providing healthcare administrators with intuitive visual reporting for data-driven decisions.",
    impact:
      "Transforms clinical inpatient and outpatient metrics into structured DAX KPIs and drill-through reports.",
    techStack: [
      "Power BI",
      "DAX",
      "Data Modeling",
      "Healthcare Analytics",
      "Business Intelligence",
      "Excel",
    ],
    highlights: [
      "Real-time visual monitoring of inpatient and outpatient admission metrics",
      "Custom DAX calculations for average length of stay and bed occupancy rates",
      "Interactive drill-through filters by department, age cohort, and admission type",
      "Executive-level KPI storytelling and data modeling",
    ],
    engineeringProblem:
      "Clinical operations data across admissions, wait times, and bed capacity is fragmented without unified relational KPI definitions.",
    whyItMatters:
      "Clean star-schema data modeling and accurate DAX measures empower administrators to analyze operational bottlenecks rapidly.",
    architectureSummary:
      "Excel / Clinical Datasets -> Power BI Relational Data Model -> Custom DAX KPI Measures -> Interactive Drill-Through Executive Views.",
    architectureNodes: [
      { id: "src", label: "Clinical Data", detail: "Inpatient & outpatient records", layer: "storage" },
      { id: "model", label: "Data Modeling", detail: "Relational schema & transforms", layer: "compute" },
      { id: "dax", label: "DAX Engine", detail: "Wait time, LOS & occupancy KPIs", layer: "compute" },
      { id: "bi", label: "Power BI Views", detail: "Department & cohort drill-throughs", layer: "client" },
    ],
    myImplementation: [
      "Modeled clinical datasets in Power BI and authored custom DAX measures for wait time, length of stay, and occupancy.",
      "Designed interactive drill-through views filtered by department, age cohort, and admission type.",
    ],
    technicalChallenges: [
      "Maintaining consistent filter context across multi-dimensional department and age-cohort DAX aggregations.",
    ],
    verifiedResults: [
      "Completed interactive Power BI executive reporting suite for clinical operations.",
    ],
    github: "https://github.com/sudhanva777/Healthcare-Dashboard-using-PowerBI",
    demo: undefined,
    featured: false,
  },
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Artificial Intelligence Intern",
    company: "Inventeron Technologies and Business Solutions LLP",
    type: "Internship",
    period: "Jan 2026 – May 2026",
    location: "Bengaluru, India",
    description:
      "Developing a full-stack sales forecasting application and automated forecasting pipelines from historical business data.",
    achievements: [
      "Developed a full-stack sales forecasting application using React, HTML, CSS, and JavaScript for the frontend and Python for backend processing and forecasting workflows",
      "Built time-series forecasting pipelines using Prophet, TimeGPT, and a deep learning model to forecast company sales from historical business data and support data-driven planning",
      "Integrated data processing, model execution, and forecast results into the application, contributing to testing, debugging, validation, and delivery of the project",
    ],
    tags: [
      "Python",
      "React",
      "JavaScript",
      "FastAPI",
      "Deep Learning",
      "HTML/CSS",
      "Prophet",
      "TimeGPT",
    ],
  },
];

export const educations: EducationItem[] = [
  {
    id: "mtech-cne",
    degree: "Master of Technology (M.Tech.) in Computer Network Engineering",
    shortLabel: "M.Tech. Computer Network Engineering",
    institution: "R V College of Engineering, Bengaluru, India",
    location: "Bengaluru, India",
    period: "Oct 2026 – 2028 (Ongoing)",
    status: "Ongoing",
    coursework: [
      "Network Infrastructure & Architecture",
      "TCP/IP & Routing Protocols",
      "Network Security & Traffic Analysis",
      "Distributed Systems",
      "Linux Networking & eBPF Exploration",
    ],
    focusAreas: [
      "Network Security Engineering",
      "Intrusion & DDoS Detection",
      "Cryptography & Post-Quantum Security",
      "AI-Driven Network Systems",
    ],
  },
  {
    id: "be-cse-ds",
    degree: "B.E., Computer Science & Engineering (Data Science)",
    shortLabel: "B.E. CSE (Data Science)",
    institution: "St. Joseph Engineering College, Mangaluru, India",
    location: "Mangaluru, India",
    period: "2022 – 2026",
    status: "Completed",
    gradeLabel: "CGPA: 8.18 / 10",
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Software Engineering",
      "Machine Learning",
      "Statistical Methods",
    ],
  },
];

// Preserved primary education object for backwards compatibility while reflecting current M.Tech. status
export const education = {
  degree: educations[0].degree,
  institution: educations[0].institution,
  period: educations[0].period,
  cgpa: "Ongoing (B.E. CGPA: 8.18 / 10)",
  coursework: educations[0].coursework,
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Networking & Protocols",
    icon: "🌐",
    skills: [
      "Networking (TCP/HTTPS/IP)",
      "HTTP/JSON",
      "Network Architecture",
      "Routing & Switching",
      "Distributed Systems",
    ],
    detailedSkills: [
      { name: "Networking (TCP/HTTPS/IP)", tier: "verified", context: "Verified on resume & API systems" },
      { name: "HTTP/JSON", tier: "verified", context: "RESTful & WebSocket protocol engineering" },
      { name: "Network Infrastructure & Architecture", tier: "studying", context: "M.Tech. Computer Network Engineering focus" },
      { name: "Routing & Switching", tier: "studying", context: "M.Tech. Computer Network Engineering focus" },
      { name: "Distributed Systems", tier: "studying", context: "M.Tech. Computer Network Engineering focus" },
    ],
  },
  {
    category: "Network & AI Security",
    icon: "🛡️",
    skills: [
      "JWT Authentication",
      "Sandboxed Execution",
      "Input Validation",
      "Traffic Analysis",
      "Intrusion & DDoS Detection",
      "eBPF & Linux Networking",
      "Cryptography & Secure Comms",
    ],
    detailedSkills: [
      { name: "JWT Authentication & SlowAPI Rate Limiting", tier: "verified", context: "Implemented in AI Career Copilot & backends" },
      { name: "Sandboxed Python Execution", tier: "verified", context: "Implemented in InsightFlow & QA_DA_Agent" },
      { name: "Input Validation & Error Handling", tier: "verified", context: "Pydantic & FastAPI security boundaries" },
      { name: "Traffic Analysis & Intrusion Detection", tier: "exploring", context: "Postgraduate security focus & exploration" },
      { name: "DDoS Detection & Mitigation", tier: "exploring", context: "Postgraduate security research focus" },
      { name: "eBPF & Linux Networking", tier: "exploring", context: "Kernel-level packet telemetry learning" },
      { name: "Cryptography & Post-Quantum Crypto", tier: "exploring", context: "Secure communication & PQC exploration" },
    ],
  },
  {
    category: "Programming Languages",
    icon: "💻",
    skills: ["Python", "SQL", "Java", "JavaScript", "TypeScript"],
    detailedSkills: [
      { name: "Python", tier: "verified", context: "Backend APIs, CV security & ML pipelines" },
      { name: "SQL", tier: "verified", context: "Normalized schemas & analytical queries" },
      { name: "Java", tier: "verified", context: "OOP & data structures" },
      { name: "JavaScript / TypeScript", tier: "verified", context: "React, Next.js & Three.js applications" },
    ],
  },
  {
    category: "Backend & Systems Engineering",
    icon: "⚙️",
    skills: [
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "Node.js",
      "Pydantic",
      "SQLAlchemy",
      "OOP & DSA",
      "pytest & Integration Testing",
    ],
    detailedSkills: [
      { name: "FastAPI & REST APIs", tier: "verified" },
      { name: "WebSockets", tier: "verified", context: "Real-time AI Voice Assistant server" },
      { name: "Node.js", tier: "verified" },
      { name: "Pydantic & SQLAlchemy", tier: "verified" },
      { name: "OOP & DSA", tier: "verified" },
      { name: "pytest, Unit & Integration Testing", tier: "verified" },
    ],
  },
  {
    category: "Frontend Development",
    icon: "🎨",
    skills: ["React", "Next.js", "HTML", "CSS", "JavaScript", "Three.js"],
    detailedSkills: [
      { name: "React & Next.js", tier: "verified" },
      { name: "HTML / CSS / JavaScript", tier: "verified" },
      { name: "Three.js & WebGL", tier: "verified", context: "Spiral 3D Simulation & Developer City" },
    ],
  },
  {
    category: "AI & Machine Learning",
    icon: "🤖",
    skills: [
      "PyTorch",
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "LLMs",
      "Generative AI (GenAI)",
      "AI Agents",
      "Agentic AI",
      "RAG",
    ],
    detailedSkills: [
      { name: "PyTorch & Scikit-learn", tier: "verified" },
      { name: "XGBoost & LightGBM", tier: "verified" },
      { name: "LLMs & Generative AI", tier: "verified" },
      { name: "AI Agents, Agentic AI & RAG", tier: "verified" },
    ],
  },
  {
    category: "Databases & Caching",
    icon: "🗄️",
    skills: ["PostgreSQL", "MySQL", "SQLite", "Redis", "Database Design"],
    detailedSkills: [
      { name: "PostgreSQL", tier: "verified" },
      { name: "MySQL & SQLite", tier: "verified" },
      { name: "Redis", tier: "verified" },
      { name: "Database Design", tier: "verified" },
    ],
  },
  {
    category: "Data Science & Analytics",
    icon: "📊",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "Excel"],
    detailedSkills: [
      { name: "Pandas & NumPy", tier: "verified" },
      { name: "Matplotlib & Seaborn", tier: "verified" },
      { name: "Power BI & Excel", tier: "verified" },
    ],
  },
  {
    category: "Infrastructure & DevOps",
    icon: "☁️",
    skills: ["Docker", "Linux", "AWS", "Vercel", "Render", "Git", "GitHub", "VS Code"],
    detailedSkills: [
      { name: "Docker & Linux", tier: "verified" },
      { name: "AWS, Vercel & Render", tier: "verified" },
      { name: "Git, GitHub & VS Code", tier: "verified" },
    ],
  },
];

export const technicalFocusAreas: TechnicalFocusArea[] = [
  {
    id: "network-engineering",
    title: "Network Engineering",
    tier: "studying",
    summary:
      "Postgraduate specialization at R V College of Engineering building foundations across protocols, topology, and distributed infrastructure.",
    topics: [
      "Network Infrastructure",
      "TCP/HTTPS/IP Protocols",
      "Network Architecture",
      "Routing & Switching",
      "Distributed Systems",
    ],
  },
  {
    id: "network-security",
    title: "Network Security Engineering",
    tier: "exploring",
    summary:
      "Studying packet-level defense, telemetry, and cryptographic protocols alongside practical API hardening.",
    topics: [
      "Network Security",
      "Traffic Analysis",
      "Intrusion Detection",
      "DDoS Detection & Mitigation",
      "eBPF & Linux Networking",
      "Cryptography & Secure Communication",
    ],
  },
  {
    id: "ai-security",
    title: "AI Security & Applied AI",
    tier: "verified",
    summary:
      "Practical experience isolating LLM code execution, building multi-model CV security pipelines, and engineering agentic/RAG workflows.",
    topics: [
      "Sandboxed LLM Execution",
      "YOLOv8 & MediaPipe Threat Systems",
      "Agentic AI & RAG",
      "Rate-Limited Local Inference",
    ],
  },
  {
    id: "research-pqc",
    title: "Research & Post-Quantum Exploration",
    tier: "exploring",
    summary:
      "Master's research directions investigating resilient future-ready networking and cryptographic mechanisms.",
    topics: [
      "Post-Quantum Cryptography",
      "eBPF Telemetry Pipelines",
      "Zero-Shot Forecasting Systems",
      "High-Performance Secure Backends",
    ],
  },
];

export const certifications: Certification[] = [
  {
    name: "OCI – Generative AI Professional",
    issuer: "Oracle",
    badge: "Oracle Certified",
  },
  {
    name: "Applied Data Science with Python",
    issuer: "IBM",
    badge: "IBM Certified",
  },
];

export const personalInfo = {
  name: "Sudhanva Patil",
  title: "Network & AI Security Engineer",
  positioningStatement:
    "I am a Network Engineering postgraduate focused on building secure, intelligent and scalable systems at the intersection of networking, cybersecurity and artificial intelligence.",
  roles: [
    "Network & AI Security Engineer",
    "M.Tech. Computer Network Engineering",
    "AI & Security Systems",
    "Software & Backend Infrastructure",
  ],
  taglines: [
    "Network Engineering postgraduate at RVCE Bengaluru.",
    "Securing systems across networking, cybersecurity & AI.",
    "Sandboxed AI agents, FastAPI backends & CV threat detection.",
    "Exploring eBPF, DDoS mitigation & post-quantum cryptography.",
  ],
  bio: [
    "I'm Sudhanva Patil — a Network Engineering postgraduate pursuing my Master of Technology (M.Tech.) in Computer Network Engineering at R V College of Engineering, Bengaluru (Oct 2026 – 2028), focused on building secure, intelligent, and scalable systems at the intersection of networking, cybersecurity, and artificial intelligence.",
    "Building upon my B.E. in Computer Science & Engineering (Data Science) from St. Joseph Engineering College (8.18 CGPA) and my Artificial Intelligence Internship at Inventeron Technologies, I have hands-on experience engineering FastAPI REST backends, sandboxed AI execution layers, multi-model computer vision security pipelines, and containerized PostgreSQL/Docker systems.",
    "Across my postgraduate studies and independent research, I am actively advancing in network architecture, TCP/IP and routing protocols, traffic analysis, intrusion and DDoS mitigation, eBPF Linux networking, and cryptography—including emerging exploration in post-quantum cryptography.",
  ],
  location: "Bengaluru, India",
  phone: "+91-87928-73141",
  phoneTel: "+918792873141",
  email: "sudhanvapatil2004@gmail.com",
  github: "https://github.com/sudhanva777",
  linkedin: "https://linkedin.com/in/sudhanva-patil",
  resumePath: "/Resume_sudhanva.pdf",
  profilePhoto: "/images/profile.jpg",
  stats: [
    { value: "M.Tech.", label: "RVCE Network Eng. (Ongoing)" },
    { value: "12", label: "Built Technical Projects" },
    { value: "2", label: "Oracle & IBM Certified" },
  ],
};
