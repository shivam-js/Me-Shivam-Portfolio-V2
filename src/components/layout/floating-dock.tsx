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
  House,
  FolderKanban,
  Wrench,
  User,
  FileText,
  Moon,
  Sun,
  Search,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { profile } from "@/lib/data";

interface DockItemConfig {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  external?: boolean;
  sectionId?: string;
  action?: "theme" | "cmdk";
  separatorBefore?: boolean;
  hideOnMobile?: boolean;
}

const dockItems: DockItemConfig[] = [
  { id: "home", label: "Home", icon: House, href: "/#home", sectionId: "home" },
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
  { id: "about", label: "About", icon: User, href: "/#about", sectionId: "about" },
  {
    id: "github",
    label: "GitHub",
    icon: FaGithub,
    href: profile.githubUrl,
    external: true,
    separatorBefore: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: FaLinkedin,
    href: profile.linkedinUrl,
    external: true,
  },
  {
    id: "x",
    label: "X / Twitter",
    icon: FaXTwitter,
    href: profile.twitterUrl,
    external: true,
    hideOnMobile: true,
  },
  {
    id: "resume",
    label: "Resume",
    icon: FileText,
    href: profile.resumeViewUrl,
    external: true,
  },
  {
    id: "cmdk",
    label: "Search (⌘K)",
    icon: Search,
    action: "cmdk",
    separatorBefore: true,
    hideOnMobile: true,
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

  // Smooth continuous magnification physics — zero React re-renders per mouse move
  const sizeSync = useTransform(distance, [-130, -65, 0, 65, 130], [40, 46, 58, 46, 40]);
  const liftSync = useTransform(distance, [-130, 0, 130], [0, -10, 0]);
  const iconSync = useTransform(distance, [-130, 0, 130], [18, 24, 18]);

  const springConfig = { mass: 0.12, stiffness: 260, damping: 18 };
  const size = useSpring(sizeSync, springConfig);
  const y = useSpring(liftSync, springConfig);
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
      style={isDesktop ? { width: size, height: size, y } : { width: 34, height: 34 }}
      onMouseEnter={() => isDesktop && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => isDesktop && setHovered(true)}
      onBlur={() => setHovered(false)}
      className="relative flex items-center justify-center rounded-full border border-transparent text-ink/75 transition-colors hover:border-border hover:bg-surface-elevated hover:text-ink"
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
        style={isDesktop ? { width: iconScale, height: iconScale } : { width: 16, height: 16 }}
        className="flex items-center justify-center"
      >
        <Icon className="h-full w-full" />
      </motion.span>

      {/* Active section dot indicator */}
      {isActive && (
        <motion.span
          layoutId="dock-active-dot"
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
          className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-accent sm:-bottom-1"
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
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("home");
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
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          const id = visible[0].target.id;
          if (id === "credentials" || id === "contact") {
            setActiveSection("about");
          } else {
            setActiveSection(id);
          }
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  const handleToggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const handleOpenCmdk = () => {
    window.dispatchEvent(new CustomEvent("shivam:open-cmdk"));
  };

  return (
    <nav
      aria-label="Primary floating navigation"
      className="fixed bottom-4 left-1/2 z-50 max-w-[calc(100vw-24px)] -translate-x-1/2 sm:bottom-6 sm:max-w-none"
    >
      <motion.div
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={(e) => isDesktop && mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex h-[50px] items-center gap-0.5 rounded-full border px-2 shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-2xl sm:h-[58px] sm:items-end sm:gap-1.5 sm:px-3 sm:pb-2 dark:shadow-[0_14px_48px_rgba(0,0,0,0.55)]"
        style={{
          background: "var(--dock-bg)",
          borderColor: "var(--dock-border)",
        }}
      >
        {dockItems.map((item) => (
          <div
            key={item.id}
            className={item.hideOnMobile ? "hidden sm:flex sm:items-center" : "flex items-center"}
          >
            {item.separatorBefore && (
              <span
                aria-hidden="true"
                className={
                  item.id === "cmdk"
                    ? "mx-1 hidden h-6 w-px bg-border sm:mx-1.5 sm:block"
                    : "mx-1 h-5 w-px bg-border sm:mx-1.5 sm:h-6"
                }
              />
            )}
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
      </motion.div>
    </nav>
  );
}
