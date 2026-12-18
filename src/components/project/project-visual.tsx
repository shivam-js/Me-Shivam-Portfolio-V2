"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, Cpu, ShieldCheck, Webhook, Zap } from "lucide-react";
import type { ProjectItem } from "@/lib/data";

function AgentVerseVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-surface p-5">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-55" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/15 blur-2xl" />

      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded border border-border bg-canvas/90 px-2 py-0.5 font-mono text-[10px] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-subtle-pulse" />
          event-driven · redis-streams
        </span>
        <span className="font-mono text-[10px] text-muted">pgvector + fts</span>
      </div>

      <div className="relative my-auto grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5">
        <div className="rounded-lg border border-border bg-canvas/95 p-2.5 shadow-sm">
          <p className="font-mono text-[9px] uppercase text-muted">Ingest</p>
          <p className="mt-0.5 text-[11px] font-medium text-ink">Outbox</p>
          <p className="font-mono text-[9px] text-accent">Postgres</p>
        </div>
        <ArrowRight className="h-3.5 w-3.5 text-muted" />
        <div className="rounded-lg border border-accent/40 bg-accent/5 p-2.5 shadow-sm">
          <p className="font-mono text-[9px] uppercase text-accent">Route</p>
          <p className="mt-0.5 text-[11px] font-medium text-ink">Reranker</p>
          <p className="font-mono text-[9px] text-muted">Hybrid</p>
        </div>
        <ArrowRight className="h-3.5 w-3.5 text-muted" />
        <div className="rounded-lg border border-border bg-canvas/95 p-2.5 shadow-sm">
          <Webhook className="h-3.5 w-3.5 text-accent" />
          <p className="mt-0.5 text-[11px] font-medium text-ink">Signed</p>
          <p className="font-mono text-[9px] text-muted">HMAC HTTPS</p>
        </div>
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px] text-muted">
        <span className="inline-flex items-center gap-1">
          <ShieldCheck className="h-3 w-3 text-accent" /> Dedup & Retry
        </span>
        <span>FastAPI · Docker</span>
      </div>
    </div>
  );
}

function ExtractIQVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-surface p-5">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-50" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-accent/15 blur-2xl" />

      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded border border-border bg-canvas/90 px-2 py-0.5 font-mono text-[10px] text-muted">
          <Cpu className="h-3 w-3 text-accent" />
          qwen2.5-1.5b · qlora
        </span>
        <span className="font-mono text-[10px] text-accent">GGUF Q4_K_M</span>
      </div>

      <div className="relative my-auto rounded-lg border border-border bg-canvas/95 p-3 font-mono text-[10px] leading-relaxed shadow-sm">
        <div className="mb-1.5 flex items-center justify-between border-b border-border pb-1 text-[9px] text-muted">
          <span>invoice_042.pdf → pydantic v2</span>
          <span className="inline-flex items-center gap-1 text-accent">
            <CheckCircle2 className="h-2.5 w-2.5" /> validated
          </span>
        </div>
        <p className="text-muted">{"{"}</p>
        <p className="pl-3">
          <span className="text-ink">&quot;vendor&quot;</span>:{" "}
          <span className="text-accent">&quot;Acme Cloud Inc.&quot;</span>,
        </p>
        <p className="pl-3">
          <span className="text-ink">&quot;total&quot;</span>:{" "}
          <span className="text-ink">1420.50</span>,
        </p>
        <p className="pl-3">
          <span className="text-ink">&quot;runtime&quot;</span>:{" "}
          <span className="text-muted">&quot;llama.cpp cpu&quot;</span>
        </p>
        <p className="text-muted">{"}"}</p>
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px] text-muted">
        <span>PyMuPDF + Tesseract OCR</span>
        <span>FastAPI</span>
      </div>
    </div>
  );
}

function NexTaskVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-surface p-5">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-50" />
      <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-accent/15 blur-2xl" />

      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded border border-border bg-canvas/90 px-2 py-0.5 font-mono text-[10px] text-muted">
          <Zap className="h-3 w-3 text-accent" />
          ai failover chain
        </span>
        <span className="font-mono text-[10px] text-muted">zod · jwt</span>
      </div>

      <div className="relative my-auto space-y-2">
        {[
          { tier: "TIER 1", name: "Google Gemini", state: "Primary" },
          { tier: "TIER 2", name: "Groq Inference", state: "Auto Fallback" },
          { tier: "TIER 3", name: "Smart Mock Engine", state: "Zero Downtime" },
        ].map((row, idx) => (
          <div
            key={row.tier}
            className="flex items-center justify-between rounded-lg border border-border bg-canvas/95 px-3 py-2 shadow-sm"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  idx === 0 ? "bg-accent" : "bg-muted/60"
                }`}
              />
              <span className="font-mono text-[9px] text-muted">{row.tier}</span>
              <span className="text-[11px] font-medium text-ink">{row.name}</span>
            </div>
            <span className="font-mono text-[9px] text-muted">{row.state}</span>
          </div>
        ))}
      </div>

      <div className="relative flex items-center justify-between font-mono text-[10px] text-muted">
        <span>Task Breakdown · Coach</span>
        <span>React 19 + MERN</span>
      </div>
    </div>
  );
}

export function ProjectVisual({
  project,
  priority = false,
}: {
  project: ProjectItem;
  priority?: boolean;
}) {
  if (project.visualType === "agentverse") return <AgentVerseVisual />;
  if (project.visualType === "extractiq") return <ExtractIQVisual />;
  if (project.visualType === "nextask") return <NexTaskVisual />;

  if (!project.image) return null;

  return (
    <div className="relative h-full w-full overflow-hidden bg-surface">
      <Image
        src={project.image}
        alt={project.title}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-35" />
    </div>
  );
}
