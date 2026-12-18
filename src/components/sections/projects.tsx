"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects, type ProjectCategory } from "@/lib/data";
import { ProjectVisual } from "@/components/project/project-visual";

type FilterValue = "All" | ProjectCategory;

const filters: FilterValue[] = [
  "All",
  "Full-Stack AI",
  "AI Systems",
  "ML / Fine-Tuning",
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4">02 — Selected Work</p>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
              Featured AI &amp; SDE Systems
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
              Ordered flagship engineering builds spanning hybrid RAG, event-driven multi-agent infrastructure, fine-tuned local LLMs, and resilient full-stack products. Click any card for its full architecture case study.
            </p>
          </div>

          {/* Crisp underline / pill filter tabs */}
          <div className="flex flex-wrap gap-1.5">
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-accent/50 bg-accent/10 text-accent"
                      : "border-border bg-surface text-muted hover:text-ink"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Exact ordered project grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-canvas transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_14px_40px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
            >
              {/* Visual header */}
              <Link
                href={`/projects/${project.slug}`}
                className="relative block h-48 w-full overflow-hidden border-b border-border"
                aria-label={`Read ${project.title} case study`}
              >
                <ProjectVisual project={project} priority={index < 3} />
                <span className="absolute left-3 top-3 rounded border border-border bg-canvas/85 px-2 py-0.5 font-mono text-[10px] font-medium text-ink backdrop-blur-md">
                  {project.order}
                </span>
                <span className="absolute right-3 top-3 rounded border border-border bg-canvas/85 px-2 py-0.5 font-mono text-[10px] text-muted backdrop-blur-md">
                  {project.status}
                </span>
              </Link>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                      {project.category}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-muted">
                    {project.year}
                  </span>
                </div>

                <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-muted">
                  {project.tagline}
                </p>

                {/* Tech pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-muted">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                {/* Actions footer */}
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-ink transition-colors hover:text-accent"
                  >
                    Case study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>

                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-muted transition-colors hover:text-ink"
                    >
                      <FaGithub className="h-3.5 w-3.5" />
                      Code
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-accent transition-opacity hover:opacity-80"
                      >
                        Live
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
