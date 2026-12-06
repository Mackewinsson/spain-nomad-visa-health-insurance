import Link from "next/link";
import { ComparisonTable } from "@/components/aeo/ComparisonTable";
import { DirectAnswerBox } from "@/components/aeo/DirectAnswerBox";
import { FaqSection } from "@/components/aeo/FaqSection";
import { HowToSteps } from "@/components/aeo/HowToSteps";
import { InteractiveCalculator } from "@/components/aeo/InteractiveCalculator";
import { JsonLd } from "@/components/aeo/JsonLd";
import { LeadCaptureCta } from "@/components/aeo/LeadCaptureCta";
import { nicheConfig } from "@/config/niche.config";
import { getPageBySlug } from "@/data/pages";
import type { NichePageData } from "@/types/seo";

interface NichePageTemplateProps {
  page: NichePageData;
}

export function NichePageTemplate({ page }: NichePageTemplateProps) {
  const isHome = page.slug === "";
  const relatedPages = (page.relatedSlugs ?? [])
    .map((slug) => getPageBySlug(slug))
    .filter((p): p is NichePageData => Boolean(p));

  const trustKpis = [
    { label: "Visa Acceptance", value: "100% UGE & Consulate Compliant" },
    { label: "Policy Structure", value: "Zero Co-pays · Sin Copagos" },
    { label: "Turnaround", value: "Same-Day Official Certificate" },
    { label: "DGSFP Carriers", value: "Sanitas · Adeslas · DKV · ASISA" },
  ];

  return (
    <>
      <JsonLd page={page} />
      <main className="mx-auto w-full max-w-4xl px-4 py-6 sm:py-10">
        {isHome ? (
          <section className="relative mb-8 overflow-hidden rounded-2xl border border-[var(--theme-border)] bg-[#090E14] shadow-xl">
            <img
              src="/images/hero.jpg"
              alt="Remote professional in Spain protected by zero-copay Digital Nomad Visa health insurance"
              width={1344}
              height={768}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#090E14] via-[#090E14]/88 to-[#090E14]/65 sm:bg-gradient-to-r sm:from-[#090E14]/96 sm:via-[#090E14]/86 sm:to-[#090E14]/55"
            />

            <div className="relative z-10 px-5 py-7 sm:px-8 sm:py-10">
              {page.kicker ? (
                <p className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-accent)]/40 bg-[#090E14]/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--theme-badge)] backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" />
                  {page.kicker}
                </p>
              ) : null}

              <h1 className="mt-4 max-w-3xl text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.15]">
                {page.h1}
              </h1>

              <p className="mt-3 max-w-2xl text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                By <span className="font-semibold text-white">{nicheConfig.author.name}</span> ·{" "}
                {nicheConfig.author.role}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href="#quote"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-6 py-3 text-sm font-extrabold text-[var(--theme-accent-text)] shadow-sm hover:bg-[var(--theme-accent-hover)] transition-colors"
                >
                  Get a Zero-Copay Quote
                </a>
                <a
                  href="#calculator"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 bg-[#090E14]/70 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/10 transition-colors"
                >
                  2026 Price Calculator
                </a>
              </div>

              <dl className="mt-7 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 lg:grid-cols-4">
                {trustKpis.map((kpi) => (
                  <div key={kpi.label} className="rounded-lg bg-[#090E14]/70 px-3 py-2.5 border border-white/10 backdrop-blur-xs">
                    <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                      {kpi.label}
                    </dt>
                    <dd className="mt-0.5 text-xs font-bold text-white leading-snug">
                      {kpi.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ) : (
          <>
            <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[var(--theme-muted)]">
              <ol className="flex flex-wrap items-center gap-1.5">
                {page.breadcrumbs.map((crumb, index) => (
                  <li key={crumb.href} className="flex items-center gap-1.5">
                    {index > 0 ? <span className="opacity-50">/</span> : null}
                    <Link href={crumb.href} className="hover:text-[var(--theme-text)] transition-colors">
                      {crumb.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>

            <header className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)]/70 px-5 py-6 sm:px-7">
              {page.kicker ? (
                <p className="inline-flex items-center gap-1.5 rounded-full bg-[var(--theme-accent)]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--theme-badge)] mb-3">
                  {page.kicker}
                </p>
              ) : null}
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--theme-text)] leading-tight">
                {page.h1}
              </h1>
              <p className="mt-2.5 text-xs text-[var(--theme-muted)]">
                By <span className="font-semibold text-[var(--theme-text)]">{nicheConfig.author.name}</span> ·{" "}
                {nicheConfig.author.role}
              </p>
            </header>
          </>
        )}

        <DirectAnswerBox
          directAnswer={page.directAnswer}
          keyMetricBadge={page.keyMetricBadge}
          dateModified={page.dateModified}
        />

        {page.comparisonTable ? <ComparisonTable table={page.comparisonTable} /> : null}

        {page.showCalculator ? <InteractiveCalculator /> : null}

        {page.sections?.map((sec) => (
          <section key={sec.heading} className="my-8 space-y-3">
            <h2 className="text-2xl font-bold text-[var(--theme-text)]">{sec.heading}</h2>
            {sec.paragraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed text-[var(--theme-muted)]">
                {p}
              </p>
            ))}
            {sec.bullets ? (
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-[var(--theme-muted)] marker:text-[var(--theme-accent)]">
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {page.howTo ? (
          <HowToSteps title={page.howTo.title} steps={page.howTo.steps} />
        ) : null}

        <FaqSection faqs={page.faqs} />

        <LeadCaptureCta />

        {relatedPages.length > 0 ? (
          <section className="my-8 border-t border-[var(--theme-border)] pt-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--theme-muted)] mb-3">
              Related Guides
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {relatedPages.map((rel) => (
                <li key={rel.slug}>
                  <Link
                    href={`/${rel.slug}/`}
                    className="block rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 text-sm font-semibold text-[var(--theme-text)] hover:border-[var(--theme-accent)] hover:bg-[var(--theme-surface-hover)] transition-colors"
                  >
                    {rel.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
    </>
  );
}
