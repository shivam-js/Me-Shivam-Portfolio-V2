"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { certifications, education } from "@/lib/data";

export function Credentials() {
  return (
    <section id="credentials" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <p className="eyebrow mb-4">04 — Background</p>
        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
          Education &amp; Certifications
        </h2>

        {/* Education Timeline */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[200px_1fr]">
          <div className="flex items-start gap-2 text-sm font-medium text-ink">
            <GraduationCap className="mt-0.5 h-4 w-4 text-accent" />
            <span>Education</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-accent">
                      {edu.session}
                    </span>
                    <span className="rounded border border-border bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted">
                      Class of {edu.graduation}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-ink/80">
                    {edu.field}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    {edu.institution}
                  </p>
                  <p className="mt-1 text-xs text-muted">{edu.university}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 font-mono text-xs">
                  <span className="text-muted">{edu.scoreLabel}</span>
                  <span className="font-semibold text-ink">{edu.scoreValue}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="mt-14 grid gap-8 border-t border-border pt-12 lg:grid-cols-[200px_1fr]">
          <div className="flex items-start gap-2 text-sm font-medium text-ink">
            <Award className="mt-0.5 h-4 w-4 text-accent" />
            <span>Certifications</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
                className="flex flex-col justify-between rounded-xl border border-border bg-canvas p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/25"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] text-muted">
                    <span>{cert.issuer}</span>
                    <span>{cert.year}</span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-semibold leading-snug tracking-tight text-ink">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-border pt-3.5 font-mono text-[11px]">
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-accent transition-opacity hover:opacity-80"
                  >
                    PDF <ArrowUpRight className="h-3 w-3" />
                  </a>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
                    >
                      Verify <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
