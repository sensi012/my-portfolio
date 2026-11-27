"use client";

import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/profile";

export function Navbar() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const current =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    setTheme(current);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-mono text-sm font-medium tracking-tight text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
        >
          {PROFILE.displayName}
        </Link>

        <nav
          aria-label="Primary"
          className="flex items-center gap-5 sm:gap-7 text-sm text-[var(--muted)]"
        >
          <Link
            href="/#projects"
            className="hover:text-[var(--ink)] transition-colors"
          >
            Projects
          </Link>
          <Link
            href="/#skills"
            className="hover:text-[var(--ink)] transition-colors"
          >
            Skills
          </Link>
          <Link
            href="/#credentials"
            className="hidden sm:inline hover:text-[var(--ink)] transition-colors"
          >
            Credentials
          </Link>
          <Link
            href="/#contact"
            className="hover:text-[var(--ink)] transition-colors"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="inline-flex items-center justify-center w-8 h-8 rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
