import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border pb-28 pt-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-muted sm:flex-row">
        <p className="font-mono">
          © {new Date().getFullYear()} {profile.name} · Built with Next.js & TypeScript
        </p>
        <div className="flex items-center gap-5 font-mono">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
          <a
            href={profile.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            X
          </a>
          <a
            href={profile.resumeViewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
