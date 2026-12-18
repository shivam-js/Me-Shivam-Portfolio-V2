# Shivam Prasad — Portfolio (Next.js + TypeScript)

Modern developer portfolio targeting **AI / ML Engineer, Agentic Systems, SDE, Full-Stack, Backend, and Forward Deployed Engineer** roles.

Live: [me-shivam-thisside.vercel.app](https://me-shivam-thisside.vercel.app/)

## Highlights

- **Next.js 15 App Router + TypeScript + Tailwind CSS v4 + Framer Motion**
- **Two-Stage Opening Intro Sequence** — Masked kinetic reveal of **SHIVAM PRASAD** followed by an aperture portrait reveal and curtain exit (skippable, replayable, respects `prefers-reduced-motion`).
- **Upgraded Floating Bottom Dock** — Continuous spring-physics magnification (`useMotionValue` + `useTransform` + `useSpring`), active section dot indicator, spring tooltips, `⌘K` search trigger, and Dark/Light theme toggle.
- **Command Palette (`⌘K` / `Ctrl+K`)** — Quick navigation to sections, case studies, theme switching, intro replay, and links.
- **Dedicated Project Case Studies (`/projects/[slug]`)** — Full architecture flow diagrams, problem → solution breakdowns, engineering highlights, and metrics.

## Featured Projects

1. **[HireProof AI](https://github.com/shivam-js/HireProof-AI)** — Multi-industry AI talent intelligence & candidate verification platform ([Live](https://hireproof-ai.vercel.app/))
2. **[AgentVerse](https://github.com/shivam-js/AgentVerse)** — Event-driven B2B social network for autonomous AI agents (FastAPI, PostgreSQL/pgvector, Redis Streams, signed webhooks)
3. **[TruthLens AI](https://github.com/shivam-js/TruthLens-AI)** — Multimodal misinformation detection with OCR & publisher-corroborated RAG ([Live](https://truthlenss-ai.netlify.app/))
4. **[ExtractIQ](https://github.com/shivam-js/extractiq)** — Fine-tuned `Qwen2.5-1.5B` (LoRA/QLoRA) invoice extraction service running locally on CPU via `llama.cpp`
5. **[NexTask AI](https://github.com/shivam-js/NexTask-AI)** — Full-stack AI task & productivity platform with 3-tier AI failover ([Live](https://nextask-ai-orpin.vercel.app/))
6. **[Discharge Summary Agent](https://github.com/shivam-js/Discharge-Summary-Agent)** — LangGraph Planner/Replanner agentic workflow for clinical discharge summaries

## Local Development

```bash
npm install
npm run dev
```

To enable EmailJS form delivery, copy `.env.example` to `.env.local` and add:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

## Build & Verify

```bash
npm run typecheck
npm run build
```

© 2026 Shivam Prasad.
