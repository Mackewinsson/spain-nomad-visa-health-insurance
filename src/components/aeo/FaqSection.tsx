import type { FaqItem } from "@/types/seo";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className="grid lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
          Compliance FAQ
        </p>
        <h2
          id="faq-heading"
          className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
        >
          Frequently Asked Questions
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Direct answers verified against Spanish Ley 28/2022, UGE-CE filing standards, and consulate documentary checklists.
        </p>
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-bold text-slate-900">
            Need a policy wording check?
          </p>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">
            Request your personalized comparison and bilingual compliance certificate from a licensed DGSFP advisor.
          </p>
          <a
            href="#quote"
            className="mt-3 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-xs font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors"
          >
            Ask an Expat Insurance Desk →
          </a>
        </div>
      </div>

      <div className="lg:col-span-8 min-w-0 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs">
        {faqs.map((faq) => (
          <article key={faq.question} className="p-5 sm:p-6">
            <h3 className="text-base font-bold text-slate-900 leading-snug">
              {faq.question}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {faq.answer}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
