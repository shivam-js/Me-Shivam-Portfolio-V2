"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, FileDown, Play, Search } from "lucide-react";
import { profile } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const triggerIntro = () => {
    window.dispatchEvent(new CustomEvent("shivam:replay-intro"));
  };

  const openCmdk = () => {
    window.dispatchEvent(new CustomEvent("shivam:open-cmdk"));
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border"
    >
      {/* Subtle architectural backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,#000_40%,transparent_100%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[620px] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[120px]" />

      {/* Minimal top utility strip */}
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 pt-6 sm:pt-8">
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-ink"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-surface font-mono text-[11px] font-semibold text-ink">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCmdk}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-ink/25 hover:text-ink"
          >
            <Search className="h-3 w-3" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded border border-border bg-canvas px-1 py-0.5 text-[10px] leading-none">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={triggerIntro}
            title="Replay intro animation"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-ink/25 hover:text-ink"
          >
            <Play className="h-3 w-3" />
            <span className="hidden sm:inline">Intro</span>
          </button>
        </div>
      </div>

      {/* Main editorial hero */}
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-14 md:grid-cols-[1fr_240px] md:items-center md:pb-28 md:pt-20 lg:grid-cols-[1fr_280px]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="eyebrow mb-6 flex items-center gap-2.5"
          >
            <span className="h-2 w-2 rounded-full bg-accent animate-subtle-pulse" />
            {profile.status}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
            className="max-w-3xl text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.045em] text-ink sm:text-5xl lg:text-[3.75rem]"
          >
            {profile.tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.subtagline}
          </motion.p>

          {/* Target role chips */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
            className="mt-6 flex max-w-2xl flex-wrap gap-1.5"
          >
            {profile.targetRoles.map((role) => (
              <span
                key={role}
                className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent/40 hover:text-ink"
              >
                {role}
              </span>
            ))}
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-85"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={profile.resumeViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-canvas px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface"
            >
              <FileDown className="h-4 w-4" />
              Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              Let&apos;s connect →
            </a>
          </motion.div>

          <p className="mt-4 font-mono text-[11px] text-muted">
            {profile.fullTimeGoal}
          </p>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-6"
          >
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-mono text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs leading-snug text-muted">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Crisp portrait card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
          className="hidden md:block"
        >
          <div className="relative rounded-2xl border border-border bg-surface p-2 shadow-sm">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-elevated">
              <Image
                src={profile.avatarUrl}
                alt={profile.name}
                fill
                priority
                sizes="280px"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1 pb-1">
              <div>
                <p className="text-sm font-medium tracking-tight text-ink">
                  {profile.name}
                </p>
                <p className="font-mono text-[10px] text-muted">
                  {profile.roleLabel}
                </p>
              </div>
              <span className="h-2 w-2 rounded-full bg-accent" title="Available" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
