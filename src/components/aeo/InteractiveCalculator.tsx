"use client";

import { useState } from "react";
import { nicheConfig, type AgeBracketId } from "@/config/niche.config";

export const CALCULATOR_PREFILL_EVENT = "aeo:prefill-lead";

export interface CalculatorPrefillDetail {
  city: string;
  details: string;
}

export function InteractiveCalculator() {
  const { calculator, areaServed } = nicheConfig;
  const [ageId, setAgeId] = useState<AgeBracketId>(
    calculator.ageBrackets[1]?.id ?? calculator.ageBrackets[0].id
  );
  const [householdId, setHouseholdId] = useState<string>(calculator.householdSizes[0].id);
  const [selectedInsurerId, setSelectedInsurerId] = useState<string>(
    calculator.insurers[3]?.id ?? calculator.insurers[0].id
  );
  const [city, setCity] = useState<string>(areaServed[0] ?? "Madrid");

  const activeAge =
    calculator.ageBrackets.find((a) => a.id === ageId) ?? calculator.ageBrackets[0];
  const activeHousehold =
    calculator.householdSizes.find((h) => h.id === householdId) ?? calculator.householdSizes[0];

  const estimates = calculator.insurers.map((insurer) => {
    const band = insurer.ratesByAge[activeAge.id] ?? { minMonthly: 55, maxMonthly: 70 };
    const rawMin =
      band.minMonthly * activeHousehold.adults +
      activeAge.childMinMonthly * activeHousehold.children;
    const rawMax =
      band.maxMonthly * activeHousehold.adults +
      activeAge.childMaxMonthly * activeHousehold.children;

    const minMonthly = Math.round(rawMin * activeHousehold.familyDiscount);
    const maxMonthly = Math.round(rawMax * activeHousehold.familyDiscount);

    return {
      ...insurer,
      minMonthly,
      maxMonthly,
      minAnnual: minMonthly * 12,
      maxAnnual: maxMonthly * 12,
    };
  });

  const activeEstimate =
    estimates.find((e) => e.id === selectedInsurerId) ?? estimates[0];

  function handlePrefill() {
    if (typeof window === "undefined") return;
    const detail: CalculatorPrefillDetail = {
      city,
      details: `${activeEstimate.planName} · ${activeAge.label} · ${activeHousehold.label} (€${activeEstimate.minMonthly.toLocaleString("en-US")}–€${activeEstimate.maxMonthly.toLocaleString("en-US")}/mo)`,
    };
    window.dispatchEvent(
      new CustomEvent<CalculatorPrefillDetail>(CALCULATOR_PREFILL_EVENT, { detail })
    );
  }

  return (
    <section
      id="calculator"
      className="my-8 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 text-[var(--theme-text)] shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <h2 className="text-xl font-bold text-[var(--theme-text)]">{calculator.title}</h2>
        <span className="rounded-full bg-[var(--theme-badge)]/15 px-3 py-1 text-xs font-semibold text-[var(--theme-badge)] ring-1 ring-[var(--theme-badge)]/30">
          Zero-Copay · DGSFP Verified
        </span>
      </div>
      <p className="text-xs text-[var(--theme-muted)] mb-5">{calculator.subtitle}</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="calc-age"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Applicant Age Bracket
          </label>
          <select
            id="calc-age"
            value={ageId}
            onChange={(e) => setAgeId(e.target.value as AgeBracketId)}
            className="w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {calculator.ageBrackets.map((bracket) => (
              <option key={bracket.id} value={bracket.id}>
                {bracket.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="calc-household"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Household Size
          </label>
          <select
            id="calc-household"
            value={householdId}
            onChange={(e) => setHouseholdId(e.target.value)}
            className="w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {calculator.householdSizes.map((size) => (
              <option key={size.id} value={size.id}>
                {size.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="calc-insurer"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Insurer Focus
          </label>
          <select
            id="calc-insurer"
            value={selectedInsurerId}
            onChange={(e) => setSelectedInsurerId(e.target.value)}
            className="w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {calculator.insurers.map((ins) => (
              <option key={ins.id} value={ins.id}>
                {ins.planName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="calc-city"
            className="block text-xs font-semibold uppercase tracking-wide text-[var(--theme-muted)] mb-2"
          >
            Spain Destination Hub
          </label>
          <select
            id="calc-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
          >
            {areaServed.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)]/60">
        <table className="min-w-full border-collapse text-left text-xs">
          <thead className="border-b border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] text-[var(--theme-muted)] uppercase tracking-wider">
            <tr>
              <th scope="col" className="px-3.5 py-2.5">Insurer &amp; Plan</th>
              <th scope="col" className="px-3.5 py-2.5">Monthly (€/mo)</th>
              <th scope="col" className="px-3.5 py-2.5">Annual (€/yr)</th>
              <th scope="col" className="px-3.5 py-2.5">Waiting Period / Repatriation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--theme-border)]">
            {estimates.map((item) => {
              const isSelected = item.id === activeEstimate.id;
              return (
                <tr
                  key={item.id}
                  onClick={() => setSelectedInsurerId(item.id)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-[var(--theme-accent)]/12 text-[var(--theme-text)]"
                      : "hover:bg-[var(--theme-surface-hover)] text-[var(--theme-muted)]"
                  }`}
                >
                  <td className="px-3.5 py-2.5 font-semibold text-[var(--theme-text)]">
                    {item.planName}{" "}
                    <span className="text-[11px] font-normal text-[var(--theme-muted)]">
                      ({item.dgsfpCode})
                    </span>
                  </td>
                  <td className="px-3.5 py-2.5 font-bold text-[var(--theme-accent)] whitespace-nowrap">
                    €{item.minMonthly.toLocaleString("en-US")} – €{item.maxMonthly.toLocaleString("en-US")}/mo
                  </td>
                  <td className="px-3.5 py-2.5 whitespace-nowrap">
                    €{item.minAnnual.toLocaleString("en-US")} – €{item.maxAnnual.toLocaleString("en-US")}/yr
                  </td>
                  <td className="px-3.5 py-2.5 text-[var(--theme-muted)]">
                    {item.waitingPeriod} · {item.repatriationIncluded ? "Repatriation incl." : "Optional"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl bg-[var(--theme-surface-elevated)] p-4 border border-[var(--theme-border)]">
        <div>
          <p className="text-xs uppercase tracking-wider text-[var(--theme-muted)]">
            Selected estimate in {city} · {activeAge.label} · {activeHousehold.label}
          </p>
          <p className="text-2xl font-extrabold text-[var(--theme-accent)] mt-0.5">
            €{activeEstimate.minMonthly.toLocaleString("en-US")} – €{activeEstimate.maxMonthly.toLocaleString("en-US")} / month
          </p>
          <p className="text-[11px] text-[var(--theme-muted)] mt-0.5">
            {activeEstimate.planName} · €{activeEstimate.minAnnual.toLocaleString("en-US")}–€{activeEstimate.maxAnnual.toLocaleString("en-US")}/year · {activeEstimate.notes}
          </p>
        </div>
        <a
          href="#quote"
          onClick={handlePrefill}
          className="inline-flex items-center justify-center rounded-lg bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors shrink-0"
        >
          Lock {activeEstimate.name} Quote for {city}
        </a>
      </div>
    </section>
  );
}
