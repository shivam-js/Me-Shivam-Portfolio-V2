import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { getProjectBySlug, profile, projects } from "@/lib/data";
import { ProjectVisual } from "@/components/project/project-visual";
import { ArchitectureDiagram } from "@/components/project/architecture-diagram";
import { Footer } from "@/components/layout/footer";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — ${profile.name}`,
    description: project.tagline,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject =
    currentIdx < projects.length - 1 ? projects[currentIdx + 1] : null;

  return (
    <>
      <main className="min-h-screen">
        <div className="mx-auto max-w-4xl px-6 pb-20 pt-10 sm:pt-14">
          {/* Back link */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to all projects
          </Link>

          {/* Header */}
          <header className="mt-8 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="rounded border border-border bg-surface px-2 py-0.5 text-ink">
                {project.order} / 0{projects.length}
              </span>
              <span className="text-accent">{project.category}</span>
              <span className="text-muted">·</span>
              <span className="text-muted">{project.year}</span>
              <span className="text-muted">·</span>
              <span className="text-muted">{project.status}</span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {project.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-sm font-medium text-canvas transition-opacity hover:opacity-85"
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink/30"
              >
                <FaGithub className="h-4 w-4" />
                Source Code
              </a>
            </div>
          </header>

          {/* Metrics strip */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-border bg-surface px-4 py-3.5"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {metric.label}
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-ink">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          {/* Visual preview */}
          <div className="mt-8 h-64 overflow-hidden rounded-xl border border-border sm:h-80">
            <ProjectVisual project={project} priority />
          </div>

          {/* Summary */}
          <section className="mt-12">
            <p className="eyebrow mb-3">Overview</p>
            <p className="text-[15px] leading-relaxed text-muted">
              {project.summary}
            </p>
          </section>

          {/* Architecture Flow */}
          <section className="mt-12">
            <ArchitectureDiagram steps={project.architecture} />
          </section>

          {/* Engineering Highlights */}
          <section className="mt-12">
            <p className="eyebrow mb-4">Key Engineering Highlights</p>
            <ul className="space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-border bg-surface px-4 py-3.5 text-sm leading-relaxed text-ink/90"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Challenges & Solutions */}
          <section className="mt-12">
            <p className="eyebrow mb-4">Problem → Engineering Solution</p>
            <div className="overflow-hidden rounded-xl border border-border">
              <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="hidden bg-surface px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted md:block">
                  Challenge
                </div>
                <div className="hidden bg-surface px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted md:block">
                  Solution
                </div>
              </div>
              <div className="divide-y divide-border">
                {project.challenges.map((row) => (
                  <div
                    key={row.challenge}
                    className="grid grid-cols-1 md:grid-cols-2 md:divide-x md:divide-border"
                  >
                    <div className="p-5 text-sm leading-relaxed text-muted">
                      <span className="mb-1 block font-mono text-[10px] uppercase text-muted md:hidden">
                        Challenge
                      </span>
                      {row.challenge}
                    </div>
                    <div className="bg-surface/40 p-5 text-sm leading-relaxed text-ink">
                      <span className="mb-1 block font-mono text-[10px] uppercase text-accent md:hidden">
                        Solution
                      </span>
                      {row.solution}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Tech Stack */}
          <section className="mt-12">
            <p className="eyebrow mb-4">Technology Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Prev / Next Navigation */}
          <nav
            aria-label="Project navigation"
            className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent/40"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-muted">
                  <ArrowLeft className="h-3 w-3" /> Previous
                </span>
                <p className="mt-1 text-sm font-semibold text-ink group-hover:text-accent">
                  {prevProject.order} · {prevProject.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group rounded-xl border border-border bg-surface p-4 text-right transition-colors hover:border-accent/40"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-muted">
                  Next <ArrowRight className="h-3 w-3" />
                </span>
                <p className="mt-1 text-sm font-semibold text-ink group-hover:text-accent">
                  {nextProject.order} · {nextProject.title}
                </p>
              </Link>
            )}
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
