"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  type MotionValue,
} from "framer-motion";
import { useTheme } from "next-themes";
import {
  FolderKanban,
  Wrench,
  User,
  Moon,
  Sun,
  Search,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "@/lib/data";

interface DockItemConfig {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  external?: boolean;
  sectionId?: string;
  action?: "theme" | "cmdk";
}

const dockItems: DockItemConfig[] = [
  {
    id: "about",
    label: "About",
    icon: User,
    href: "/#about",
    sectionId: "about",
  },
  {
    id: "projects",
    label: "Projects",
    icon: FolderKanban,
    href: "/#projects",
    sectionId: "projects",
  },
  {
    id: "skills",
    label: "Skills",
    icon: Wrench,
    href: "/#skills",
    sectionId: "skills",
  },
  {
    id: "github",
    label: "GitHub",
    icon: FaGithub,
    href: profile.githubUrl,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: FaLinkedin,
    href: profile.linkedinUrl,
    external: true,
  },
  {
    id: "cmdk",
    label: "Search (⌘K)",
    icon: Search,
    action: "cmdk",
  },
  {
    id: "theme",
    label: "Theme",
    icon: Moon,
    action: "theme",
  },
];

function DockIcon({
  item,
  mouseX,
  isDesktop,
  isActive,
  resolvedTheme,
  mounted,
  onToggleTheme,
  onOpenCmdk,
}: {
  item: DockItemConfig;
  mouseX: MotionValue<number>;
  isDesktop: boolean;
  isActive: boolean;
  resolvedTheme: string | undefined;
  mounted: boolean;
  onToggleTheme: () => void;
  onOpenCmdk: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Smooth horizontal capsule magnification: wider focused icon with crisp centered proportions
  const restW = isDesktop ? (isActive ? 48 : 36) : isActive ? 42 : 34;
  const nearW = isDesktop ? (isActive ? 54 : 42) : isActive ? 46 : 38;
  const focusW = isDesktop ? 66 : 54;

  const widthSync = useTransform(
    distance,
    isDesktop ? [-120, -60, 0, 60, 120] : [-90, -45, 0, 45, 90],
    [restW, nearW, focusW, nearW, restW]
  );
  const heightSync = useTransform(
    distance,
    isDesktop ? [-120, 0, 120] : [-90, 0, 90],
    isDesktop ? [38, 42, 38] : [34, 38, 34]
  );
  const iconSync = useTransform(
    distance,
    isDesktop ? [-120, 0, 120] : [-90, 0, 90],
    isDesktop ? [16, 19, 16] : [15, 18, 15]
  );

  const springConfig = { mass: 0.12, stiffness: 280, damping: 20 };
  const width = useSpring(widthSync, springConfig);
  const height = useSpring(heightSync, springConfig);
  const iconScale = useSpring(iconSync, springConfig);

  const Icon =
    item.action === "theme" && mounted && resolvedTheme === "light"
      ? Moon
      : item.action === "theme"
        ? Sun
        : item.icon;

  const content = (
    <motion.div
      ref={ref}
      style={{ width, height }}
      onMouseEnter={() => isDesktop && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => isDesktop && setHovered(true)}
      onBlur={() => setHovered(false)}
      className={`relative flex shrink-0 items-center justify-center rounded-full border transition-colors ${
        isActive
          ? "border-accent/25 bg-accent/10 text-ink"
          : "border-transparent text-ink/75 hover:border-border hover:bg-surface-elevated hover:text-ink"
      }`}
    >
      {/* Floating spring tooltip (desktop only) */}
      <AnimatePresence>
        {isDesktop && hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.94 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[10px] font-medium tracking-wide text-ink shadow-lg"
          >
            {item.action === "theme" && mounted
              ? resolvedTheme === "dark"
                ? "Light Mode"
                : "Dark Mode"
              : item.label}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.span
        style={{ width: iconScale, height: iconScale }}
        className={`flex items-center justify-center ${isActive ? "-translate-y-[2px]" : ""}`}
      >
        <Icon className="h-full w-full" />
      </motion.span>

      {/* Active section dot indicator */}
      {isActive && (
        <motion.span
          layoutId="dock-active-dot"
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
          className="absolute bottom-[4px] h-1 w-1 rounded-full bg-accent"
        />
      )}
    </motion.div>
  );

  if (item.action === "theme") {
    return (
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label="Toggle color theme"
        className="flex items-center justify-center rounded-full focus-visible:outline-none"
      >
        {content}
      </button>
    );
  }

  if (item.action === "cmdk") {
    return (
      <button
        type="button"
        onClick={onOpenCmdk}
        aria-label="Open command palette"
        className="flex items-center justify-center rounded-full focus-visible:outline-none"
      >
        {content}
      </button>
    );
  }

  if (item.external && item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={item.label}
        className="flex items-center justify-center rounded-full focus-visible:outline-none"
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={item.href ?? "/"}
      aria-label={item.label}
      className="flex items-center justify-center rounded-full focus-visible:outline-none"
    >
      {content}
    </Link>
  );
}

export function FloatingDock() {
  const mouseX = useMotionValue(Infinity);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("");
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(min-width: 640px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("projects");
      return;
    }

    const sectionIds = ["home", "about", "projects", "skills", "credentials", "contact"];
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 40) {
        setActiveSection("");
        return;
      }

      if (vh + scrollY >= docHeight - 40) {
        setActiveSection("skills");
        return;
      }

      const anchorY = vh * 0.35;
      let current = "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= anchorY) {
          current = id;
        }
      }

      setActiveSection(
        current === "home"
          ? ""
          : current === "credentials" || current === "contact"
            ? "skills"
            : current
      );
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

  // Keep the active section indicator visible inside the horizontally scrollable mobile dock
  useEffect(() => {
    if (isDesktop || !scrollRef.current) return;
    const container = scrollRef.current;
    const activeEl = container.querySelector<HTMLElement>(
      `[data-dock-section="${activeSection}"]`
    );
    if (!activeEl) return;

    const targetLeft =
      activeEl.offsetLeft - container.clientWidth / 2 + activeEl.offsetWidth / 2;

    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeSection, isDesktop]);

  const handleToggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const handleOpenCmdk = () => {
    window.dispatchEvent(new CustomEvent("shivam:open-cmdk"));
  };

  return (
    <nav
      aria-label="Primary floating navigation"
      className="fixed bottom-4 left-1/2 z-50 w-fit max-w-[calc(100vw-20px)] -translate-x-1/2 sm:bottom-6 sm:max-w-none"
    >
      <motion.div
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        onTouchStart={(e) => {
          const touch = e.touches[0];
          if (touch) mouseX.set(touch.clientX);
        }}
        onTouchMove={(e) => {
          const touch = e.touches[0];
          if (touch) mouseX.set(touch.clientX);
        }}
        onTouchEnd={() => mouseX.set(Infinity)}
        onTouchCancel={() => mouseX.set(Infinity)}
        className="flex h-[52px] max-w-full items-center justify-center overflow-hidden rounded-full border shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-2xl sm:h-[54px] sm:overflow-visible dark:shadow-[0_14px_48px_rgba(0,0,0,0.55)]"
        style={{
          background: "var(--dock-bg)",
          borderColor: "var(--dock-border)",
        }}
      >
        <div
          ref={scrollRef}
          className="no-scrollbar flex h-full w-full items-center justify-start overflow-x-auto overflow-y-hidden touch-pan-x [mask-image:linear-gradient(to_right,transparent,black_12px,black_calc(100%-12px),transparent)] sm:w-auto sm:justify-center sm:overflow-visible sm:[mask-image:none]"
        >
          <div className="mx-auto flex h-full w-max items-center justify-center gap-1 px-2.5 sm:gap-1.5 sm:px-3">
            {dockItems.map((item) => (
              <div
                key={item.id}
                data-dock-section={item.sectionId}
                className="flex shrink-0 items-center"
              >
                <DockIcon
                  item={item}
                  mouseX={mouseX}
                  isDesktop={isDesktop}
                  isActive={item.sectionId === activeSection}
                  resolvedTheme={resolvedTheme}
                  mounted={mounted}
                  onToggleTheme={handleToggleTheme}
                  onOpenCmdk={handleOpenCmdk}
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </nav>
  );
}
