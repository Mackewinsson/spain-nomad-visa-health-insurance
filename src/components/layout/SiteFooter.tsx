import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--theme-border)] bg-[var(--theme-surface)] pt-10 pb-20 md:py-10 text-xs text-[var(--theme-muted)]">
      <div className="mx-auto max-w-5xl px-4 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="font-bold text-sm text-[var(--theme-text)]">{nicheConfig.brandName}</p>
          <p className="mt-1.5 leading-relaxed">{nicheConfig.description}</p>
          <p className="mt-2.5 text-[var(--theme-muted)]">
            Spain coverage hubs: {nicheConfig.areaServed.join(" · ")}
          </p>
        </div>
        <div>
          <p className="font-bold text-sm text-[var(--theme-text)] mb-2.5">Guides &amp; Comparisons</p>
          <ul className="space-y-1.5">
            {nichePages.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}/`}
                  className="hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors"
                >
                  {p.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
