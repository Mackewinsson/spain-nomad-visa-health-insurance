export type AgeBracketId = "18-29" | "30-39" | "40-49" | "50-59" | "60-64" | "65+";

export interface AgeBracketOption {
  id: AgeBracketId;
  label: string;
  /** Child flat add-on range per month for this bracket's typical family profile */
  childMinMonthly: number;
  childMaxMonthly: number;
}

export interface HouseholdSizeOption {
  id: string;
  label: string;
  adults: number;
  children: number;
  /** Multi-member discount factor applied by Spanish insurers (e.g. 0.95 for 3+ members) */
  familyDiscount: number;
}

export interface InsurerRateBand {
  minMonthly: number;
  maxMonthly: number;
}

export interface InsurerCalculatorOption {
  id: string;
  name: string;
  planName: string;
  dgsfpCode: string;
  waitingPeriod: string;
  repatriationIncluded: boolean;
  englishSupport: string;
  notes: string;
  ratesByAge: Record<AgeBracketId, InsurerRateBand>;
}

const rawSiteUrl = process.env.SITE_URL?.trim();
const siteUrl = rawSiteUrl && rawSiteUrl.length > 0 ? rawSiteUrl : "https://spainnomadinsurance.com";

export const nicheConfig = {
  brandName: "SpainNomadInsurance",
  domain: siteUrl,
  language: "en",
  locale: "en_US",
  tagline: "No-copayment health insurance comparison & live DNV price calculator for Spain",
  description:
    "Independent comparison of DGSFP-authorized, zero-copayment health insurance plans for Spain's Digital Nomad Visa (UGE-CE & consulates) across Sanitas, Adeslas, ASISA, DKV, and Allianz.",
  author: {
    name: "SpainNomadInsurance Editorial & DGSFP Research Team",
    role: "Expat Health Compliance & Spanish Immigration Insurance Analysts",
    url: `${siteUrl.replace(/\/+$/, "")}/`,
  },
  areaServed: [
    "Madrid",
    "Barcelona",
    "Valencia",
    "Málaga",
    "Alicante",
    "Bilbao",
    "Seville",
    "Canary Islands",
  ],
  monetization: {
    mode: "affiliate" as "lead-gen" | "affiliate",
    webhookUrl: process.env.LEAD_WEBHOOK_URL?.trim() || "",
    whatsappNumber: process.env.WHATSAPP_NUMBER?.trim() || "34600000000",
    ctaTitle: "Request Your DNV-Compliant Zero-Copay Quote & Certificate",
    ctaSubtitle:
      "We connect you with licensed DGSFP brokers and official English-speaking expat desks. Same-day UGE-CE / consulate compliance certificate included.",
    ctaButtonText: "Get DNV Insurance Quotes",
  },
  calculator: {
    title: "Spain Digital Nomad Visa Health Insurance Cost Calculator (2026)",
    subtitle: "Compare DGSFP-authorized no-copay policies across 5 insurers by age & household size",
    ageBrackets: [
      { id: "18-29", label: "18–29 years", childMinMonthly: 32, childMaxMonthly: 42 },
      { id: "30-39", label: "30–39 years", childMinMonthly: 34, childMaxMonthly: 44 },
      { id: "40-49", label: "40–49 years", childMinMonthly: 36, childMaxMonthly: 48 },
      { id: "50-59", label: "50–59 years", childMinMonthly: 40, childMaxMonthly: 52 },
      { id: "60-64", label: "60–64 years", childMinMonthly: 44, childMaxMonthly: 58 },
      { id: "65+", label: "65+ years", childMinMonthly: 48, childMaxMonthly: 65 },
    ] satisfies AgeBracketOption[],
    householdSizes: [
      { id: "single", label: "1 Adult (Single applicant)", adults: 1, children: 0, familyDiscount: 1 },
      { id: "couple", label: "2 Adults (Couple)", adults: 2, children: 0, familyDiscount: 0.97 },
      { id: "single-1child", label: "1 Adult + 1 Child", adults: 1, children: 1, familyDiscount: 0.97 },
      { id: "family-1", label: "2 Adults + 1 Child", adults: 2, children: 1, familyDiscount: 0.94 },
      { id: "family-2", label: "2 Adults + 2 Children", adults: 2, children: 2, familyDiscount: 0.92 },
    ] satisfies HouseholdSizeOption[],
    insurers: [
      {
        id: "asisa",
        name: "ASISA",
        planName: "ASISA Activa Plus (Sin Copagos)",
        dgsfpCode: "C-0087",
        waitingPeriod: "Waived with prior policy / 6 mo standard",
        repatriationIncluded: true,
        englishSupport: "English helpline & digital portal",
        notes: "Lowest entry price for applicants under 45 with full zero-copayment hospital coverage.",
        ratesByAge: {
          "18-29": { minMonthly: 42, maxMonthly: 49 },
          "30-39": { minMonthly: 48, maxMonthly: 56 },
          "40-49": { minMonthly: 62, maxMonthly: 73 },
          "50-59": { minMonthly: 88, maxMonthly: 104 },
          "60-64": { minMonthly: 128, maxMonthly: 149 },
          "65+": { minMonthly: 175, maxMonthly: 208 },
        },
      },
      {
        id: "dkv",
        name: "DKV",
        planName: "DKV Integral Complet (Sin Copagos)",
        dgsfpCode: "C-0161",
        waitingPeriod: "Waived with prior cover / no waiting period on ER",
        repatriationIncluded: true,
        englishSupport: "Dedicated English expat desk & app",
        notes: "Strong UGE-CE acceptance track record, zero-copay dental included, no annual cancellation clause.",
        ratesByAge: {
          "18-29": { minMonthly: 47, maxMonthly: 55 },
          "30-39": { minMonthly: 54, maxMonthly: 63 },
          "40-49": { minMonthly: 68, maxMonthly: 79 },
          "50-59": { minMonthly: 95, maxMonthly: 112 },
          "60-64": { minMonthly: 136, maxMonthly: 159 },
          "65+": { minMonthly: 186, maxMonthly: 222 },
        },
      },
      {
        id: "adeslas",
        name: "Adeslas",
        planName: "Adeslas Plena Plus (Sin Copagos)",
        dgsfpCode: "C-0124",
        waitingPeriod: "Up to 6–8 mo (waivable with prior cover)",
        repatriationIncluded: true,
        englishSupport: "English phone support + largest clinic network",
        notes: "Spain's largest private medical network (43,000+ doctors); widely recognized at UGE-CE & consulates.",
        ratesByAge: {
          "18-29": { minMonthly: 49, maxMonthly: 58 },
          "30-39": { minMonthly: 56, maxMonthly: 66 },
          "40-49": { minMonthly: 70, maxMonthly: 83 },
          "50-59": { minMonthly: 98, maxMonthly: 117 },
          "60-64": { minMonthly: 140, maxMonthly: 166 },
          "65+": { minMonthly: 194, maxMonthly: 232 },
        },
      },
      {
        id: "sanitas",
        name: "Sanitas",
        planName: "Sanitas Más Salud (Sin Copagos)",
        dgsfpCode: "C-0320",
        waitingPeriod: "Zero waiting period option for DNV visa",
        repatriationIncluded: true,
        englishSupport: "Full English app, video consults & visa certificate",
        notes: "Owned by Bupa; issues bilingual Spanish/English DNV compliance certificates in 24 h.",
        ratesByAge: {
          "18-29": { minMonthly: 52, maxMonthly: 62 },
          "30-39": { minMonthly: 59, maxMonthly: 71 },
          "40-49": { minMonthly: 74, maxMonthly: 89 },
          "50-59": { minMonthly: 104, maxMonthly: 125 },
          "60-64": { minMonthly: 149, maxMonthly: 176 },
          "65+": { minMonthly: 205, maxMonthly: 246 },
        },
      },
      {
        id: "allianz",
        name: "Allianz",
        planName: "Allianz Salud Sin Copagos / Care Expat",
        dgsfpCode: "C-0109",
        waitingPeriod: "0 days on accidents & international options",
        repatriationIncluded: true,
        englishSupport: "24/7 multilingual expat concierge & global reimbursement",
        notes: "Ideal if you travel outside Spain >90 days/year or need international + Spanish dual coverage.",
        ratesByAge: {
          "18-29": { minMonthly: 78, maxMonthly: 96 },
          "30-39": { minMonthly: 88, maxMonthly: 112 },
          "40-49": { minMonthly: 112, maxMonthly: 139 },
          "50-59": { minMonthly: 148, maxMonthly: 186 },
          "60-64": { minMonthly: 205, maxMonthly: 256 },
          "65+": { minMonthly: 285, maxMonthly: 352 },
        },
      },
    ] satisfies InsurerCalculatorOption[],
  },
  navLinks: [
    { label: "Compare Plans", href: "/compare/best-digital-nomad-visa-health-insurance-spain/" },
    { label: "DNV Rules", href: "/requirements/no-copayment-waiting-period-dnv-spain/" },
    { label: "Prices by Age", href: "/prices/health-insurance-cost-spain-nomad-visa-by-age/" },
    { label: "Top Insurers", href: "/insurers/sanitas-vs-adeslas-vs-dkv-nomad-visa/" },
    { label: "Madrid", href: "/cities/madrid/" },
    { label: "Blog", href: "/blog/" },
  ],
};
