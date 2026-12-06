"use client";

import { useState } from "react";
import { nicheConfig, type AgeBracketId } from "@/config/niche.config";

export function InteractiveCalculator() {
  const { calculator, areaServed } = nicheConfig;
  const [ageId, setAgeId] = useState<AgeBracketId>(calculator.ageBrackets[1]?.id ?? calculator.ageBrackets[0].id);
  const [householdId, setHouseholdId] = useState<string>(calculator.householdSizes[0].id);
  const [selectedInsurerId, setSelectedInsurerId] = useState<string>(calculator.insurers[3]?.id ?? calculator.insurers[0].id);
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

  return (
    <section
      id="calculator"
      className="my-8 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
        <h2 className="text-xl font-bold text-white">{calculator.title}</h2>
        <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
          Zero-Copay · DGSFP Verified
        </span>
      </div>
      <p className="text-xs text-slate-300 mb-5">{calculator.subtitle}</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="calc-age"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2"
          >
            Applicant Age Bracket
          </label>
          <select
            id="calc-age"
            value={ageId}
            onChange={(e) => setAgeId(e.target.value as AgeBracketId)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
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
            className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2"
          >
            Household Size
          </label>
          <select
            id="calc-household"
            value={householdId}
            onChange={(e) => setHouseholdId(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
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
            className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2"
          >
            Insurer Focus
          </label>
          <select
            id="calc-insurer"
            value={selectedInsurerId}
            onChange={(e) => setSelectedInsurerId(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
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
            className="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2"
          >
            Spain Destination Hub
          </label>
          <select
            id="calc-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
          >
            {areaServed.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-slate-700 bg-slate-800/70">
        <table className="min-w-full border-collapse text-left text-xs">
          <thead className="border-b border-slate-700 bg-slate-800 text-slate-300 uppercase tracking-wider">
            <tr>
              <th scope="col" className="px-3.5 py-2.5">Insurer &amp; Plan</th>
              <th scope="col" className="px-3.5 py-2.5">Monthly (€/mo)</th>
              <th scope="col" className="px-3.5 py-2.5">Annual (€/yr)</th>
              <th scope="col" className="px-3.5 py-2.5">Waiting Period / Repatriation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/80">
            {estimates.map((item) => {
              const isSelected = item.id === activeEstimate.id;
              return (
                <tr
                  key={item.id}
                  onClick={() => setSelectedInsurerId(item.id)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-emerald-500/15 text-white"
                      : "hover:bg-slate-700/40 text-slate-200"
                  }`}
                >
                  <td className="px-3.5 py-2.5 font-semibold">
                    {item.planName}{" "}
                    <span className="text-[11px] font-normal text-slate-400">({item.dgsfpCode})</span>
                  </td>
                  <td className="px-3.5 py-2.5 font-bold text-emerald-400 whitespace-nowrap">
                    €{item.minMonthly.toLocaleString("en-US")} – €{item.maxMonthly.toLocaleString("en-US")}/mo
                  </td>
                  <td className="px-3.5 py-2.5 whitespace-nowrap">
                    €{item.minAnnual.toLocaleString("en-US")} – €{item.maxAnnual.toLocaleString("en-US")}/yr
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-300">
                    {item.waitingPeriod} · {item.repatriationIncluded ? "Repatriation incl." : "Optional"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl bg-slate-800/90 p-4 border border-slate-700">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-400">
            Selected estimate in {city} · {activeAge.label} · {activeHousehold.label}
          </p>
          <p className="text-2xl font-extrabold text-emerald-400 mt-0.5">
            €{activeEstimate.minMonthly.toLocaleString("en-US")} – €{activeEstimate.maxMonthly.toLocaleString("en-US")} / month
          </p>
          <p className="text-[11px] text-slate-300 mt-0.5">
            {activeEstimate.planName} · €{activeEstimate.minAnnual.toLocaleString("en-US")}–€{activeEstimate.maxAnnual.toLocaleString("en-US")}/year · {activeEstimate.notes}
          </p>
        </div>
        <a
          href="#quote"
          className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors shrink-0"
        >
          Lock {activeEstimate.name} Quote for {city}
        </a>
      </div>
    </section>
  );
}
