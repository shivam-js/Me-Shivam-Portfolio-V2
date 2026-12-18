"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { profile } from "@/lib/data";

type Stage = "name" | "portrait" | "done";

const NAME_LINE = profile.name.toUpperCase().split("");
const EXPO_EASE = [0.76, 0, 0.24, 1] as const;
const OUT_EASE = [0.22, 1, 0.36, 1] as const;

export function IntroSequence() {
  const [stage, setStage] = useState<Stage>("name");
  const [mounted, setMounted] = useState(false);

  const finish = useCallback(() => {
    setStage("done");
  }, []);

  const runSequence = useCallback(() => {
    setStage("name");
  }, []);

  useEffect(() => {
    setMounted(true);

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setStage("done");
      return;
    }

    const onReplay = () => runSequence();
    window.addEventListener("shivam:replay-intro", onReplay);
    return () => window.removeEventListener("shivam:replay-intro", onReplay);
  }, [runSequence]);

  useEffect(() => {
    if (!mounted || stage === "done") {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    if (stage === "name") {
      const t = window.setTimeout(() => setStage("portrait"), 1250);
      return () => window.clearTimeout(t);
    }

    if (stage === "portrait") {
      const t = window.setTimeout(() => setStage("done"), 1150);
      return () => window.clearTimeout(t);
    }
  }, [mounted, stage]);

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          key="intro-overlay"
          role="dialog"
          aria-label="Portfolio introduction"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: EXPO_EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-canvas text-ink overflow-hidden"
        >
          {/* Subtle architectural dot-grid + ambient accent glow */}
          <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40" />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, ease: OUT_EASE }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[120px]"
          />

          {/* Hairline frame corners */}
          <div className="pointer-events-none absolute left-6 top-6 h-5 w-5 border-l border-t border-border sm:left-10 sm:top-10" />
          <div className="pointer-events-none absolute right-6 top-6 h-5 w-5 border-r border-t border-border sm:right-10 sm:top-10" />
          <div className="pointer-events-none absolute bottom-6 left-6 h-5 w-5 border-b border-l border-border sm:bottom-10 sm:left-10" />
          <div className="pointer-events-none absolute bottom-6 right-6 h-5 w-5 border-b border-r border-border sm:bottom-10 sm:right-10" />

          {/* Stage content */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6">
            <AnimatePresence mode="wait">
              {stage === "name" ? (
                <motion.div
                  key="stage-name"
                  exit={{
                    opacity: 0,
                    y: -22,
                    scale: 0.96,
                    filter: "blur(6px)",
                    transition: { duration: 0.36, ease: EXPO_EASE },
                  }}
                  className="flex flex-col items-center text-center"
                >
                  <motion.span
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: OUT_EASE }}
                    className="eyebrow mb-6 flex items-center gap-2.5"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-subtle-pulse" />
                    Portfolio · 2027
                  </motion.span>

                  <h1
                    aria-label={profile.name}
                    className="flex flex-wrap justify-center overflow-hidden py-1 text-4xl font-semibold leading-none tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
                  >
                    {NAME_LINE.map((char, index) => (
                      <span
                        key={`${char}-${index}`}
                        className="inline-block overflow-hidden"
                      >
                        <motion.span
                          initial={{ y: "115%", opacity: 0 }}
                          animate={{ y: "0%", opacity: 1 }}
                          transition={{
                            duration: 0.58,
                            delay: 0.08 + index * 0.032,
                            ease: OUT_EASE,
                          }}
                          className="inline-block"
                        >
                          {char === " " ? "\u00A0" : char}
                        </motion.span>
                      </span>
                    ))}
                  </h1>

                  {/* Razor-thin progress sweep */}
                  <div className="mt-7 h-[1px] w-48 overflow-hidden bg-border sm:w-64">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1.05, delay: 0.15, ease: OUT_EASE }}
                      className="h-full w-full origin-left bg-accent"
                    />
                  </div>

                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.35, ease: OUT_EASE }}
                    className="mt-5 font-mono text-[11px] uppercase tracking-[0.26em] text-muted sm:text-xs"
                  >
                    {profile.roleLabel}
                  </motion.p>
                </motion.div>
              ) : (
                <motion.div
                  key="stage-portrait"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                    transition: { duration: 0.3, ease: EXPO_EASE },
                  }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Precision aperture portrait reveal */}
                  <div className="relative flex items-center justify-center">
                    {/* Rotating subtle orbital ring */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, rotate: -45 }}
                      animate={{ opacity: 1, scale: 1, rotate: 45 }}
                      transition={{ duration: 0.95, ease: OUT_EASE }}
                      className="pointer-events-none absolute -inset-4 rounded-[36px] border border-dashed border-accent/40 sm:-inset-5"
                    />
                    {/* Halo glow */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 0.65, scale: 1 }}
                      transition={{ duration: 0.8, ease: OUT_EASE }}
                      className="pointer-events-none absolute inset-0 rounded-[28px] bg-accent/20 blur-2xl"
                    />

                    {/* Clipped image container */}
                    <motion.div
                      initial={{
                        clipPath: "inset(45% 45% 45% 45% round 999px)",
                        scale: 0.85,
                      }}
                      animate={{
                        clipPath: "inset(0% 0% 0% 0% round 24px)",
                        scale: 1,
                      }}
                      transition={{ duration: 0.72, ease: EXPO_EASE }}
                      className="relative h-44 w-44 overflow-hidden rounded-3xl border border-border bg-surface p-1.5 shadow-2xl sm:h-52 sm:w-52"
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-[18px]">
                        <Image
                          src={profile.avatarUrl}
                          alt={profile.name}
                          fill
                          priority
                          sizes="208px"
                          className="object-cover"
                        />
                      </div>
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.25, ease: OUT_EASE }}
                    className="mt-8 flex flex-col items-center gap-2"
                  >
                    <p className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {profile.name}
                    </p>
                    <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      AI Systems · Full-Stack SDE
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Discreet skip button */}
          <button
            type="button"
            onClick={finish}
            className="absolute bottom-6 right-6 z-20 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted backdrop-blur-md transition-colors hover:border-ink/30 hover:text-ink sm:bottom-9 sm:right-9"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
