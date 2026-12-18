"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  FolderKanban,
  Home,
  Moon,
  Play,
  Sun,
  User,
  Wrench,
  Mail,
  FileText,
  GraduationCap,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { profile, projects } from "@/lib/data";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const openCustom = () => setOpen(true);

    document.addEventListener("keydown", down);
    window.addEventListener("shivam:open-cmdk", openCustom);
    return () => {
      document.removeEventListener("keydown", down);
      window.removeEventListener("shivam:open-cmdk", openCustom);
    };
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Global Command Menu"
    >
      <Command.Input placeholder="Jump to project, section, or action..." />
      <Command.List>
        <Command.Empty>No matching commands found.</Command.Empty>

        <Command.Group heading="Navigation">
          <Command.Item onSelect={() => run(() => router.push("/#home"))}>
            <Home className="h-4 w-4 text-muted" />
            <span>Home</span>
          </Command.Item>
          <Command.Item onSelect={() => run(() => router.push("/#about"))}>
            <User className="h-4 w-4 text-muted" />
            <span>About</span>
          </Command.Item>
          <Command.Item onSelect={() => run(() => router.push("/#projects"))}>
            <FolderKanban className="h-4 w-4 text-muted" />
            <span>Projects (06)</span>
          </Command.Item>
          <Command.Item onSelect={() => run(() => router.push("/#skills"))}>
            <Wrench className="h-4 w-4 text-muted" />
            <span>Capabilities & Skills</span>
          </Command.Item>
          <Command.Item onSelect={() => run(() => router.push("/#credentials"))}>
            <GraduationCap className="h-4 w-4 text-muted" />
            <span>Education & Certifications</span>
          </Command.Item>
          <Command.Item onSelect={() => run(() => router.push("/#contact"))}>
            <Mail className="h-4 w-4 text-muted" />
            <span>Contact</span>
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Case Studies">
          {projects.map((p) => (
            <Command.Item
              key={p.slug}
              onSelect={() => run(() => router.push(`/projects/${p.slug}`))}
            >
              <span className="font-mono text-xs text-muted">{p.order}</span>
              <span className="flex-1">{p.title}</span>
              <span className="text-xs text-muted">{p.category}</span>
            </Command.Item>
          ))}
        </Command.Group>

        <Command.Group heading="Actions">
          <Command.Item
            onSelect={() =>
              run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))
            }
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4 text-muted" />
            ) : (
              <Moon className="h-4 w-4 text-muted" />
            )}
            <span>
              Switch to {resolvedTheme === "dark" ? "Light" : "Dark"} Mode
            </span>
          </Command.Item>
          <Command.Item
            onSelect={() =>
              run(() => {
                if (window.location.pathname !== "/") {
                  router.push("/");
                  window.setTimeout(
                    () => window.dispatchEvent(new CustomEvent("shivam:replay-intro")),
                    180
                  );
                } else {
                  window.dispatchEvent(new CustomEvent("shivam:replay-intro"));
                }
              })
            }
          >
            <Play className="h-4 w-4 text-muted" />
            <span>Replay Intro Animation</span>
          </Command.Item>
          <Command.Item
            onSelect={() =>
              run(() => window.open(profile.resumeViewUrl, "_blank", "noopener"))
            }
          >
            <FileText className="h-4 w-4 text-muted" />
            <span>View Resume</span>
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted" />
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Social">
          <Command.Item
            onSelect={() =>
              run(() => window.open(profile.githubUrl, "_blank", "noopener"))
            }
          >
            <FaGithub className="h-4 w-4 text-muted" />
            <span>GitHub (@shivam-js)</span>
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted" />
          </Command.Item>
          <Command.Item
            onSelect={() =>
              run(() => window.open(profile.linkedinUrl, "_blank", "noopener"))
            }
          >
            <FaLinkedin className="h-4 w-4 text-muted" />
            <span>LinkedIn</span>
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted" />
          </Command.Item>
          <Command.Item
            onSelect={() =>
              run(() => window.open(profile.twitterUrl, "_blank", "noopener"))
            }
          >
            <FaXTwitter className="h-4 w-4 text-muted" />
            <span>X / Twitter</span>
            <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted" />
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
