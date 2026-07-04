"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-xr-line bg-xr-ink/90 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          aria-label={`${site.name} home`}
          className="flex items-center gap-2"
          onClick={closeMenu}
        >
          <span
            aria-hidden
            className="flex h-8 w-8 items-center justify-center rounded-md border border-xr-green/50 bg-xr-greenFaint font-mono text-sm font-bold text-xr-green shadow-glow-sm"
          >
            X
          </span>
          <span className="text-base font-bold tracking-tight text-xr-text">
            {site.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-2.5 py-2 text-sm font-medium transition hover:text-xr-green ${
                  active ? "text-xr-green" : "text-xr-mist"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={site.primaryCta.href}
            className="btn-primary hidden px-4 py-2 sm:inline-flex"
          >
            {site.primaryCta.label}
          </Link>
          {/* Settings is reachable through this icon action. */}
          <Link
            href="/settings"
            aria-label="Settings and diagnostics"
            className="btn-ghost border border-xr-line p-2"
          >
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z" />
            </svg>
          </Link>
          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="btn-ghost border border-xr-line p-2 xl:hidden"
          >
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {open && (
        <nav
          aria-label="Primary mobile"
          className="border-t border-xr-line bg-xr-ink xl:hidden"
        >
          <div className="container-site flex flex-col gap-0.5 py-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-xr-mist transition hover:bg-xr-raised hover:text-xr-green"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={site.primaryCta.href}
              onClick={closeMenu}
              className="btn-primary mt-2"
            >
              {site.primaryCta.label}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
