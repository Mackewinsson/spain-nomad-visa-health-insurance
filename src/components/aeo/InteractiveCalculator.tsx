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
      className="min-w-0 max-w-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-slate-900 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-1.5">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
          {calculator.title}
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
          Zero-Copay · DGSFP Verified
        </span>
      </div>
      <p className="text-sm text-slate-600 mb-6">{calculator.subtitle}</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="min-w-0">
          <label
            htmlFor="calc-age"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Applicant Age Bracket
          </label>
          <select
            id="calc-age"
            value={ageId}
            onChange={(e) => setAgeId(e.target.value as AgeBracketId)}
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
          >
            {calculator.ageBrackets.map((bracket) => (
              <option key={bracket.id} value={bracket.id}>
                {bracket.label}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-household"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Household Size
          </label>
          <select
            id="calc-household"
            value={householdId}
            onChange={(e) => setHouseholdId(e.target.value)}
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
          >
            {calculator.householdSizes.map((size) => (
              <option key={size.id} value={size.id}>
                {size.label}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-insurer"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Insurer Focus
          </label>
          <select
            id="calc-insurer"
            value={selectedInsurerId}
            onChange={(e) => setSelectedInsurerId(e.target.value)}
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
          >
            {calculator.insurers.map((ins) => (
              <option key={ins.id} value={ins.id}>
                {ins.planName}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="calc-city"
            className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-2"
          >
            Spain Destination Hub
          </label>
          <select
            id="calc-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
          >
            {areaServed.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto overscroll-x-contain rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full border-collapse text-left text-xs sm:text-sm">
          <thead className="border-b border-slate-200 bg-slate-100 text-xs text-slate-700 uppercase tracking-wider">
            <tr>
              <th scope="col" className="px-4 py-3 font-bold">Insurer &amp; Plan</th>
              <th scope="col" className="px-4 py-3 font-bold">Monthly (€/mo)</th>
              <th scope="col" className="px-4 py-3 font-bold">Annual (€/yr)</th>
              <th scope="col" className="px-4 py-3 font-bold">Waiting Period / Repatriation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {estimates.map((item) => {
              const isSelected = item.id === activeEstimate.id;
              return (
                <tr
                  key={item.id}
                  onClick={() => setSelectedInsurerId(item.id)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-teal-50/70 text-slate-900"
                      : "hover:bg-slate-50 text-slate-600"
                  }`}
                >
                  <td className="px-4 py-3 font-bold text-slate-900">
                    {item.planName}{" "}
                    <span className="text-xs font-normal text-slate-600">
                      ({item.dgsfpCode})
                    </span>
                  </td>
                  <td className="px-4 py-3 font-bold text-[var(--theme-accent)] whitespace-nowrap">
                    €{item.minMonthly.toLocaleString("en-US")} – €{item.maxMonthly.toLocaleString("en-US")}/mo
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-slate-700 font-medium">
                    €{item.minAnnual.toLocaleString("en-US")} – €{item.maxAnnual.toLocaleString("en-US")}/yr
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {item.waitingPeriod} · {item.repatriationIncluded ? "Repatriation incl." : "Optional"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl border border-teal-200 bg-teal-50/70 p-5">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
            Selected estimate in {city} · {activeAge.label} · {activeHousehold.label}
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-[var(--theme-accent)] mt-1">
            €{activeEstimate.minMonthly.toLocaleString("en-US")} – €{activeEstimate.maxMonthly.toLocaleString("en-US")} / month
          </p>
          <p className="text-xs text-slate-700 mt-1 leading-relaxed">
            {activeEstimate.planName} · €{activeEstimate.minAnnual.toLocaleString("en-US")}–€{activeEstimate.maxAnnual.toLocaleString("en-US")}/year · {activeEstimate.notes}
          </p>
        </div>
        <a
          href="#quote"
          onClick={handlePrefill}
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--theme-accent)] px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-[var(--theme-accent-hover)] transition-colors shrink-0"
        >
          Lock {activeEstimate.name} Quote for {city}
        </a>
      </div>
    </section>
  );
}
