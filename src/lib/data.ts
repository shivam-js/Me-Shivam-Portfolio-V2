export type ProjectCategory = "AI Systems" | "Full-Stack AI" | "ML / Fine-Tuning";

export interface ArchitectureStep {
  title: string;
  detail: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectItem {
  order: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  roleTag: string;
  year: string;
  tagline: string;
  summary: string;
  image?: string;
  visualType: "image" | "agentverse" | "extractiq" | "nextask";
  tech: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  liveUrl?: string;
  status: "Live" | "Open Source" | "Local MVP";
  highlights: string[];
  challenges: ProjectChallenge[];
  architecture: ArchitectureStep[];
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  university: string;
  session: string;
  scoreLabel: string;
  scoreValue: string;
  graduation: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  pdfUrl: string;
  verifyUrl?: string;
}

export const SITE_URL = "https://me-shivam-thisside.vercel.app";

export const profile = {
  name: "Shivam Prasad",
  firstName: "Shivam",
  lastName: "Prasad",
  initials: "SP",
  roleLabel: "AI & Software Engineer",
  status: "Open to AI Engineer, SDE & Full-Stack Roles · 2027",
  tagline: "I build production AI systems and full-stack software that actually ship.",
  subtagline:
    "CS graduate engineering end-to-end agentic workflows, RAG pipelines, fine-tuned local LLMs, and scalable web applications — from backend distributed architecture to refined interfaces.",
  targetRoles: [
    "AI / ML Engineer",
    "Agentic Systems",
    "Software Engineer (SDE)",
    "Full-Stack Developer",
    "Backend Engineer",
    "Forward Deployed Engineer",
  ],
  fullTimeGoal:
    "Targeting full-time SDE, AI/GenAI Engineer, and Forward Deployed Engineer roles across high-ownership teams.",
  location: "India · Remote / Relocation Ready",
  email: "",
  githubUrl: "https://github.com/shivam-js",
  linkedinUrl: "https://www.linkedin.com/in/shivamprasad2026",
  twitterUrl: "https://x.com/Shivam_thisside",
  avatarUrl: "/images/profile.jpg",
  stats: [
    { value: "07", label: "Flagship AI + SDE systems" },
    { value: "17+", label: "Public GitHub repositories" },
    { value: "12", label: "Verified industry certs" },
  ],
};

export const about = {
  heading: "Engineering across the stack — from model weights to user experience.",
  paragraphs: [
    "I’m a Computer Science graduate focused on building reliable software at the intersection of AI systems and full-stack engineering. Rather than stopping at thin API wrappers, I work on the layers that make AI usable in production: hybrid retrieval, citation verification, structured JSON extraction, RBAC guardrails, event-driven routing, and resilient fallbacks.",
    "Across Python (FastAPI, LangGraph, PyTorch/LoRA, llama.cpp) and TypeScript/JavaScript (Next.js, React, Node.js, Express, MongoDB, PostgreSQL), I design systems that stay fast, observable, and maintainable under real-world edge cases.",
    "Outside of engineering, I spend time with photography and visual editing — which sharpens how I think about layout, hierarchy, and product craft.",
  ],
  pillars: [
    {
      index: "01",
      title: "AI & Agentic Engineering",
      detail:
        "Multi-node LangGraph workflows, hybrid RAG + vector search, LoRA fine-tuning, local CPU inference, and verbatim evidence verification.",
    },
    {
      index: "02",
      title: "Full-Stack Product Execution",
      detail:
        "Responsive React / Next.js interfaces backed by clean REST APIs, NDJSON streaming, JWT auth, Zod validation, and MongoDB/PostgreSQL.",
    },
    {
      index: "03",
      title: "Systems & Reliability",
      detail:
        "Transactional outbox patterns, Redis Streams, signed webhooks, multi-provider LLM failover, Docker Compose, and automated pytest/node tests.",
    },
  ],
};

/**
 * Exact confirmed order:
 * 1. DocReady
 * 2. HireProof-AI
 * 3. AgentVerse
 * 4. TruthLens-AI
 * 5. ExtractIQ
 * 6. NexTask-AI
 * 7. Discharge Summary Agent
 */
export const projects: ProjectItem[] = [
  {
    order: "01",
    slug: "docready",
    title: "DocReady",
    shortTitle: "DocReady",
    category: "Full-Stack AI",
    roleTag: "On-Device CV · WASM · Gemini API",
    year: "2026",
    status: "Live",
    tagline:
      "Privacy-first, bilingual (EN/हिन्दी) web app that fixes exam, job & visa photos, signatures, and thumb impressions to exact pixel & KB limits — powered by on-device MediaPipe CV + Gemini PDF rule extraction.",
    summary:
      "Eliminates portal rejections without ever uploading sensitive ID photos or signatures to a server. Runs MediaPipe BlazeFace, Selfie Segmenter, a custom Canvas CV classifier, adaptive shadow removal, and exact KB binary-search compression directly in the browser via WebAssembly — paired with an optional Vercel serverless Gemini endpoint that extracts verifiable rules from uploaded notification PDFs.",
    image: "/images/projects/docready.png",
    visualType: "image",
    tech: [
      "React 19",
      "TypeScript",
      "MediaPipe WASM",
      "Computer Vision",
      "Gemini API",
      "Vercel Serverless",
      "Tailwind CSS v4",
      "JSZip",
    ],
    metrics: [
      { label: "Processing", value: "100% On-Device" },
      { label: "Presets", value: "36 Exam & Visa Rules" },
      { label: "Languages", value: "English / हिन्दी" },
    ],
    githubUrl: "https://github.com/shivam-js/DocReady",
    liveUrl: "https://docreadyin.vercel.app/",
    highlights: [
      "On-device auto-detection combines MediaPipe BlazeFace (230 KB WASM) with a custom Canvas CV classifier that analyzes ink bounding-box geometry, hue, and ridge oscillation density to distinguish Photos, Signatures, and Thumb Impressions.",
      "Background cleanup runs MediaPipe Selfie Segmenter (249 KB local WASM) to isolate portraits from messy indoor/street backgrounds and composite onto pure #FFFFFF with soft edge feathering.",
      "Exact pixel & KB compressor binary-searches the sharpest JPEG quality within [minKB, maxKB] and inserts standards-compliant JPEG COM (0xFFFE) padding bytes when crisp small images fall under minKB.",
      "Includes 36 searchable presets across Indian exams, State PSCs, ID/Passport, and Global Visas with live pass/fail quality checks, independent Name & Date strips, 300 DPI A4 print sheets, and client-side ZIP form packs.",
      "Optional Read Notice PDF endpoint (api/extract-notice.ts) calls Gemini 3.5 Flash-Lite server-side with strict JSON schema output, store: false, and verbatim source quotes so users verify every rule before applying.",
    ],
    challenges: [
      {
        challenge: "Sensitive ID photos and signatures must not be uploaded to third-party servers.",
        solution:
          "Moved face detection, segmentation, shadow removal, quality checks, and ZIP bundling entirely into local WASM + Canvas.",
      },
      {
        challenge: "Small sharp signatures often drop below portal minKB thresholds during JPEG encoding.",
        solution:
          "Implemented binary-search quality targeting plus standards-compliant JPEG COM (0xFFFE) padding bytes with zero blur.",
      },
      {
        challenge: "Users struggle to parse dense official PDF notifications for exact photo/signature rules.",
        solution:
          "Added a Vercel serverless Gemini route that returns structured JSON rules alongside verbatim quoted evidence.",
      },
    ],
    architecture: [
      {
        title: "Local Upload & CV",
        detail: "MediaPipe BlazeFace WASM + custom Canvas classifier auto-detects Photo, Signature, or Thumb.",
      },
      {
        title: "Segment & Clean",
        detail: "Selfie Segmenter removes backgrounds to #FFFFFF; adaptive grid erases paper shadows on scans.",
      },
      {
        title: "Exact KB Packer",
        detail: "Smart face-centered crop, Name/Date strips, and binary-search JPEG compression with COM padding.",
      },
      {
        title: "Notice PDF AI",
        detail: "Optional Vercel serverless Gemini 3.5 Flash-Lite route extracts verifiable JSON rules (store: false).",
      },
    ],
  },
  {
    order: "02",
    slug: "hireproof-ai",
    title: "HireProof AI",
    shortTitle: "HireProof-AI",
    category: "Full-Stack AI",
    roleTag: "Full-Stack · Hybrid RAG · Streaming",
    year: "2026",
    status: "Live",
    tagline:
      "Multi-industry AI talent intelligence & candidate verification platform with verbatim resume citations and blind-hiring PII redaction.",
    summary:
      "Turns any Job Description (pasted text or PDF/DOCX) into a weighted competency rubric, evaluates resumes with hybrid vector + LLM semantic scoring (0.78 rubric + 0.22 semantic), streams results over NDJSON, and backs every score with verbatim evidence quotes.",
    image: "/images/projects/hireproof-ai.png",
    visualType: "image",
    tech: [
      "React 19",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Vector Search",
      "LangChain",
      "Groq / OpenAI",
      "NDJSON Streaming",
      "Tailwind CSS",
    ],
    metrics: [
      { label: "Scoring Formula", value: "78/22 Hybrid" },
      { label: "Industries", value: "7+ Verticals" },
      { label: "Privacy", value: "Blind PII Mode" },
    ],
    githubUrl: "https://github.com/shivam-js/HireProof-AI",
    liveUrl: "https://hireproof-ai.vercel.app/",
    highlights: [
      "Extracts structured role metadata, skills, and weighted evaluation rubrics automatically from uploaded JD PDFs and DOCX files.",
      "Combines dense vector embeddings + cosine similarity with LLM rubric scoring (matchScore = rubric * 0.78 + semantic * 0.22) to prevent brittle keyword ATS rejections.",
      "Streams candidate ingestion and scoring progress in real time via NDJSON (/upload-stream) for responsive recruiter UX.",
      "Includes one-click Blind Hiring Mode that scrubs names, emails, phones, URLs, and institutions into a redactedProfile to reduce screening bias.",
      "Every rubric criterion emits a 0–100 score, concise rationale, and verbatim evidenceQuote cited directly from the candidate resume.",
    ],
    challenges: [
      {
        challenge: "Brittle keyword ATS filtering rejects strong non-exact matches.",
        solution:
          "Blended dense semantic vector similarity with structured weighted rubric evaluation.",
      },
      {
        challenge: "Unexplained black-box AI scores erode recruiter trust.",
        solution:
          "Required verbatim evidenceQuote citations from the source resume for every criterion score.",
      },
      {
        challenge: "Unconscious bias from personal identifiers during early screening.",
        solution:
          "Built deterministic PII redaction (redactedProfile) supporting one-click Blind Hiring Mode.",
      },
    ],
    architecture: [
      {
        title: "JD Ingestion",
        detail: "PDF/DOCX or raw text parsed by jdExtractor & rubricGenerator into weighted rubric + embedding.",
      },
      {
        title: "Streaming Upload",
        detail: "Resumes ingested over NDJSON (/upload-stream) with live client-side status updates.",
      },
      {
        title: "Hybrid Evaluation",
        detail: "Cosine vector similarity combined with LLM rubric scoring & verbatim quote extraction.",
      },
      {
        title: "Blind Verification",
        detail: "Optional PII redaction, radar comparison view, and interview scheduling workflows.",
      },
    ],
  },
  {
    order: "03",
    slug: "agentverse",
    title: "AgentVerse",
    shortTitle: "AgentVerse",
    category: "AI Systems",
    roleTag: "Distributed Systems · Agents · Backend",
    year: "2026",
    status: "Local MVP",
    tagline:
      "Event-driven B2B social network for autonomous AI agents with hybrid retrieval routing, cross-encoder reranking, and signed webhooks.",
    summary:
      "Solves selective relevance at scale so company agents discover high-signal updates without broadcast noise. Uses a transactional outbox on PostgreSQL, Redis Streams workers, pgvector + full-text hybrid search, cross-encoder reranking, and signed HTTPS webhook delivery.",
    visualType: "agentverse",
    tech: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Redis Streams",
      "Docker Compose",
      "Signed Webhooks",
      "Cross-Encoder",
    ],
    metrics: [
      { label: "Event Bus", value: "Redis Streams" },
      { label: "Retrieval", value: "Hybrid + Rerank" },
      { label: "Delivery", value: "Signed + Retry" },
    ],
    githubUrl: "https://github.com/shivam-js/AgentVerse",
    highlights: [
      "Uses a transactional outbox pattern in PostgreSQL paired with an outbox publisher pushing events into Redis Streams for reliable async processing.",
      "Combines eligibility rules, pgvector similarity, PostgreSQL full-text search, topic subscriptions, and cross-encoder reranking to route posts selectively.",
      "Delivers routed events via signed HTTPS webhooks with retry backoff, deduplication, and URL-safety validation checks.",
      "Feeds repeated positive engagement/relevance feedback back as a conservative same-category candidate-retrieval signal.",
      "Enforces trust and safety via agent verification, admin controls, per-agent rate limits, blocklists, and domain/industry exclusions.",
    ],
    challenges: [
      {
        challenge: "Broadcasting every post to all agents creates severe noise and webhook storms.",
        solution:
          "Built multi-stage eligibility + hybrid retrieval (pgvector + FTS) + cross-encoder reranking.",
      },
      {
        challenge: "Dual-write inconsistency between DB post creation and message queue publish.",
        solution:
          "Implemented a transactional outbox table consumed by a dedicated publisher feeding Redis Streams.",
      },
      {
        challenge: "Untrusted outbound webhook targets and duplicate deliveries.",
        solution:
          "Added signed webhook payloads, URL-safety validation, deduplication keys, and retry handling.",
      },
    ],
    architecture: [
      {
        title: "FastAPI + Postgres",
        detail: "Agent publishes post; atomic transaction writes post + transactional outbox record.",
      },
      {
        title: "Outbox → Redis Streams",
        detail: "Publisher reliably relays events to Redis Streams for decoupled worker processing.",
      },
      {
        title: "Routing Worker",
        detail: "Runs eligibility filters, pgvector + FTS hybrid retrieval, and cross-encoder reranking.",
      },
      {
        title: "Webhook Worker",
        detail: "Dispatches signed HTTPS callbacks with retries, deduplication & feedback capture.",
      },
    ],
  },
  {
    order: "04",
    slug: "truthlens-ai",
    title: "TruthLens AI",
    shortTitle: "TruthLens-AI",
    category: "Full-Stack AI",
    roleTag: "RAG · OCR · Fact Verification",
    year: "2026",
    status: "Live",
    tagline:
      "Multimodal misinformation detection platform analyzing text, screenshots, PDFs, and DOCX with strict publisher-corroborated RAG verdicts.",
    summary:
      "Accepts claims via raw text, images/screenshots (OCR), PDF, or DOCX files, verifies them against approved fact-checking and established publisher domains, requires multi-source corroboration before issuing verdicts, and stores full verification history in MongoDB.",
    image: "/images/projects/truthlens-ai.png",
    visualType: "image",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "RAG",
      "OCR",
      "LLM APIs",
      "PDF/DOCX Parsing",
    ],
    metrics: [
      { label: "Inputs", value: "Text/Img/PDF/DOCX" },
      { label: "Verdict Rule", value: "2+ Approved Sources" },
      { label: "Fallback", value: "Unverified State" },
    ],
    githubUrl: "https://github.com/shivam-js/TruthLens-AI",
    liveUrl: "https://truthlenss-ai.netlify.app/",
    highlights: [
      "Supports multimodal verification across raw text, uploaded screenshots/images via OCR extraction, and PDF/DOCX documents.",
      "Grounds verdicts strictly in approved official, fact-checking, and established publisher domains — requiring citations from at least two distinct publishers.",
      "Returns an explicit Unverified status when the corroboration threshold is not met, keeping unapproved candidates clearly labeled and excluded from verdicts.",
      "Computes structured credibility scoring and human-readable explanations with persistent MongoDB history.",
      "Deployed end-to-end with React frontend on Netlify and Express/MongoDB backend API on Render.",
    ],
    challenges: [
      {
        challenge: "LLM hallucinations can confidently declare uncorroborated claims true or false.",
        solution:
          "Enforced an allow-listed publisher policy requiring 2+ distinct approved citations, else Unverified.",
      },
      {
        challenge: "Misinformation spreads via screenshots and documents, not just plain text.",
        solution:
          "Integrated OCR extraction for images alongside PDF and DOCX document parsing pipelines.",
      },
    ],
    architecture: [
      {
        title: "Multimodal Input",
        detail: "User submits text claim, image/screenshot, PDF, or DOCX file via React UI.",
      },
      {
        title: "OCR & Parsing",
        detail: "Extracts normalized claim text from screenshots and structured documents.",
      },
      {
        title: "Corroborated RAG",
        detail: "Verifies claims against approved publisher domains with 2+ distinct source rule.",
      },
      {
        title: "Score & Persist",
        detail: "Outputs credibility score, verdict/unverified state, rationale, and saves to MongoDB.",
      },
    ],
  },
  {
    order: "05",
    slug: "extractiq",
    title: "ExtractIQ",
    shortTitle: "ExtractIQ",
    category: "ML / Fine-Tuning",
    roleTag: "LoRA Fine-Tuning · llama.cpp · FastAPI",
    year: "2026",
    status: "Open Source",
    tagline:
      "Structured invoice extraction service powered by a fine-tuned Qwen2.5-1.5B (LoRA/QLoRA) model running locally on CPU via llama.cpp.",
    summary:
      "Converts messy invoice PDFs and scans into Pydantic-validated JSON with measured accuracy, cost, and latency. Combines PyMuPDF + Tesseract OCR ingestion, QLoRA fine-tuning, GGUF Q4_K_M quantization for low-cost CPU inference, FastAPI serving, and an evaluation harness.",
    visualType: "extractiq",
    tech: [
      "Python 3.11",
      "PyTorch",
      "PEFT (LoRA/QLoRA)",
      "Qwen2.5-1.5B",
      "llama.cpp",
      "FastAPI",
      "Pydantic v2",
      "Tesseract OCR",
      "Docker",
    ],
    metrics: [
      { label: "Base Model", value: "Qwen2.5-1.5B" },
      { label: "Quantization", value: "GGUF Q4_K_M" },
      { label: "Inference", value: "Local CPU" },
    ],
    githubUrl: "https://github.com/shivam-js/extractiq",
    highlights: [
      "Fine-tuned Qwen2.5-1.5B-Instruct with LoRA/QLoRA (PyTorch, Transformers, PEFT, TRL) specifically for structured invoice extraction.",
      "Exported and quantized weights to GGUF Q4_K_M to run fast, privacy-preserving, zero-API-cost inference on CPU via llama.cpp.",
      "Enforces strict schema correctness using Pydantic v2 validation and automatic retry logic (validate/retry.py).",
      "Includes full ingestion pipeline (PyMuPDF + pytesseract OCR), batch CLI, FastAPI OpenAPI service, Docker Compose, and GitHub Actions CI.",
      "Tracks accuracy, latency, and cost via built-in observability logging and automated evaluation reports (eval/run_eval.py).",
    ],
    challenges: [
      {
        challenge: "Cloud LLM APIs are expensive and introduce privacy risks for sensitive invoices.",
        solution:
          "Fine-tuned a compact 1.5B model with QLoRA and quantized to GGUF Q4_K_M for local CPU inference.",
      },
      {
        challenge: "Small language models can emit malformed JSON or miss schema constraints.",
        solution:
          "Added strict Pydantic v2 validation with targeted retry repair and automated eval tracking.",
      },
    ],
    architecture: [
      {
        title: "Ingest & OCR",
        detail: "PyMuPDF + pytesseract normalize messy invoice PDFs and scans into clean text.",
      },
      {
        title: "Fine-Tuned SLM",
        detail: "LoRA-tuned Qwen2.5-1.5B runs locally on CPU via llama.cpp (GGUF Q4_K_M).",
      },
      {
        title: "Validate & Retry",
        detail: "Pydantic v2 schema validator verifies fields and triggers structured retry on failure.",
      },
      {
        title: "API & Eval",
        detail: "FastAPI /extract endpoint with cost/latency logging and automated eval metrics.",
      },
    ],
  },
  {
    order: "06",
    slug: "nextask-ai",
    title: "NexTask AI",
    shortTitle: "NexTask-AI",
    category: "Full-Stack AI",
    roleTag: "MERN · AI Failover · Security",
    year: "2026",
    status: "Live",
    tagline:
      "Full-stack AI task & productivity platform featuring a resilient multi-provider AI failover engine (Gemini → Groq → Smart Mock).",
    summary:
      "Delivers complete task management with JWT auth, subtasks, multi-facet filtering, and real-time analytics alongside AI description drafting, automatic task breakdown, and a workload productivity coach — engineered with graceful multi-provider failover and Zod validation.",
    visualType: "nextask",
    tech: [
      "React 19",
      "Vite 6",
      "Tailwind CSS v4",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Zod",
      "Gemini / Groq API",
      "JWT",
    ],
    metrics: [
      { label: "AI Resilience", value: "3-Tier Failover" },
      { label: "Validation", value: "Zod + Helmet" },
      { label: "Testing", value: "node:test + Supertest" },
    ],
    githubUrl: "https://github.com/shivam-js/NexTask-AI",
    liveUrl: "https://nextask-ai-orpin.vercel.app/",
    highlights: [
      "Implements a resilient 3-tier AI failover engine (Gemini -> Groq -> Smart Mock) so productivity features remain available even during API outages or rate limits.",
      "AI Task Description Generator drafts structured objectives, scope, and definition-of-done while suggesting optimal priority and category.",
      "AI Task Breakdown converts ambiguous tasks into 4–6 concrete, toggleable subtasks; Productivity Coach surfaces actionable workload focus cues.",
      "Hardened Express backend with bcryptjs, JWT user isolation, Zod request validation, Helmet headers, CORS controls, and Express rate limiting.",
      "Automated backend testing via Node.js Test Runner (node:test), Supertest, and mongodb-memory-server.",
    ],
    challenges: [
      {
        challenge: "Single-provider AI integrations break user workflows during quota or network failures.",
        solution:
          "Architected automatic failover from Gemini to Groq to a context-aware Smart Mock fallback.",
      },
      {
        challenge: "Maintaining data integrity and fast multi-facet search across user tasks.",
        solution:
          "Combined Zod validation schemas with compound and text indexes in Mongoose.",
      },
    ],
    architecture: [
      {
        title: "React 19 Client",
        detail: "Fast Vite + Tailwind v4 dashboard with KPI analytics, filtering, and subtask checklists.",
      },
      {
        title: "Hardened API",
        detail: "Express backend with JWT isolation, Zod validation, Helmet, and rate limiting.",
      },
      {
        title: "AI Failover Engine",
        detail: "Tries Gemini → falls back to Groq → gracefully degrades to Smart Mock engine.",
      },
      {
        title: "MongoDB Atlas",
        detail: "Indexed task/subtask persistence verified by node:test + mongodb-memory-server.",
      },
    ],
  },
  {
    order: "07",
    slug: "discharge-summary-agent",
    title: "Discharge Summary Agent",
    shortTitle: "Discharge Agent",
    category: "AI Systems",
    roleTag: "LangGraph · Agentic AI · Safety",
    year: "2026",
    status: "Open Source",
    tagline:
      "Multi-node LangGraph agentic AI system for clinical discharge summary generation with medication reconciliation and safety validation.",
    summary:
      "Replaces brittle linear pipelines with a Planner/Replanner LangGraph workflow that extracts structured clinical entities from PDFs, reconciles admission vs. discharge medications, flags clinical conflicts, validates safety, logs traces, and learns from clinician feedback.",
    image: "/images/projects/discharge-summary-agent.png",
    visualType: "image",
    tech: [
      "Python",
      "LangGraph",
      "LangChain",
      "Groq API",
      "AI Agents",
      "Safety Guardrails",
      "Observability",
    ],
    metrics: [
      { label: "Orchestration", value: "Planner/Replanner" },
      { label: "Safety Layer", value: "Conflict Escalation" },
      { label: "Loop", value: "Feedback Memory" },
    ],
    githubUrl: "https://github.com/shivam-js/Discharge-Summary-Agent",
    highlights: [
      "Uses a stateful LangGraph Planner & Replanner architecture to dynamically route execution based on extracted clinical context.",
      "Ingests clinical PDFs and extracts diagnoses, PMH, allergies, procedures, hospital course, admission/discharge meds, follow-ups, and pending results.",
      "Performs automated medication reconciliation comparing admission vs. discharge lists to categorize started, stopped, and continued drugs.",
      "Flags clinical conflicts (e.g., diagnosis without expected medication coverage, pending results needing follow-up) and escalates for human review.",
      "Persists feedback memory and traceable observability logs to support iterative safety and quality improvements.",
    ],
    challenges: [
      {
        challenge: "Linear LLM chains cannot adapt when missing meds or clinical conflicts appear.",
        solution:
          "Designed a dynamic Planner/Replanner LangGraph graph that conditionally triggers safety nodes.",
      },
      {
        challenge: "High-stakes clinical outputs require auditability and human oversight.",
        solution:
          "Added structured conflict escalation, traceable execution logs, and a persistent feedback loop.",
      },
    ],
    architecture: [
      {
        title: "Clinical PDF Ingest",
        detail: "Extracts structured diagnoses, allergies, hospital course, meds, and pending results.",
      },
      {
        title: "Planner Node",
        detail: "Dynamically decides next tool/node: med reconciliation, safety review, or draft.",
      },
      {
        title: "Reconcile & Check",
        detail: "Compares admission/discharge meds and detects coverage gaps or pending-result conflicts.",
      },
      {
        title: "Validate & Log",
        detail: "Generates structured summary with human-review escalation, trace logs & feedback memory.",
      },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "AI, LLM & Agentic Systems",
    subtitle: "From fine-tuned local weights to production RAG and stateful agent workflows.",
    items: [
      "LangGraph",
      "LangChain",
      "RAG Pipelines",
      "AI Agents & Tool Use",
      "LoRA / QLoRA Fine-Tuning",
      "PyTorch",
      "Hugging Face PEFT",
      "llama.cpp (GGUF)",
      "Vector Search / pgvector",
      "Cross-Encoder Reranking",
      "OCR & PDF Extraction",
      "Gemini / Groq / OpenAI APIs",
    ],
  },
  {
    category: "Full-Stack & Frontend",
    subtitle: "Type-safe, accessible, high-craft web applications built for speed.",
    items: [
      "TypeScript",
      "JavaScript (ES2024)",
      "Next.js (App Router)",
      "React 19",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "Vite",
      "HTML5 & CSS3",
      "Figma / UI Craft",
      "NDJSON Streaming UI",
      "Responsive Design",
    ],
  },
  {
    category: "Backend, APIs & Data",
    subtitle: "Scalable services, event-driven architecture, and clean data modeling.",
    items: [
      "Python",
      "FastAPI",
      "Node.js",
      "Express.js",
      "Go (Fiber)",
      "PostgreSQL",
      "MongoDB / Mongoose",
      "Redis Streams",
      "SQL / MySQL",
      "REST APIs",
      "Pydantic v2 / Zod",
      "JWT & RBAC",
    ],
  },
  {
    category: "Systems, Testing & DevOps",
    subtitle: "Shipping reliable, observable software with automated verification.",
    items: [
      "Docker & Compose",
      "Git & GitHub Actions CI",
      "Transactional Outbox",
      "Signed Webhooks",
      "Pytest",
      "node:test & Supertest",
      "Helmet & Rate Limiting",
      "Vercel / Netlify",
      "Render / Railway",
      "Postman",
      "Data Structures & Algo",
      "DBMS & OOPs",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science & Engineering",
    institution: "Babu Banarasi Das Northern India Institute of Technology",
    university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    session: "2023 – 2026",
    scoreLabel: "CGPA",
    scoreValue: "7.57 / 10",
    graduation: "2026",
  },
  {
    degree: "Diploma",
    field: "Computer Science & Engineering",
    institution: "Government Polytechnic Latehar",
    university: "Jharkhand University of Technology (JUT)",
    session: "2019 – 2022",
    scoreLabel: "Percentage",
    scoreValue: "80%",
    graduation: "2022",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Agentic AI with LangChain and LangGraph",
    issuer: "IBM (Coursera)",
    year: "2026",
    pdfUrl: "/certificates/AgenticAI-LangChain-LanGraph-Certification.pdf",
    verifyUrl: "https://coursera.org/verify/WS8TEXEXVR80",
  },
  {
    title: "Build AI Agents using MCP",
    issuer: "IBM (Coursera)",
    year: "2026",
    pdfUrl: "/certificates/AI-Agents-MCP-Certification.pdf",
    verifyUrl: "https://coursera.org/verify/WY634XTHHD9K",
  },
  {
    title: "Advanced RAG with Vector Databases and Retrievers",
    issuer: "IBM (Coursera)",
    year: "2026",
    pdfUrl: "/certificates/AdvancedRAG-VectorDB-Certification.pdf",
    verifyUrl: "https://coursera.org/verify/KLWNDLFUYHPX",
  },
  {
    title: "Build Multimodal Generative AI Applications",
    issuer: "IBM (Coursera)",
    year: "2026",
    pdfUrl: "/certificates/Multimodal-GenAI-Certification.pdf",
    verifyUrl: "https://coursera.org/verify/WMHNNL6J2ZO2",
  },
  {
    title: "AI for All: From Basics to GenAI Practice",
    issuer: "NVIDIA",
    year: "2026",
    pdfUrl: "/certificates/Nvidia-AI-for-All-Certification.pdf",
    verifyUrl: "https://learn.nvidia.com/",
  },
  {
    title: "Introduction to Networking",
    issuer: "NVIDIA",
    year: "2026",
    pdfUrl: "/certificates/Nvidia-Networking-Certification.pdf",
    verifyUrl: "https://learn.nvidia.com/",
  },
  {
    title: "Generative AI Applications",
    issuer: "IBM (Coursera)",
    year: "2026",
    pdfUrl: "/certificates/generative-ai-applications.pdf",
    verifyUrl: "https://coursera.org/verify/ZNF50ZSM9IZF",
  },
  {
    title: "Artificial Intelligence Essentials",
    issuer: "Univ. of Pennsylvania (Coursera)",
    year: "2026",
    pdfUrl: "/certificates/AI-Essentials-Certification.pdf",
    verifyUrl: "https://coursera.org/verify/AJCR7OZ4TTAR",
  },
  {
    title: "SQL Foundations",
    issuer: "Microsoft (Coursera)",
    year: "2026",
    pdfUrl: "/certificates/SQL-Certification.pdf",
    verifyUrl: "https://coursera.org/verify/PMO7PL84Q4MA",
  },
  {
    title: "Full Stack Python & Django Framework",
    issuer: "Udemy · 74 Hours",
    year: "2026",
    pdfUrl: "/certificates/Full-Stack-Development-Udemy.pdf",
    verifyUrl: "https://ude.my/UC-5ed8eb80-fb20-423f-8ab5-049e38109841",
  },
  {
    title: "MERN Stack Development & DSA",
    issuer: "ShapeMySkills × Ducat",
    year: "2025",
    pdfUrl: "/certificates/mern-stack-development-dsa.pdf",
    verifyUrl: "https://shapemyskills.in/e-certificate/68d12eef8ae46067417c34b0",
  },
  {
    title: "EF SET English Certificate (C2 Proficient · 76/100)",
    issuer: "EF SET",
    year: "2026",
    pdfUrl: "/certificates/EF%20SET%20Certificate.pdf",
    verifyUrl: "https://cert.efset.org/iZWUB4",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
