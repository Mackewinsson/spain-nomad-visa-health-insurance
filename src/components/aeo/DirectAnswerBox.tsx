interface DirectAnswerBoxProps {
  directAnswer: string;
  keyMetricBadge?: string;
  dateModified: string;
}

export function DirectAnswerBox({
  directAnswer,
  keyMetricBadge,
  dateModified,
}: DirectAnswerBoxProps) {
  return (
    <aside
      aria-label="Quick answer"
      data-aeo="direct-answer"
      className="rounded-r-2xl border border-slate-200 border-l-4 border-l-[var(--theme-accent)] bg-slate-50 p-6 shadow-2xs"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--theme-accent)]">
          <span className="h-2 w-2 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
          Executive Summary · Verified DNV Compliance Data
        </span>
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600">
          {keyMetricBadge ? (
            <span className="rounded-md border border-teal-200 bg-teal-50 px-2.5 py-0.5 font-semibold text-teal-800">
              {keyMetricBadge}
            </span>
          ) : null}
          <time dateTime={dateModified} className="font-medium text-slate-600">
            Updated {dateModified}
          </time>
        </div>
      </div>
      <p className="text-base leading-relaxed text-slate-900 font-medium">
        {directAnswer}
      </p>
    </aside>
  );
}
