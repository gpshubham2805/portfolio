
"use client";

import Link from "next/link";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import { ArrowUpRight, Download } from "lucide-react";
import { socialLinks } from "@/data/portfolio";

const RESUME_URL = "/resume.pdf";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background px-4 py-14 text-foreground sm:px-6 lg:px-8">
      {/* Subtle gradient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr_0.7fr]">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold tracking-tight text-foreground">
              Shubham{" "}
              <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
                Shukla
              </span>
            </div>

            <p className="mt-3 max-w-md text-sm font-medium leading-7 text-muted-foreground">
              AI/ML Engineer | Full Stack Developer
            </p>

            <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">
              Somewhere between curiosity and code, great things begin.
              <br />
              Think deeply. Build boldly. Stay curious.
              <br />
              @gpshubham_shukla
            </p>
          </div>

          {/* Resume */}
          <div>
            <div className="pl-4 text-xs font-bold uppercase tracking-[0.24em] text-foreground">
              Resume
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-card-foreground transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                View Resume
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </a>

              <a
                href={RESUME_URL}
                download="Shubham-Shukla-Resume.pdf"
                className="group inline-flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-card-foreground transition duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Download
                <Download className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-primary" />
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.24em] text-foreground">
              Connect
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={socialLinks[0].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card text-card-foreground transition hover:-translate-y-1 hover:border-primary/50 hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <FaGithub className="h-5 w-5" />
              </a>

              <a
                href={socialLinks[1].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card text-card-foreground transition hover:-translate-y-1 hover:border-primary/50 hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <FaLinkedin className="h-5 w-5" />
              </a>

              <a
                href="mailto:gpshubham69@gmail.com"
                aria-label="Email"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card text-card-foreground transition hover:-translate-y-1 hover:border-primary/50 hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <FaEnvelope className="h-5 w-5" />
              </a>
            </div>

            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Designed &amp; Developed by Shubham Shukla
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Shubham Shukla. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={socialLinks[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              GitHub
            </a>

            <a
              href={socialLinks[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              LinkedIn
            </a>

            <a
              href="mailto:gpshubham69@gmail.com"
              className="font-medium transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
