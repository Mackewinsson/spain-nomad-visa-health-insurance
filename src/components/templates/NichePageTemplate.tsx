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
    { label: "Visa Acceptance", value: "100% UGE-CE & Consulate Compliant" },
    { label: "Policy Structure", value: "Zero Co-pays · Sin Copagos" },
    { label: "Turnaround", value: "Same-Day Official Certificate" },
    { label: "DGSFP Carriers", value: "Sanitas · Adeslas · DKV · ASISA" },
  ];

  const heroGuarantees = [
    "Zero Co-pays (Sin Copagos)",
    "No Waiting Periods (Sin Carencias)",
    "100% Visa Rejection Refund Option",
  ];

  return (
    <>
      <JsonLd page={page} />
      <main className="w-full max-w-full min-w-0 overflow-x-clip">
        {isHome ? (
          <>
            <section className="bg-gradient-to-b from-teal-50/50 via-white to-white border-b border-slate-200">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10 lg:py-16">
                <div className="lg:col-span-7 min-w-0">
                  {page.kicker ? (
                    <p className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
                      {page.kicker}
                    </p>
                  ) : null}

                  <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                    {page.h1}
                  </h1>

                  <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                    {nicheConfig.tagline}. Compare official DGSFP-registered policies across Sanitas, Adeslas, ASISA, DKV, and Allianz.
                  </p>

                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600">
                    Reviewed by{" "}
                    <span className="font-semibold text-slate-900">{nicheConfig.author.name}</span>{" "}
                    · {nicheConfig.author.role}
                  </p>

                  <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href="#quote"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[var(--theme-accent-hover)] transition-colors"
                    >
                      Get a Zero-Copay Quote
                    </a>
                    <a
                      href="#calculator"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-2xs hover:bg-slate-50 transition-colors"
                    >
                      2026 Price Calculator
                    </a>
                  </div>

                  <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                    {heroGuarantees.map((item) => (
                      <li key={item} className="inline-flex items-center gap-1.5">
                        <svg
                          className="h-4 w-4 shrink-0 text-[var(--theme-accent)]"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 min-w-0">
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
                    <img
                      src="/images/hero.jpg"
                      alt="Remote professional in Spain protected by zero-copay Digital Nomad Visa health insurance"
                      width={1344}
                      height={768}
                      fetchPriority="high"
                      className="block w-full aspect-[4/3] lg:aspect-[16/11] object-cover object-center"
                    />
                    <div className="m-3 sm:absolute sm:inset-x-3.5 sm:bottom-3.5 sm:m-0 rounded-xl border border-slate-200 bg-white/95 p-3.5 shadow-lg backdrop-blur">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--theme-accent)]">
                          DGSFP Verified Matrix
                        </span>
                        <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800 border border-teal-200">
                          Ley 28/2022
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-extrabold text-slate-900">
                        {page.keyMetricBadge ?? "€42 – €139/mo (under 50) · €0 Copay"}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-slate-600">
                        Sanitas · Adeslas · ASISA · DKV · Allianz
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section aria-label="Key compliance metrics" className="bg-white border-b border-slate-200 py-6">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {trustKpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3"
                    >
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {kpi.label}
                      </dt>
                      <dd className="mt-1 text-sm font-bold text-slate-900 leading-snug">
                        {kpi.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          </>
        ) : (
          <header className="bg-slate-50 border-b border-slate-200 py-8 sm:py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <nav aria-label="Breadcrumb" className="mb-4 text-xs font-medium text-slate-600">
                <ol className="flex flex-wrap items-center gap-1.5">
                  {page.breadcrumbs.map((crumb, index) => (
                    <li key={crumb.href} className="flex items-center gap-1.5">
                      {index > 0 ? <span className="text-slate-400">/</span> : null}
                      <Link href={crumb.href} className="hover:text-[var(--theme-accent)] transition-colors">
                        {crumb.label}
                      </Link>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <div className="min-w-0 max-w-4xl">
                  {page.kicker ? (
                    <p className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-800 mb-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
                      {page.kicker}
                    </p>
                  ) : null}
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                    {page.h1}
                  </h1>
                  <p className="mt-3 text-xs sm:text-sm text-slate-600">
                    By <span className="font-semibold text-slate-900">{nicheConfig.author.name}</span> ·{" "}
                    {nicheConfig.author.role}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href="#quote"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[var(--theme-accent-hover)] transition-colors"
                  >
                    Get Zero-Copay Quote
                  </a>
                  {page.showCalculator ? (
                    <a
                      href="#calculator"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
                    >
                      Price Calculator
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </header>
        )}

        <section className="bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
            <DirectAnswerBox
              directAnswer={page.directAnswer}
              keyMetricBadge={page.keyMetricBadge}
              dateModified={page.dateModified}
            />

            {page.sections && page.sections.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {page.sections.map((sec, idx) => (
                  <article
                    key={sec.heading}
                    className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 border border-teal-200 text-[var(--theme-accent)]">
                        {idx % 2 === 0 ? (
                          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        ) : (
                          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        )}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Compliance Brief 0{idx + 1}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-slate-900 leading-snug">
                      {sec.heading}
                    </h2>

                    <div className="mt-3 space-y-3">
                      {sec.paragraphs.map((p) => (
                        <p key={p} className="text-sm sm:text-base leading-relaxed text-slate-600">
                          {p}
                        </p>
                      ))}
                    </div>

                    {sec.bullets ? (
                      <ul className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                            <svg
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--theme-accent)]"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {page.showCalculator || page.comparisonTable ? (
          <section className="bg-slate-50 border-y border-slate-200 py-12">
            <div className="mx-auto max-w-6xl min-w-0 px-4 sm:px-6 space-y-10">
              {page.showCalculator ? <InteractiveCalculator /> : null}
              {page.comparisonTable ? <ComparisonTable table={page.comparisonTable} /> : null}
            </div>
          </section>
        ) : null}

        {page.howTo || page.faqs.length > 0 ? (
          <section className="bg-white py-12">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14">
              {page.howTo ? (
                <HowToSteps title={page.howTo.title} steps={page.howTo.steps} />
              ) : null}
              <FaqSection faqs={page.faqs} />
            </div>
          </section>
        ) : null}

        <LeadCaptureCta />

        {relatedPages.length > 0 ? (
          <section className="bg-white border-t border-slate-200 py-10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                Related DNV Insurance Guides &amp; City Comparisons
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {relatedPages.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/${rel.slug}/`}
                      className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm font-bold text-slate-900 hover:border-[var(--theme-accent)] hover:bg-teal-50/40 transition-colors"
                    >
                      <span>{rel.h1}</span>
                      <span className="mt-3 text-xs font-semibold text-[var(--theme-accent)]">
                        Read guide →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}
