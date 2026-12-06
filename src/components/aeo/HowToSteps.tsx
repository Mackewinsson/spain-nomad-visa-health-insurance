import type { HowToStep } from "@/types/seo";

interface HowToStepsProps {
  title: string;
  steps: HowToStep[];
}

export function HowToSteps({ title, steps }: HowToStepsProps) {
  return (
    <section aria-labelledby="howto-heading">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
            Step-by-Step Compliance Process
          </p>
          <h2 id="howto-heading" className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
            {title}
          </h2>
        </div>
      </div>

      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={step.name}
            className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-5 shadow-2xs"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--theme-accent)] text-xs font-extrabold text-white shadow-2xs">
                0{index + 1}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Step {index + 1}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-snug">
              {step.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
