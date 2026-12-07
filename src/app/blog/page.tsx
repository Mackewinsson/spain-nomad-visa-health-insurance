import type { Metadata } from "next";
import Link from "next/link";
import { LeadCaptureCta } from "@/components/aeo/LeadCaptureCta";
import { nicheConfig } from "@/config/niche.config";
import { nichePages } from "@/data/pages";
import { getCanonicalUrl } from "@/lib/seo";

const blogCanonical = getCanonicalUrl("blog");
const blogTitle = "Spain Digital Nomad Visa Health Insurance Blog (2026 Compliance Guides)";
const blogDescription =
  "Expert 2026 guides on Spain Digital Nomad Visa health insurance: UGE-CE rules under Ley 28/2022, why SafetyWing gets rejected, pre-existing conditions, and family pricing.";

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: {
    canonical: blogCanonical,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: nicheConfig.locale,
    url: blogCanonical,
    siteName: nicheConfig.brandName,
    title: blogTitle,
    description: blogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: blogTitle,
    description: blogDescription,
  },
};

export default function BlogIndexPage() {
  const blogPosts = nichePages.filter((page) => page.slug.startsWith("blog/"));

  return (
    <main className="w-full max-w-full min-w-0 overflow-x-clip bg-white">
      <header className="bg-slate-50 border-b border-slate-200 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs font-medium text-slate-600">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-[var(--theme-accent)] transition-colors">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-slate-400">/</span>
                <span className="text-slate-900 font-semibold">Blog</span>
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="min-w-0 max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-800 mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
                2026 DNV Compliance &amp; Pricing Briefings
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Spain Digital Nomad Visa Health Insurance Blog
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Actionable legal, underwriting, and pricing guides for remote workers applying under Ley 28/2022 at UGE-CE or Spanish consulates worldwide.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#quote"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[var(--theme-accent-hover)] transition-colors"
              >
                Get Zero-Copay Quote
              </a>
              <Link
                href="/#calculator"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
              >
                2026 Rate Calculator
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-[var(--theme-accent)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    {post.kicker ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
                        {post.kicker}
                      </span>
                    ) : null}
                    <time dateTime={post.dateModified} className="text-xs font-medium text-slate-500">
                      Updated {post.dateModified}
                    </time>
                  </div>

                  <h2 className="text-xl font-bold tracking-tight text-slate-900 leading-snug">
                    <Link
                      href={`/${post.slug}/`}
                      className="hover:text-[var(--theme-accent)] transition-colors"
                    >
                      {post.h1}
                    </Link>
                  </h2>

                  {post.keyMetricBadge ? (
                    <p className="mt-2.5 inline-block rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {post.keyMetricBadge}
                    </p>
                  ) : null}

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {post.directAnswer}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                  <Link
                    href={`/${post.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--theme-accent)] hover:text-[var(--theme-accent-hover)] transition-colors"
                  >
                    Read full guide <span aria-hidden="true">→</span>
                  </Link>
                  <a
                    href="#quote"
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-2 transition-colors"
                  >
                    Request DNV Quote
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
                Compare 5 DGSFP Insurers Instantly
              </p>
              <h2 className="mt-1 text-lg sm:text-xl font-extrabold text-slate-900">
                Need exact 2026 €/month quotes for your age &amp; family size?
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Use our interactive calculator on the homepage or request a same-day bilingual visa certificate below.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
              >
                Open Calculator &amp; Home
              </Link>
              <a
                href="#quote"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[var(--theme-accent-hover)] transition-colors"
              >
                Get DNV Quote →
              </a>
            </div>
          </div>
        </div>
      </section>

      <LeadCaptureCta />
    </main>
  );
}
