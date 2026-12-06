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

  return (
    <section
      id="quote"
      className="my-12 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold text-[var(--theme-text)]">{monetization.ctaTitle}</h2>
      <p className="mt-1 text-sm text-[var(--theme-muted)]">{monetization.ctaSubtitle}</p>

      {status === "sent" ? (
        <div className="mt-4 rounded-lg bg-[var(--theme-badge)]/15 border border-[var(--theme-badge)]/30 p-4 text-sm text-[var(--theme-badge)] font-medium">
          Request received. A licensed DGSFP advisor covering {city} will send your compliant quotes and certificate timeline shortly.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-name"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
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
              className="min-h-[44px] w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-muted)]/60 focus:border-[var(--theme-accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="lead-contact"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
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
              className="min-h-[44px] w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-muted)]/60 focus:border-[var(--theme-accent)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="lead-city"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
            >
              Destination City in Spain
            </label>
            <select
              id="lead-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] focus:border-[var(--theme-accent)] focus:outline-none"
            >
              {areaServed.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="lead-details"
              className="block text-xs font-semibold text-[var(--theme-muted)] mb-1"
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
              className="min-h-[44px] w-full rounded-lg border border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-2 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-muted)]/60 focus:border-[var(--theme-accent)] focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-[var(--theme-muted)]">
              No spam · Official DGSFP-registered insurers only · Free DNV certificate check
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="min-h-[44px] w-full sm:w-auto rounded-lg bg-[var(--theme-accent)] px-5 py-2.5 text-sm font-bold text-[var(--theme-accent-text)] hover:bg-[var(--theme-accent-hover)] transition-colors cursor-pointer disabled:opacity-50"
            >
              {status === "sending" ? "Sending..." : monetization.ctaButtonText}
            </button>
          </div>

          {status === "error" ? (
            <p className="sm:col-span-2 text-xs text-red-400">
              Submission failed. Please try again or reach us directly on WhatsApp.
            </p>
          ) : null}
        </form>
      )}
    </section>
  );
}
