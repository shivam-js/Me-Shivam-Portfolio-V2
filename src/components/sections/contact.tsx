"use client";

import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, CheckCircle2, FileText, Loader2, Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { profile } from "@/lib/data";

export function Contact() {
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setFeedback(
        "Direct email dispatch is not configured yet (set NEXT_PUBLIC_EMAILJS_* in .env.local), or reach out via LinkedIn / X below."
      );
      return;
    }

    try {
      setStatus("sending");
      setFeedback("");
      await emailjs.send(serviceId, templateId, formData, publicKey);
      setStatus("success");
      setFeedback("Message sent. Thanks for reaching out — I'll get back to you shortly.");
      setFormData({ user_name: "", user_email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback("Failed to send message. Please try again or reach out on LinkedIn.");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          {/* Left column */}
          <div>
            <p className="eyebrow mb-4">05 — Contact</p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
              Let&apos;s build something high-impact together.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
              Open to full-time AI / ML Engineer, Software Engineer (SDE), Full-Stack, Backend, and Forward Deployed Engineer roles, plus meaningful collaborations.
            </p>

            <div className="mt-8 space-y-2.5">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex max-w-sm items-center justify-between rounded-lg border border-border bg-surface px-4 py-3 text-sm text-ink transition-colors hover:border-accent/40"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FaLinkedin className="h-4 w-4 text-accent" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted" />
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex max-w-sm items-center justify-between rounded-lg border border-border bg-surface px-4 py-3 text-sm text-ink transition-colors hover:border-accent/40"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FaGithub className="h-4 w-4 text-ink" />
                  github.com/shivam-js
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted" />
              </a>

              <a
                href={profile.twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex max-w-sm items-center justify-between rounded-lg border border-border bg-surface px-4 py-3 text-sm text-ink transition-colors hover:border-accent/40"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FaXTwitter className="h-4 w-4 text-ink" />
                  @Shivam_thisside
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted" />
              </a>

              <a
                href={profile.resumeDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex max-w-sm items-center justify-between rounded-lg border border-border bg-surface px-4 py-3 text-sm text-ink transition-colors hover:border-accent/40"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-muted" />
                  Download Resume (PDF)
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted" />
              </a>
            </div>
          </div>

          {/* Right column: Contact form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="user_name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  Name
                </label>
                <input
                  id="user_name"
                  type="text"
                  required
                  value={formData.user_name}
                  onChange={(e) =>
                    setFormData({ ...formData, user_name: e.target.value })
                  }
                  placeholder="Your name"
                  className="w-full rounded-md border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="user_email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
                >
                  Email
                </label>
                <input
                  id="user_email"
                  type="email"
                  required
                  value={formData.user_email}
                  onChange={(e) =>
                    setFormData({ ...formData, user_email: e.target.value })
                  }
                  placeholder="you@company.com"
                  className="w-full rounded-md border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="subject"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
              >
                Subject
              </label>
              <input
                id="subject"
                type="text"
                required
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                placeholder="Role opportunity, collaboration, or question"
                className="w-full rounded-md border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-muted"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Tell me about the role, team, or project..."
                className="w-full resize-none rounded-md border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </button>

            {feedback && (
              <p
                className={`mt-4 flex items-start gap-2 text-xs leading-relaxed ${
                  status === "success" ? "text-emerald-500" : "text-muted"
                }`}
              >
                {status === "success" && (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                )}
                <span>{feedback}</span>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
