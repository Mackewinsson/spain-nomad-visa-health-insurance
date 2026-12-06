import Link from "next/link";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";

export function SiteFooter() {
  const guidePages = nichePages.filter((p) => !p.slug.startsWith("cities/"));
  const cityPages = nichePages.filter((p) => p.slug.startsWith("cities/"));

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 pt-12 pb-24 md:pb-10 text-xs text-slate-600">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--theme-accent)] text-[11px] font-black text-white">
                SN
              </span>
              <p className="font-extrabold text-sm text-slate-900">{nicheConfig.brandName}</p>
            </div>
            <p className="mt-3 leading-relaxed text-slate-600">{nicheConfig.description}</p>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
              DGSFP-Registered Insurers Only
            </p>
          </div>

          <div className="min-w-0">
            <p className="font-bold text-sm text-slate-900 mb-3">Guides &amp; Comparisons</p>
            <ul className="space-y-2">
              {guidePages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}/`}
                    className="hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors leading-snug block"
                  >
                    {p.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <p className="font-bold text-sm text-slate-900 mb-3">Spain City Hubs</p>
            <ul className="space-y-2">
              {cityPages.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}/`}
                    className="hover:text-[var(--theme-accent)] underline-offset-2 hover:underline transition-colors leading-snug block"
                  >
                    {p.h1}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] text-slate-500">
              All regions: {nicheConfig.areaServed.join(" · ")}
            </p>
          </div>

          <div className="min-w-0">
            <p className="font-bold text-sm text-slate-900 mb-3">Visa Compliance Desk</p>
            <ul className="space-y-2 text-slate-600">
              <li>Ley 28/2022 · UGE-CE &amp; Consulate Verified</li>
              <li>Zero Co-pays (Sin Copagos) &amp; €0 Deductible</li>
              <li>Sanitas · Adeslas · ASISA · DKV · Allianz</li>
            </ul>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href="#quote"
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors"
              >
                Get Zero-Copay Quote
              </a>
              <a
                href="#calculator"
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
              >
                Open 2026 Rate Calculator
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-slate-200 pt-6 text-[11px] text-slate-500">
          <p>
            © 2026 {nicheConfig.brandName}. Independent Spain Digital Nomad Visa Health Insurance Guide.
          </p>
          <p>
            Rates are indicative 2026 EUR estimates across DGSFP-licensed carriers. Verify final certificate terms prior to filing.
          </p>
        </div>
      </div>
    </footer>
  );
}
