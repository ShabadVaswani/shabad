'use client';

import type { PropsWithChildren } from "react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/nav.config";
import { DarkModeToggle } from "@/components/ui/dark-mode-toggle";

const currentYear = new Date().getFullYear();

export function Layout({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const socials = [
    {
      label: "GitHub",
      href: "https://github.com",
      icon: (
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="h-4 w-4 fill-current"
        >
          <path d="M12 .5C5.648.5.5 5.648.5 12c0 5.084 3.292 9.385 7.87 10.907.575.105.785-.248.785-.552 0-.272-.01-1.175-.015-2.13-3.202.696-3.878-1.389-3.878-1.389-.523-1.329-1.278-1.684-1.278-1.684-1.046-.715.079-.7.079-.7 1.157.081 1.765 1.187 1.765 1.187 1.03 1.765 2.706 1.255 3.37.96.104-.747.403-1.255.733-1.543-2.555-.29-5.243-1.277-5.243-5.683 0-1.255.448-2.281 1.183-3.084-.118-.29-.513-1.454.113-3.032 0 0 .966-.31 3.168 1.178a10.94 10.94 0 0 1 2.885-.389c.978.004 1.964.133 2.885.39 2.201-1.489 3.165-1.178 3.165-1.178.628 1.578.233 2.742.115 3.032.737.803 1.182 1.829 1.182 3.084 0 4.418-2.693 5.39-5.257 5.675.414.355.783 1.056.783 2.128 0 1.537-.014 2.775-.014 3.155 0 .308.207.663.79.551C20.212 21.381 23.5 17.08 23.5 12c0-6.352-5.148-11.5-11.5-11.5Z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-current">
          <path d="M5.25 3.5A2.25 2.25 0 1 1 .75 3.5a2.25 2.25 0 0 1 4.5 0ZM.5 8.25h4.5V23.5H.5V8.25Zm7.5 0h4.306v2.082h.063c.598-1.134 2.061-2.33 4.245-2.33 4.541 0 5.386 2.988 5.386 6.87v8.628h-4.5v-7.648c0-1.825-.033-4.174-2.547-4.174-2.55 0-2.94 1.99-2.94 4.045v7.777H8V8.25Z" />
        </svg>
      ),
    },
    {
      label: "X",
      href: "https://x.com",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-current">
          <path d="M18.244 2.25h3.68l-8.04 9.19 9.479 10.31H16.04l-5.293-6.156-6.048 6.156H1.015l8.6-8.752L.5 2.25h7.84l4.776 5.525L18.244 2.25Zm-1.291 18.02h2.04L7.166 4.605H4.98l12 15.665Z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="relative flex min-h-screen flex-col bg-canvas text-ink">
      <div className="sticky left-0 top-0 z-30 h-px w-full bg-gradient-to-r from-purple-500/50 via-fuchsia-400/50 to-cyan-300/50 dark:from-purple-400/40 dark:via-fuchsia-300/40 dark:to-cyan-200/40" />

      <header className="sticky top-0 z-20 border-b border-border bg-surface/80 backdrop-blur dark:bg-[#0A0A0A]/80 dark:border-gray-800">
        <div className="mx-auto w-full max-w-5xl px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-ink/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.5em] text-surface shadow-sm dark:bg-white dark:text-black">
                  SV
                </span>
                <span className="text-[11px] uppercase tracking-[0.3em] text-muted dark:text-gray-400">
                  Portfolio
                </span>
              </div>
              <div className="flex items-center gap-2">
                <DarkModeToggle />
                <button
                  type="button"
                  className="flex h-9 w-10 items-center justify-center rounded-full border border-border text-ink sm:hidden dark:border-gray-700 dark:text-gray-300"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-expanded={mobileOpen}
                  aria-label="Toggle navigation menu"
                >
                  <span className="flex flex-col gap-1">
                    <span className="h-0.5 w-5 rounded-full bg-ink dark:bg-gray-300"></span>
                    <span className="h-0.5 w-5 rounded-full bg-ink dark:bg-gray-300"></span>
                    <span className="h-0.5 w-5 rounded-full bg-ink dark:bg-gray-300"></span>
                  </span>
                </button>
              </div>
            </div>

            <nav aria-label="Primary" className="hidden w-full sm:block">
              <ul className="flex flex-wrap justify-center gap-1 px-1 sm:flex-nowrap sm:justify-end sm:gap-2 sm:px-0">
                {NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.path;

                  return (
                    <li key={item.path}>
                      <Link
                        href={item.path}
                        aria-current={isActive ? "page" : undefined}
                        className="group inline-flex"
                        onClick={() => setMobileOpen(false)}
                      >
                        <span
                          className={`inline-flex items-center rounded-full px-[1px] py-[1px] transition-all duration-200 ${isActive
                            ? "bg-gradient-to-r from-purple-500/90 via-fuchsia-400/90 to-cyan-300/90 shadow-[0_0_12px_rgba(59,130,246,0.18)] dark:from-purple-400/80 dark:via-fuchsia-300/80 dark:to-cyan-200/80"
                            : "group-hover:bg-gradient-to-r group-hover:from-purple-500/30 group-hover:via-fuchsia-400/30 group-hover:to-cyan-300/30 group-hover:shadow-[0_0_10px_rgba(59,130,246,0.15)] dark:group-hover:from-purple-400/20 dark:group-hover:via-fuchsia-300/20 dark:group-hover:to-cyan-200/20"
                            }`}
                        >
                          <span
                            className={`inline-flex items-center gap-2 rounded-full px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 sm:gap-2.5 sm:px-3 sm:text-[11px] ${isActive
                              ? "bg-surface text-ink dark:bg-[#0A0A0A] dark:text-white"
                              : "text-muted/80 group-hover:bg-black/10 group-hover:text-ink dark:text-gray-400 dark:group-hover:bg-white/10 dark:group-hover:text-white"
                              }`}
                          >
                            <span className="text-[10px] tracking-[0.15em] sm:text-[11px]">
                              {item.label}
                            </span>
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <nav
              aria-label="Mobile navigation"
              className={`overflow-hidden transition-all duration-300 sm:hidden ${mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
            >
              <ul className="flex flex-col gap-2 border-t border-border/50 pt-3 dark:border-gray-800">
                {NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.path;

                  return (
                    <li key={`mobile-${item.path}`}>
                      <Link
                        href={item.path}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center justify-center rounded-2xl border px-4 py-3 text-sm font-semibold uppercase tracking-[0.25em] transition ${isActive
                          ? "border-ink/40 text-ink dark:border-gray-600 dark:text-white"
                          : "border-transparent text-muted hover:border-border hover:text-ink dark:text-gray-400 dark:hover:border-gray-700 dark:hover:text-white"
                          }`}
                        onClick={() => setMobileOpen(false)}
                      >
                        <span className="text-sm tracking-[0.15em]">
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-6 py-16">
        {children}
      </main>

      <footer className="border-t border-border bg-surface/80 py-7 text-sm text-muted/80 dark:bg-[#0A0A0A]/80 dark:border-gray-800 dark:text-gray-400">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-6">
          <div className="flex flex-col gap-2 text-[0.8rem] text-muted/70 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-medium uppercase tracking-[0.4em] text-muted/50 dark:text-gray-500">
              © {currentYear} Shabad Vaswani
            </span>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-ink/60 dark:text-gray-400">
                Status
              </span>
              <p className="text-muted/85 dark:text-gray-400">
                Calmly grinding through the next arc.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end gap-4 text-muted/70">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-ink dark:hover:text-white"
                aria-label={item.label}
              >
                <span className="inline-flex items-center justify-center rounded-full bg-transparent p-2 text-muted/70 hover:text-ink/90 dark:text-gray-400 dark:hover:text-white">
                  {item.icon}
                </span>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

