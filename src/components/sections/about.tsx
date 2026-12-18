"use client";

import { motion } from "framer-motion";
import { about } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <p className="eyebrow mb-4">01 — About</p>
        <div className="grid gap-10 md:grid-cols-[240px_1fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
              What I build
            </h2>
          </div>

          <div className="space-y-8">
            <p className="max-w-2xl text-xl font-medium leading-snug tracking-tight text-ink sm:text-2xl">
              {about.heading}
            </p>

            <div className="max-w-2xl space-y-4 text-[15px] leading-relaxed text-muted">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {about.pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="rounded-xl border border-border bg-surface p-5"
                >
                  <span className="font-mono text-[11px] text-accent">
                    {pillar.index}
                  </span>
                  <h3 className="mt-2.5 text-sm font-semibold tracking-tight text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
