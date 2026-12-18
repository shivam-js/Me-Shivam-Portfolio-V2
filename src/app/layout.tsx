import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { FloatingDock } from "@/components/layout/floating-dock";
import { CommandPalette } from "@/components/layout/command-palette";
import { profile, SITE_URL } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${profile.name} — AI Engineer & Full-Stack SDE`,
  description: profile.subtagline,
  keywords: [
    "Shivam Prasad",
    "AI Engineer",
    "Software Engineer",
    "SDE",
    "Full-Stack Developer",
    "LLM",
    "RAG",
    "LangGraph",
    "Next.js",
    "TypeScript",
    "FastAPI",
  ],
  openGraph: {
    title: `${profile.name} — AI Engineer & Full-Stack SDE`,
    description: profile.subtagline,
    url: SITE_URL,
    siteName: profile.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — AI Engineer & Full-Stack SDE`,
    description: profile.subtagline,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
          <CommandPalette />
          <FloatingDock />
        </ThemeProvider>
      </body>
    </html>
  );
}
