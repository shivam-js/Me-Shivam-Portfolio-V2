"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <p className="eyebrow mb-4">03 — Capabilities</p>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Technical Stack &amp; Engineering Depth
          </h2>
          <p className="max-w-md text-sm text-muted">
            Structured across AI/LLM systems, full-stack web engineering, distributed backends, and production reliability.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-ink/20"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-ink">
                    {group.category}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {group.subtitle}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-accent">
                  0{idx + 1}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink/85 transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
