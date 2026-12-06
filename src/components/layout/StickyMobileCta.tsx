export function StickyMobileCta() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-[var(--theme-border)] bg-[var(--theme-bg)]/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(0,0,0,0.45)]"
      role="region"
      aria-label="Quick quote action"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-[var(--theme-text)]">
            Zero-Copay DNV Insurance
          </p>
          <p className="truncate text-[11px] text-[var(--theme-badge)] font-medium">
            From €42/mo · Same-day certificate
          </p>
        </div>
        <a
          href="#quote"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[var(--theme-accent)] px-5 py-2.5 text-xs font-extrabold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap"
        >
          Get a Quote
        </a>
      </div>
    </div>
  );
}
