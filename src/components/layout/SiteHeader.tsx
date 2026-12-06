"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";

function getBrandInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function SiteHeader() {
  const initials = getBrandInitials(nicheConfig.brandName);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs transition-all"
    >
      <div className="hidden sm:block bg-slate-900 text-slate-200 text-xs py-2">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 min-w-0">
          <p className="flex items-center gap-2 font-medium truncate min-w-0">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden="true" />
            <span>DGSFP-Authorized Insurers · UGE-CE &amp; Consulate Compliant</span>
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-slate-300">Same-Day Official Visa Certificate</span>
            <a
              href="#quote"
              className="font-semibold text-teal-300 hover:text-white underline underline-offset-2 transition-colors"
            >
              Request Certificate →
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 py-2.5 min-w-0">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-h-[44px] min-w-0 items-center gap-2.5 group lg:shrink-0"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--theme-accent)] text-sm font-black text-white shadow-xs transition-transform group-hover:scale-105 group-hover:bg-[var(--theme-accent-hover)]">
            {initials}
          </span>
          <span className="truncate text-sm sm:text-base font-extrabold tracking-tight text-slate-900">
            {nicheConfig.brandName}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-5 min-w-0"
        >
          {nicheConfig.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-600 hover:text-[var(--theme-accent)] transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#quote"
            className="hidden lg:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap"
          >
            Get a Quote
          </a>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-panel"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {nicheConfig.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 hover:text-[var(--theme-accent)] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="#quote"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2.5 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors"
            >
              Get a Zero-Copay Quote
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
