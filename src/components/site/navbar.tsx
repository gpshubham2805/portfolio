
"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Sun,
  Moon,
  Download,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { navLinks, sectionIds } from "@/data/portfolio";
import type { SectionId } from "@/types/portfolio";

type NavbarProps = {
  activeSection: SectionId;
};

const RESUME_URL = "/resume.pdf";

export function Navbar({ activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const reduceMotion = Boolean(useReducedMotion());
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  function scrollToSection(sectionId: SectionId) {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  function navigateTo(sectionId: SectionId) {
    scrollToSection(sectionId);
    setMenuOpen(false);
  }

  function toggleTheme() {
    setTheme(isDark ? "light" : "dark");
  }

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-3 z-[80] px-3 sm:top-4 sm:px-6 lg:px-8">
      {/* MAIN NAVBAR */}
      <div className="navbar-glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-3 py-2.5 text-card-foreground sm:px-5 sm:py-3">

        {/* BRAND */}
        <button
          type="button"
          onClick={() => navigateTo("home")}
          aria-label="Shubham Shukla — go to homepage"
          className="group flex items-center gap-3 rounded-full pr-2 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <span>
            <span className="block text-xs font-semibold tracking-tight text-foreground sm:text-sm">
              Shubham Shukla
            </span>
            <span className="mt-0.5 block whitespace-nowrap text-[10px] leading-4 text-muted-foreground sm:text-xs">
              AI/ML Engineer
            </span>
          </span>
        </button>

        {/* CURRENT SECTION */}
        <div
          aria-label={`Current section: ${navLinks.find((link) => link.id === activeSection)?.label ?? activeSection}`}
          className="mx-2 flex min-w-0 max-w-32 items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-2 text-xs font-semibold text-primary sm:mx-3 sm:max-w-none lg:hidden"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={activeSection}
              initial={reduceMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
              transition={{ duration: reduceMotion ? 0 : 0.16 }}
              className="truncate"
            >
              {navLinks.find((link) => link.id === activeSection)?.label ?? activeSection}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;

            return (
              <button
                key={link.id}
                type="button"
                onClick={() => navigateTo(link.id)}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary xl:px-4 ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="relative z-10">{link.label}</span>

                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-full border border-primary/15 bg-primary/10"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}

                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-1 left-1/2 z-10 h-0.5 w-5 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-2">

          {/* THEME TOGGLE */}
          <button
            type="button"
            onClick={toggleTheme}
            disabled={!mounted}
            aria-label={
              mounted
                ? `Switch to ${isDark ? "light" : "dark"} mode`
                : "Change color theme"
            }
            title={
              mounted
                ? `Switch to ${isDark ? "light" : "dark"} mode`
                : "Change color theme"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-wait"
          >
            {mounted ? (
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? "light" : "dark"}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, rotate: -30, scale: 0.8 }
                  }
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, rotate: 30, scale: 0.8 }
                  }
                  transition={{ duration: reduceMotion ? 0 : 0.15 }}
                  className="flex"
                >
                  {isDark ? (
                    <Sun className="h-[18px] w-[18px]" />
                  ) : (
                    <Moon className="h-[18px] w-[18px]" />
                  )}
                </motion.span>
              </AnimatePresence>
            ) : (
              <Sun className="h-[18px] w-[18px] opacity-50" />
            )}
          </button>

          {/* RESUME BUTTONS */}
          <div className="hidden items-center gap-2 md:flex">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Resume
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={RESUME_URL}
              download="Shubham-Shukla-Resume.pdf"
              aria-label="Download resume PDF"
              title="Download Resume"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Download className="h-[18px] w-[18px]" />
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen((state) => !state)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, rotate: -45, scale: 0.8 }
                }
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={
                  reduceMotion
                    ? undefined
                    : { opacity: 0, rotate: 45, scale: 0.8 }
                }
                transition={{ duration: reduceMotion ? 0 : 0.16 }}
                className="flex"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={
              reduceMotion ? false : { opacity: 0, y: -12, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion ? undefined : { opacity: 0, y: -12, scale: 0.98 }
            }
            transition={{
              duration: reduceMotion ? 0 : 0.2,
              ease: "easeOut",
            }}
            className="navbar-glass mobile-nav-panel mx-auto mt-3 max-h-[calc(100dvh-6rem)] max-w-7xl overflow-y-auto overscroll-contain rounded-[1.75rem] p-3 text-card-foreground sm:p-4 lg:hidden"
          >
            <div className="grid gap-1.5">
              {sectionIds.map((id) => {
                const isActive = activeSection === id;
                const label =
                  navLinks.find((link) => link.id === id)?.label ?? id;

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => navigateTo(id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-left text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isActive
                        ? "border border-primary/15 bg-primary/10 text-primary"
                        : "border border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <span>{label}</span>

                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] opacity-50">
                      {id}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* MOBILE RESUME ACTIONS */}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-3">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/15 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Resume
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={RESUME_URL}
                download="Shubham-Shukla-Resume.pdf"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <Download className="h-4 w-4" />
                Download
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
