"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CALCULATOR_PREFILL_EVENT,
  type CalculatorPrefillDetail,
} from "@/components/aeo/InteractiveCalculator";
import { nicheConfig } from "@/config/niche.config";

export function LeadCaptureCta() {
  const { monetization, areaServed } = nicheConfig;
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [city, setCity] = useState(areaServed[0] ?? "Madrid");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    function onPrefill(event: Event) {
      const customEvent = event as CustomEvent<CalculatorPrefillDetail>;
      if (!customEvent.detail) return;
      if (customEvent.detail.city) setCity(customEvent.detail.city);
      if (customEvent.detail.details) setDetails(customEvent.detail.details);
    }

    window.addEventListener(CALCULATOR_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(CALCULATOR_PREFILL_EVENT, onPrefill);
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");

    if (monetization.webhookUrl) {
      try {
        const res = await fetch(monetization.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            contact,
            city,
            details,
            sourceUrl: typeof window !== "undefined" ? window.location.href : "",
            timestamp: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error("Webhook error");
        setStatus("sent");
        return;
      } catch {
        setStatus("error");
        return;
      }
    }

    const text = encodeURIComponent(
      `Hi, I'd like a Spain Digital Nomad Visa zero-copay health insurance quote in ${city}.\nName: ${name}\nEmail/WhatsApp: ${contact}\nApplicant profile: ${details}`
    );
    window.open(`https://wa.me/${monetization.whatsappNumber}?text=${text}`, "_blank", "noopener");
    setStatus("sent");
  }

  const guarantees = [
    "100% UGE-CE & Spanish Consulate compliant wording",
    "€0 co-payments (Sin Copagos) & €0 annual deductible",
    "Same-day bilingual PDF visa compliance certificate",
    "DGSFP-licensed insurers: Sanitas, Adeslas, ASISA, DKV & Allianz",
  ];

  return (
    <section
      id="quote"
      className="border-t border-slate-200 bg-slate-50 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-accent)]" aria-hidden="true" />
            Official Visa Quote Desk
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {monetization.ctaTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
            {monetization.ctaSubtitle}
          </p>

          <ul className="mt-6 space-y-2.5">
            {guarantees.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                <svg
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--theme-accent)]"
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

          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Spain City &amp; Province Coverage
            </p>
            <div className="flex flex-wrap gap-2">
              {areaServed.map((hub) => (
                <span
                  key={hub}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  {hub}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-lg">
          {status === "sent" ? (
            <div className="rounded-xl border border-teal-200 bg-teal-50 p-5 text-sm text-teal-900 font-medium">
              <p className="font-bold text-base text-teal-950">Quote request received</p>
              <p className="mt-1.5 leading-relaxed">
                A licensed DGSFP advisor covering {city} will send your compliant quotes and certificate timeline shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="lead-name"
                  className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="lead-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="lead-contact"
                  className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5"
                >
                  Email or WhatsApp Number
                </label>
                <input
                  id="lead-contact"
                  type="text"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="alex@domain.com or +1 555 234 5678"
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="lead-city"
                  className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5"
                >
                  Destination City in Spain
                </label>
                <select
                  id="lead-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                >
                  {areaServed.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="lead-details"
                  className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5"
                >
                  Age(s), Household &amp; Target Start Date
                </label>
                <input
                  id="lead-details"
                  type="text"
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="e.g. Age 34 + spouse 32, UGE-CE filing next month"
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--theme-accent)] focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <p className="text-xs text-slate-600">
                  No spam · Official DGSFP-registered insurers only · Free DNV certificate check
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="min-h-[44px] w-full sm:w-auto shrink-0 rounded-xl bg-[var(--theme-accent)] px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-[var(--theme-accent-hover)] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {status === "sending" ? "Sending..." : monetization.ctaButtonText}
                </button>
              </div>

              {status === "error" ? (
                <p className="sm:col-span-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  Submission failed. Please try again or reach us directly on WhatsApp.
                </p>
              ) : null}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
