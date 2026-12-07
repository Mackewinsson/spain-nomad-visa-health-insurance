import type { NichePageData } from "@/types/seo";

const allHubs = [
  "Madrid",
  "Barcelona",
  "Valencia",
  "Málaga",
  "Alicante",
  "Bilbao",
  "Seville",
  "Canary Islands",
];

const masterComparisonTable = {
  caption: "2026 Comparison of Zero-Copayment Spain Digital Nomad Visa Health Insurance Plans",
  headers: [
    "Insurer & Plan",
    "Age 18–39 (€/mo)",
    "Age 40–49 (€/mo)",
    "Age 50–59 (€/mo)",
    "Copay & Deductible",
    "DGSFP & Waiting Period",
  ],
  rows: [
    {
      cells: [
        "ASISA Activa Plus",
        "€42 – €56/mo",
        "€62 – €73/mo",
        "€88 – €104/mo",
        "€0 copay · €0 deductible",
        "DGSFP C-0087 · Waivable w/ prior cover",
      ],
    },
    {
      cells: [
        "DKV Integral Complet",
        "€47 – €63/mo",
        "€68 – €79/mo",
        "€95 – €112/mo",
        "€0 copay · €0 deductible",
        "DGSFP C-0161 · Waivable + ER day 1",
      ],
      highlighted: true,
    },
    {
      cells: [
        "Adeslas Plena Plus",
        "€49 – €66/mo",
        "€70 – €83/mo",
        "€98 – €117/mo",
        "€0 copay · €0 deductible",
        "DGSFP C-0124 · 6–8 mo (waivable)",
    ],
    },
    {
      cells: [
        "Sanitas Más Salud",
        "€52 – €71/mo",
        "€74 – €89/mo",
        "€104 – €125/mo",
        "€0 copay · €0 deductible",
        "DGSFP C-0320 · 0-day visa option",
      ],
      highlighted: true,
    },
    {
      cells: [
        "Allianz Salud / Care",
        "€78 – €112/mo",
        "€112 – €139/mo",
        "€148 – €186/mo",
        "€0 copay · €0 deductible",
        "DGSFP C-0109 · Global + Spain cover",
      ],
    },
  ],
  footnote:
    "Indicative 2026 premiums in EUR/month for DNV-compliant policies with zero copayments, unlimited hospitalization, and medical repatriation included. Final rates vary by province and medical underwriting.",
};

const commonFaqs = [
  {
    question: "Can I use SafetyWing, Genki, or travel insurance for Spain's Digital Nomad Visa?",
    answer:
      "No. UGE-CE and Spanish consulates routinely reject travel medical policies like SafetyWing or World Nomads because they lack Spanish DGSFP registration, include deductibles or coverage caps, and do not mirror Spain's public SNS portfolio.",
  },
  {
    question: "Do all Digital Nomad Visa policies need to be paid annually upfront?",
    answer:
      "Spanish consulates abroad almost always require proof of 12 months paid upfront or a formal annual policy certificate. When applying inside Spain via UGE-CE, monthly direct-debit policies from Sanitas, DKV, or Adeslas are frequently accepted if the contract specifies an annual term and zero copayments.",
  },
  {
    question: "What does 'sin copagos' mean and why does UGE-CE require it?",
    answer:
      "'Sin copagos' means €0 out-of-pocket fees per GP visit, specialist appointment, diagnostic test, or hospital stay. Spanish immigration rules mandate full coverage equivalent to the public Sistema Nacional de Salud without cost-sharing barriers.",
  },
  {
    question: "When is private health insurance NOT mandatory for a Spain Digital Nomad Visa?",
    answer:
      "If you apply as an autonomo (self-employed contractor) registering in Spain's RETA Social Security system, or as an employee whose home-country employer holds an active bilateral Social Security Certificate of Coverage (e.g., UK, US, or EU A1), public healthcare replaces private insurance after approval—though many applicants still keep a €42–€65/month private plan for fast English-speaking care.",
  },
];

const standardHowTo = {
  title: "How to Get DNV-Compliant Zero-Copay Health Insurance in Spain (4 Steps)",
  totalTimeIso: "P2D",
  steps: [
    {
      name: "Verify whether you need private insurance or Social Security",
      text: "Employees on a bilateral Certificate of Coverage or freelancers enrolling in RETA may qualify via Social Security; all other W-2/1099 remote workers without an A1/SSA-Spain certificate must buy a DGSFP-licensed zero-copay policy.",
      duration: "PT15M",
    },
    {
      name: "Compare 5 DGSFP insurers by your exact age bracket and province",
      text: "Check monthly premiums across ASISA, DKV, Adeslas, Sanitas, and Allianz. Confirm the plan is explicitly the 'Sin Copagos' tier (never basic copay tiers like Sanitas Básico or Adeslas Plena).",
      duration: "PT30M",
    },
    {
      name: "Complete the health questionnaire and request a waiting-period waiver",
      text: "Submit your passport/NIE and medical history. If you held prior continuous health insurance, attach your certificate of prior coverage to waive standard 6–8 month carencias.",
      duration: "PT2H",
    },
    {
      name: "Download the bilingual UGE-CE / consulate compliance certificate",
      text: "Ensure the PDF certificate explicitly states: €0 copayment, €0 deductible, unlimited hospitalization, full repatriation to your home country, and the insurer's DGSFP registration code.",
      duration: "PT24H",
    },
  ],
};

export const homePageData: NichePageData = {
  slug: "",
  title: "Spain Digital Nomad Visa Health Insurance Without Copayments (2026 Prices)",
  metaDescription:
    "Compare DGSFP-licensed, zero-copayment health insurance for Spain's Digital Nomad Visa. Exact 2026 €/month prices by age across Sanitas, Adeslas, ASISA, DKV & Allianz + calculator.",
  kicker: "2026 Independent Buyer's Guide · DGSFP-Authorized DNV Policies",
  h1: "Spain Digital Nomad Visa Health Insurance Without Copayments: 2026 Prices & Comparison",
  keyMetricBadge: "€42 – €139/mo (under 50) · €0 Copay",
  directAnswer:
    "A Spain Digital Nomad Visa health insurance policy without copayments costs €42 to €112/month for a single applicant aged 18–39, €62 to €139/month for ages 40–49, and €136 to €256/month for ages 60–64 across DGSFP-registered insurers. ASISA, DKV, Adeslas, Sanitas, and Allianz issue zero-copay, full-repatriation certificates accepted by UGE-CE and Spanish consulates worldwide.",
  datePublished: "2026-12-01",
  dateModified: "2026-12-06",
  breadcrumbs: [{ label: "Home", href: "/" }],
  showCalculator: true,
  serviceOffer: {
    name: "Spain Digital Nomad Visa No-Copayment Health Insurance Brokerage",
    description:
      "Multi-insurer comparison and DGSFP-verified zero-copay health insurance quotes for Spain Digital Nomad Visa applicants across Madrid, Barcelona, Valencia, Málaga, Alicante, and all Spain.",
    lowPrice: 42,
    highPrice: 352,
    priceCurrency: "EUR",
    unitText: "month",
    areaServed: allHubs,
  },
  comparisonTable: masterComparisonTable,
  howTo: standardHowTo,
  faqs: commonFaqs,
  sections: [
    {
      heading: "Why Generic Expat Blogs Fail on Spain DNV Insurance Comparisons",
      paragraphs: [
        "Most search results for Spain Digital Nomad Visa health insurance publish generic commentary without a single pricing table, omit DGSFP license codes, or compare only two plans from one insurer. Applicants end up overpaying €30–€60/month or getting an 'requerimiento' (official cure notice) from UGE-CE because of hidden copayments or missing repatriation clauses.",
        "Every plan in our matrix is registered with Spain's Directorate General of Insurance and Pension Funds (DGSFP), carries €0 copayments, €0 deductibles, and covers inpatient hospitalization, outpatient specialists, diagnostics, and medical repatriation.",
      ],
      bullets: [
        "UGE-CE (inside Spain) & Consulate-ready PDF certificates issued in 24–48 hours.",
        "Covers remote workers, trailing spouses, and dependent children under one family policy.",
        "Direct cashless access across Madrid, Barcelona, Valencia, Málaga, Alicante, Bilbao, Seville, and the Canary Islands.",
      ],
    },
    {
      heading: "What Your Policy Certificate Must State to Avoid UGE-CE Rejections",
      paragraphs: [
        "Spanish immigration caseworkers check four exact clauses before approving a private health policy under Ley 28/2022. Missing even one triggers a 10-business-day correction request.",
      ],
      bullets: [
        "Zero copayments ('sin copagos') and zero deductibles ('sin franquicia').",
        "Coverage scope equivalent to Spain's Sistema Nacional de Salud (primary care, specialists, ER, surgery, hospitalization).",
        "Repatriation of remains ('repatriación funeraria' / medical repatriation) explicitly listed in the summary schedule.",
        "Insurer authorized in Spain (DGSFP C-code printed on the policy header) and valid for at least 12 months.",
      ],
    },
  ],
  relatedSlugs: [
    "compare/best-digital-nomad-visa-health-insurance-spain",
    "requirements/no-copayment-waiting-period-dnv-spain",
    "prices/health-insurance-cost-spain-nomad-visa-by-age",
    "insurers/sanitas-vs-adeslas-vs-dkv-nomad-visa",
  ],
};

function buildCityPage(params: {
  slug: string;
  city: string;
  regionLabel: string;
  keyBadge: string;
  directAnswer: string;
  lowPrice: number;
  highPrice: number;
  hospitals: string[];
  localNotes: string;
  relatedSlugs: string[];
}): NichePageData {
  return {
    slug: `cities/${params.slug}`,
    title: `Digital Nomad Visa Health Insurance in ${params.city} (No Copay 2026)`,
    metaDescription: `Compare zero-copayment Spain Digital Nomad Visa health insurance in ${params.city}. 2026 €/month rates across ASISA, DKV, Adeslas, Sanitas & Allianz + local hospitals.`,
    kicker: `Local Expats & Remote Workers · ${params.regionLabel}`,
    h1: `Digital Nomad Visa Health Insurance Without Copayments in ${params.city} (2026)`,
    keyMetricBadge: params.keyBadge,
    directAnswer: params.directAnswer,
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: params.city, href: `/cities/${params.slug}/` },
    ],
    showCalculator: true,
    serviceOffer: {
      name: `DNV No-Copay Health Insurance in ${params.city}`,
      description: `DGSFP-licensed zero-copayment private medical insurance quotes for Digital Nomad Visa applicants relocating to ${params.city}.`,
      lowPrice: params.lowPrice,
      highPrice: params.highPrice,
      priceCurrency: "EUR",
      unitText: "month",
      areaServed: [params.city, ...allHubs.filter((h) => h !== params.city)],
    },
    comparisonTable: masterComparisonTable,
    howTo: standardHowTo,
    faqs: [
      {
        question: `Which insurer has the best private hospital network in ${params.city} for digital nomads?`,
        answer: `Adeslas and Sanitas offer the largest direct-billing rosters in ${params.city}, including English-speaking departments at ${params.hospitals.join(", ")}. DKV and ASISA also maintain full cashless admission at those major hospital groups.`,
      },
      ...commonFaqs.slice(0, 3),
    ],
    sections: [
      {
        heading: `Private Hospitals & English-Speaking Care in ${params.city}`,
        paragraphs: [
          params.localNotes,
          `With any zero-copayment policy from ASISA, DKV, Adeslas, Sanitas, or Allianz, you book specialists directly via mobile app without needing a GP referral and walk out paying €0 at reception.`,
        ],
        bullets: params.hospitals.map((h) => `Direct cashless access: ${h}`),
      },
    ],
    relatedSlugs: params.relatedSlugs,
  };
}

export const nichePages: NichePageData[] = [
  {
    slug: "compare/best-digital-nomad-visa-health-insurance-spain",
    title: "Best Digital Nomad Visa Health Insurance in Spain (5 No-Copay Plans 2026)",
    metaDescription:
      "Side-by-side 2026 ranking of the 5 best zero-copayment health insurance plans for Spain's Digital Nomad Visa: ASISA, DKV, Adeslas, Sanitas & Allianz with exact €/month prices.",
    kicker: "Multi-Insurer Matrix · 5 DGSFP-Licensed Plans Ranked",
    h1: "Best Health Insurance for Spain's Digital Nomad Visa (No Copayments, 2026)",
    keyMetricBadge: "5 DGSFP Plans · €42 – €186/mo",
    directAnswer:
      "The best zero-copayment Spain Digital Nomad Visa health insurance plans in 2026 are ASISA Activa Plus (€42–€73/month under 50), DKV Integral Complet (€47–€79/month), Adeslas Plena Plus (€49–€83/month), Sanitas Más Salud (€52–€89/month), and Allianz Care (€78–€139/month). Every policy listed holds a Spanish DGSFP license, zero deductibles, unlimited hospitalization, and medical repatriation required by UGE-CE.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Compare Plans", href: "/compare/best-digital-nomad-visa-health-insurance-spain/" },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "5-Insurer DNV Health Insurance Comparison",
    },
    comparisonTable: {
      ...masterComparisonTable,
      caption: "Top 5 No-Copayment Health Insurance Plans for Spain's Digital Nomad Visa (2026)",
    },
    howTo: standardHowTo,
    faqs: [
      {
        question: "Which is the cheapest DNV-approved health insurance without copayments in 2026?",
        answer:
          "ASISA Activa Plus is typically the lowest-priced DGSFP-licensed zero-copay plan at €42–€49/month for ages 18–29 and €48–€56/month for ages 30–39, followed closely by DKV Integral Complet at €47–€63/month.",
      },
      {
        question: "Which insurer is fastest for UGE-CE English-speaking visa certificates?",
        answer:
          "Sanitas Más Salud and DKV Integral Complet issue bilingual DNV compliance certificates within 24 hours of underwriting approval and offer full English-language mobile apps.",
      },
      ...commonFaqs,
    ],
    sections: [
      {
        heading: "How We Ranked the 5 Zero-Copayment DNV Insurers",
        paragraphs: [
          "Rather than promoting a single broker tie-in, we scored all five major DGSFP-authorized expat insurers on five measurable criteria: monthly cost across age brackets, UGE-CE and consulate acceptance history, waiting-period flexibility, English digital support, and nationwide hospital coverage.",
        ],
        bullets: [
          "Best budget DGSFP plan: ASISA Activa Plus (lowest base rate under 50).",
          "Best all-rounder + dental: DKV Integral Complet (strong UGE-CE track record, no annual cancellation clause).",
          "Largest clinic network: Adeslas Plena Plus (43,000+ doctors and 1,200+ centers).",
          "Best English UX & 0-day carencia option: Sanitas Más Salud (Bupa Group).",
          "Best international mobility: Allianz Care / Salud Sin Copagos (for nomads spending >90 days abroad).",
        ],
      },
    ],
    relatedSlugs: [
      "insurers/sanitas-vs-adeslas-vs-dkv-nomad-visa",
      "prices/health-insurance-cost-spain-nomad-visa-by-age",
      "requirements/no-copayment-waiting-period-dnv-spain",
    ],
  },
  {
    slug: "requirements/no-copayment-waiting-period-dnv-spain",
    title: "Spain Digital Nomad Visa Insurance Requirements: No Copay & Waiting Periods",
    metaDescription:
      "Exact 2026 Spain Digital Nomad Visa insurance rules under Ley 28/2022: €0 copayments, waiting periods (carencias), repatriation, DGSFP codes & UGE-CE vs consulate differences.",
    kicker: "Legal & Compliance Guide · UGE-CE & Consulates",
    h1: "Spain Digital Nomad Visa Insurance Rules: Zero Copayments, Waiting Periods & DGSFP",
    keyMetricBadge: "€0 Copay · DGSFP Required · Ley 28/2022",
    directAnswer:
      "Under Spain's Startup Law (Ley 28/2022), Digital Nomad Visa applicants must hold private insurance matching Spain's public SNS portfolio with zero copayments (€0 per visit), no deductibles, repatriation, and DGSFP authorization, typically costing €42 to €112/month for adults under 40. Standard 6-month waiting periods are accepted by UGE-CE if emergencies are covered from day one, or waived via Sanitas and prior-policy certificates.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "DNV Rules", href: "/requirements/no-copayment-waiting-period-dnv-spain/" },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "DNV Policy Compliance & Waiting-Period Waiver Review",
    },
    comparisonTable: {
      caption: "UGE-CE (In-Spain) vs. Consulate (Abroad) Health Insurance Requirements (2026)",
      headers: [
        "Requirement",
        "UGE-CE (Applying in Spain)",
        "Spanish Consulate Abroad",
        "Compliant Insurers (€/mo)",
      ],
      rows: [
        {
          cells: [
            "Copayments & deductibles",
            "Strictly €0 (Sin copagos / sin franquicia)",
            "Strictly €0 (Sin copagos / sin franquicia)",
            "All 5 plans (€42 – €139/mo <50)",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Waiting periods (Carencias)",
            "Accepted if ER covered day 1; waiver preferred",
            "Often strict; 0-day waiver strongly advised",
            "Sanitas / DKV / prior-cover waiver",
          ],
        },
        {
          cells: [
            "Payment frequency",
            "Annual contract (monthly direct debit often OK)",
            "12 months paid upfront usually required",
            "ASISA, DKV, Adeslas, Sanitas, Allianz",
          ],
        },
        {
          cells: [
            "DGSFP Authorization",
            "Mandatory (Spanish C-code on certificate)",
            "Mandatory (Spanish C-code on certificate)",
            "C-0087, C-0161, C-0124, C-0320, C-0109",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Medical & funeral repatriation",
            "Explicitly required on certificate",
            "Explicitly required on certificate",
            "Included in all 5 DNV tiers",
          ],
        },
      ],
      footnote:
        "Consulates in London, New York, Los Angeles, and Miami frequently enforce stricter upfront annual payment rules than UGE-CE in Madrid.",
    },
    howTo: standardHowTo,
    faqs: [
      {
        question: "Will a 6-month waiting period (carencia) get my Digital Nomad Visa rejected?",
        answer:
          "At UGE-CE, standard carencias for elective surgeries or maternity are normally accepted as long as emergency life-threatening care is covered from day one. However, some Spanish consulates request a zero-waiting-period endorsement, which Sanitas Más Salud issues for visa applicants or DKV/Adeslas waive with proof of prior coverage.",
      },
      {
        question: "Are pre-existing conditions allowed on DNV health insurance?",
        answer:
          "Spanish insurers require a medical questionnaire and may exclude pre-existing chronic conditions or apply an underwriting surcharge. UGE-CE reviews the policy certificate rather than private exclusions, though severe non-insurability can require specialized brokers.",
      },
      ...commonFaqs.slice(0, 2),
    ],
    sections: [
      {
        heading: "5 Common Reasons DNV Health Insurance Gets Flagged by UGE-CE",
        paragraphs: [
          "Even applicants who purchase a reputable brand can receive a rejection or cure notice if they select the wrong sub-tier online.",
        ],
        bullets: [
          "Buying a low-copay plan (e.g., €6–€15 per visit) instead of the true 'Sin Copagos' tier.",
          "Policy start date set after the visa application submission date or leaving a coverage gap.",
          "Using an international policy lacking a Spanish DGSFP registration code.",
          "Omitting the repatriation clause from the downloadable summary certificate.",
          "Submitting a quote ('presupuesto') instead of a bound policy + payment receipt.",
        ],
      },
    ],
    relatedSlugs: [
      "compare/best-digital-nomad-visa-health-insurance-spain",
      "prices/health-insurance-cost-spain-nomad-visa-by-age",
      "insurers/sanitas-vs-adeslas-vs-dkv-nomad-visa",
    ],
  },
  {
    slug: "prices/health-insurance-cost-spain-nomad-visa-by-age",
    title: "Spain Digital Nomad Visa Health Insurance Cost by Age & Family Size (2026)",
    metaDescription:
      "Complete 2026 pricing breakdown for zero-copay Spain Digital Nomad Visa health insurance by age (18–29, 30–39, 40–49, 50–59, 60–64, 65+) and household size.",
    kicker: "2026 Rate Tables · Monthly & Annual EUR Budgets",
    h1: "How Much Does Spain Digital Nomad Visa Health Insurance Cost by Age? (2026)",
    keyMetricBadge: "€42 – €352/mo · Singles, Couples & Families",
    directAnswer:
      "Zero-copay Spain Digital Nomad Visa health insurance costs €42–€96/month for ages 18–29, €48–€112/month for ages 30–39, €62–€139/month for ages 40–49, €88–€186/month for ages 50–59, €128–€256/month for ages 60–64, and €175–€352/month for applicants 65+. A couple aged 30–39 pays roughly €93–€217/month combined, while adding a dependent child adds €32–€65/month depending on insurer and age.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Prices by Age", href: "/prices/health-insurance-cost-spain-nomad-visa-by-age/" },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "Spain DNV Health Insurance Cost Estimator by Age",
    },
    comparisonTable: {
      caption: "2026 Monthly & Annual Cost of No-Copay DNV Insurance by Age Bracket (1 Adult)",
      headers: [
        "Age Bracket",
        "ASISA Activa Plus",
        "DKV Integral",
        "Adeslas Plena Plus",
        "Sanitas Más Salud",
        "Allianz Care / Salud",
      ],
      rows: [
        {
          cells: [
            "18–29 years",
            "€42 – €49/mo",
            "€47 – €55/mo",
            "€49 – €58/mo",
            "€52 – €62/mo",
            "€78 – €96/mo",
          ],
        },
        {
          cells: [
            "30–39 years",
            "€48 – €56/mo",
            "€54 – €63/mo",
            "€56 – €66/mo",
            "€59 – €71/mo",
            "€88 – €112/mo",
          ],
          highlighted: true,
        },
        {
          cells: [
            "40–49 years",
            "€62 – €73/mo",
            "€68 – €79/mo",
            "€70 – €83/mo",
            "€74 – €89/mo",
            "€112 – €139/mo",
          ],
        },
        {
          cells: [
            "50–59 years",
            "€88 – €104/mo",
            "€95 – €112/mo",
            "€98 – €117/mo",
            "€104 – €125/mo",
            "€148 – €186/mo",
          ],
        },
        {
          cells: [
            "60–64 years",
            "€128 – €149/mo",
            "€136 – €159/mo",
            "€140 – €166/mo",
            "€149 – €176/mo",
            "€205 – €256/mo",
          ],
        },
        {
          cells: [
            "65+ years",
            "€175 – €208/mo",
            "€186 – €222/mo",
            "€194 – €232/mo",
            "€205 – €246/mo",
            "€285 – €352/mo",
          ],
        },
      ],
      footnote:
        "Annual totals equal 12 × monthly premium (most insurers grant 4–7% discount when paying 12 months upfront). Couples & families of 3+ typically receive a 3–8% multi-member discount.",
    },
    howTo: standardHowTo,
    faqs: [
      {
        question: "Why do Spain Digital Nomad Visa insurance quotes jump sharply after age 50 and 60?",
        answer:
          "Spanish private health insurers price risk in 5-to-10-year actuarial bands. Hospital utilization rises significantly after age 50, pushing zero-copay plans from ~€65/month in your 40s to €95–€125/month in your 50s and €140–€176/month in your early 60s.",
      },
      {
        question: "Do insurers give discounts for couples and families on a Digital Nomad Visa?",
        answer:
          "Yes. Adding a spouse and children under one joint policy typically unlocks a 3% to 8% family discount plus an extra 4% to 7% if you pay the annual premium upfront.",
      },
      ...commonFaqs.slice(0, 2),
    ],
    sections: [
      {
        heading: "Couple & Family Budget Examples (2026)",
        paragraphs: [
          "If you are relocating with a partner or children, DNV rules require every dependent included on the visa application to hold the same zero-copay coverage.",
        ],
        bullets: [
          "Couple aged 32 & 34: €93 – €138/month (€1,116 – €1,656/year) with ASISA, DKV, Adeslas, or Sanitas.",
          "Family of 3 (2 adults 35 + 1 child): €122 – €176/month (€1,464 – €2,112/year) after multi-member discount.",
          "Family of 4 (2 adults 42 + 2 children): €179 – €252/month (€2,148 – €3,024/year) with €0 copayments.",
        ],
      },
    ],
    relatedSlugs: [
      "compare/best-digital-nomad-visa-health-insurance-spain",
      "insurers/sanitas-vs-adeslas-vs-dkv-nomad-visa",
      "cities/madrid",
    ],
  },
  {
    slug: "insurers/sanitas-vs-adeslas-vs-dkv-nomad-visa",
    title: "Sanitas vs Adeslas vs DKV for Spain Digital Nomad Visa (2026 Comparison)",
    metaDescription:
      "Detailed head-to-head comparison of Sanitas Más Salud, Adeslas Plena Plus, and DKV Integral Complet for Spain's Digital Nomad Visa: prices, carencias, English support & UGE-CE.",
    kicker: "Head-to-Head Insurer Breakdown · Top 3 DNV Choices",
    h1: "Sanitas vs Adeslas vs DKV for Spain's Digital Nomad Visa: Which Should You Pick?",
    keyMetricBadge: "€47 – €125/mo · Top 3 Compared",
    directAnswer:
      "Comparing Sanitas, Adeslas, and DKV for Spain's Digital Nomad Visa: Sanitas Más Salud (€52–€125/month under 60) excels with English digital tools and zero-waiting-period visa endorsements; Adeslas Plena Plus (€49–€117/month) offers Spain's widest 43,000-doctor network; DKV Integral Complet (€47–€112/month) provides the lowest monthly premium among the top three with zero-copay dental included.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Sanitas vs Adeslas vs DKV", href: "/insurers/sanitas-vs-adeslas-vs-dkv-nomad-visa/" },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "Sanitas, Adeslas & DKV DNV Quote Comparison",
      lowPrice: 47,
      highPrice: 246,
    },
    comparisonTable: {
      caption: "Sanitas Más Salud vs. Adeslas Plena Plus vs. DKV Integral Complet (2026)",
      headers: [
        "Feature",
        "Sanitas Más Salud",
        "Adeslas Plena Plus",
        "DKV Integral Complet",
      ],
      rows: [
        {
          cells: [
            "Age 30–39 (1 adult)",
            "€59 – €71/mo",
            "€56 – €66/mo",
            "€54 – €63/mo",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Age 40–49 (1 adult)",
            "€74 – €89/mo",
            "€70 – €83/mo",
            "€68 – €79/mo",
          ],
        },
        {
          cells: [
            "Waiting-period waiver",
            "Built-in DNV 0-day option",
            "Waivable with prior cover",
            "Waivable + day-1 ER",
          ],
          highlighted: true,
        },
        {
          cells: [
            "English app & video GP",
            "Full English app + 24/7 video",
            "Spanish app + English phone line",
            "English expat portal + video GP",
          ],
        },
        {
          cells: [
            "Dental included",
            "Optional add-on (~€9/mo)",
            "Basic dental checkups",
            "Included in Complet tier",
          ],
        },
        {
          cells: [
            "Max entry age (standard)",
            "75 years (case-by-case >65)",
            "69 years",
            "75 years",
          ],
        },
      ],
      footnote:
        "All three plans carry DGSFP authorization, €0 copayments, unlimited hospitalization, and repatriation coverage accepted by UGE-CE.",
    },
    howTo: standardHowTo,
    faqs: [
      {
        question: "Is Sanitas worth the extra €5–€8/month over DKV or Adeslas?",
        answer:
          "If you do not speak Spanish and value an all-English mobile app, instant video doctor consultations, and pre-formatted zero-waiting-period DNV visa endorsements, Sanitas Más Salud is well worth the small monthly difference.",
      },
      {
        question: "Does DKV really guarantee lifetime renewal without cancelling if you get sick?",
        answer:
          "Yes—DKV includes a contractual non-cancellation clause from year 3 onward (and strong consumer protections in Integral Complet), meaning the insurer cannot drop your policy due to high claims.",
      },
      ...commonFaqs.slice(0, 2),
    ],
    sections: [
      {
        heading: "Verdict: Which of the Top 3 Fits Your Remote-Work Profile?",
        paragraphs: [
          "All three insurers pass UGE-CE and Spanish consulate checks reliably, so your choice comes down to English usability, hospital proximity, and budget.",
        ],
        bullets: [
          "Choose Sanitas Más Salud if you want zero waiting periods out of the box and the smoothest English app experience.",
          "Choose Adeslas Plena Plus if you are living in a smaller province or want maximum specialist choice across 43,000+ doctors.",
          "Choose DKV Integral Complet if you want lower premiums than Sanitas/Adeslas plus included dental and strong renewal protection.",
        ],
      },
    ],
    relatedSlugs: [
      "compare/best-digital-nomad-visa-health-insurance-spain",
      "prices/health-insurance-cost-spain-nomad-visa-by-age",
      "cities/barcelona",
    ],
  },
  buildCityPage({
    slug: "madrid",
    city: "Madrid",
    regionLabel: "Community of Madrid · UGE-CE Headquarters",
    keyBadge: "€42 – €139/mo in Madrid · €0 Copay",
    directAnswer:
      "Zero-copayment Digital Nomad Visa health insurance in Madrid costs €42 to €112/month for adults aged 18–39 and €62 to €139/month for ages 40–49 across ASISA, DKV, Adeslas, Sanitas, and Allianz. Remote workers applying directly through Madrid's UGE-CE portal get access to top English-speaking hospitals including Quirónsalud Madrid, HM Sanchinarro, and Hospital Universitario La Zarzuela.",
    lowPrice: 42,
    highPrice: 352,
    hospitals: [
      "Hospital Universitario Quirónsalud Madrid (Pozuelo)",
      "HM Sanchinarro & HM Montepríncipe",
      "Hospital Universitario La Zarzuela (Sanitas)",
      "Ruber Internacional & Hospital Universitario Madrid",
    ],
    localNotes:
      "Madrid has Spain's highest density of private hospitals and bilingual medical staff, making it easy to find English-speaking GPs, pediatricians, and specialists in Salamanca, Chamberí, Retiro, and Pozuelo.",
    relatedSlugs: [
      "compare/best-digital-nomad-visa-health-insurance-spain",
      "cities/barcelona",
      "requirements/no-copayment-waiting-period-dnv-spain",
    ],
  }),
  buildCityPage({
    slug: "barcelona",
    city: "Barcelona",
    regionLabel: "Catalonia · International Tech Hub",
    keyBadge: "€45 – €142/mo in Barcelona · €0 Copay",
    directAnswer:
      "No-copay Digital Nomad Visa health insurance in Barcelona ranges from €45 to €115/month for applicants aged 18–39 and €65 to €142/month for ages 40–49 with DGSFP-licensed insurers. Expats residing in Eixample, Poblenou, or Gràcia benefit from direct zero-copay admission at Centro Médico Teknon, Hospital Quirónsalud Barcelona, and Hospital Universitari Dexeus with bilingual digital claims.",
    lowPrice: 45,
    highPrice: 355,
    hospitals: [
      "Centro Médico Teknon (Sarrià-Sant Gervasi)",
      "Hospital Quirónsalud Barcelona",
      "Hospital Universitari Dexeus",
      "Hospital CIMA (Sanitas) & Clínica Sagrada Família",
    ],
    localNotes:
      "Barcelona's private healthcare ecosystem is deeply geared toward international tech workers and families, with rapid MRI/specialist booking times and English-capable triage desks at Teknon, Dexeus, and CIMA.",
    relatedSlugs: [
      "compare/best-digital-nomad-visa-health-insurance-spain",
      "cities/madrid",
      "cities/valencia",
    ],
  }),
  buildCityPage({
    slug: "valencia",
    city: "Valencia",
    regionLabel: "Valencian Community · Top Remote-Work City",
    keyBadge: "€42 – €135/mo in Valencia · €0 Copay",
    directAnswer:
      "In Valencia, DNV-compliant zero-copay health insurance costs €42 to €108/month for single applicants aged 18–39 and €62 to €135/month for ages 40–49 across ASISA, DKV, Adeslas, Sanitas, and Allianz. Remote workers settling in Ruzafa, El Carmen, or Ciutat de les Arts gain full private coverage at Hospital Quirónsalud Valencia, Vithas 9 de Octubre, and IMED Valencia.",
    lowPrice: 42,
    highPrice: 345,
    hospitals: [
      "Hospital Quirónsalud Valencia",
      "Hospital Vithas Valencia 9 de Octubre",
      "Hospital IMED Valencia (Burjassot)",
      "Hospital Casa de Salud",
    ],
    localNotes:
      "Valencia combines slightly lower provincial underwriting rates than Madrid or Barcelona with modern private clinics in central neighborhoods and fast specialist access.",
    relatedSlugs: [
      "compare/best-digital-nomad-visa-health-insurance-spain",
      "cities/alicante",
      "prices/health-insurance-cost-spain-nomad-visa-by-age",
    ],
  }),
  buildCityPage({
    slug: "malaga",
    city: "Málaga",
    regionLabel: "Andalusia & Costa del Sol · Expat Corridor",
    keyBadge: "€43 – €138/mo in Málaga · €0 Copay",
    directAnswer:
      "Zero-copay Digital Nomad Visa health insurance in Málaga and the Costa del Sol costs €43 to €110/month for ages 18–39 and €63 to €138/month for ages 40–49 across DGSFP-authorized plans. Applicants based in Málaga Centro, Marbella, or Estepona receive €0-deductible access to Hospital Quirónsalud Málaga, Vithas Xanit Internacional Benalmádena, and Hospiten Estepona with English-speaking specialists.",
    lowPrice: 43,
    highPrice: 348,
    hospitals: [
      "Hospital Quirónsalud Málaga & Marbella",
      "Vithas Xanit Internacional (Benalmádena)",
      "Hospital Vithas Parque San Antonio",
      "Hospiten Estepona",
    ],
    localNotes:
      "Along the Costa del Sol from Málaga capital to Marbella and Estepona, Vithas Xanit and Quirónsalud run dedicated international patient desks fluent in English, German, and Nordic languages.",
    relatedSlugs: [
      "compare/best-digital-nomad-visa-health-insurance-spain",
      "cities/alicante",
      "insurers/sanitas-vs-adeslas-vs-dkv-nomad-visa",
    ],
  }),
  buildCityPage({
    slug: "alicante",
    city: "Alicante",
    regionLabel: "Costa Blanca · Alicante, Altea & Jávea",
    keyBadge: "€42 – €134/mo in Alicante · €0 Copay",
    directAnswer:
      "Digital Nomad Visa health insurance without copayments in Alicante costs €42 to €106/month for remote workers aged 18–39 and €62 to €134/month for ages 40–49 with ASISA, DKV, Adeslas, Sanitas, or Allianz. Policies cover immediate zero-copay appointments at Vithas Medimar Internacional, HLA Vistahermosa, and IMED Elche-Alicante plus official Spanish DNV visa certificates.",
    lowPrice: 42,
    highPrice: 340,
    hospitals: [
      "Hospital Vithas Medimar Internacional",
      "HLA Clínica Vistahermosa",
      "Hospital IMED Elche & IMED Levante (Benidorm)",
      "Hospital Quirónsalud Torrevieja",
    ],
    localNotes:
      "Alicante and the Costa Blanca host one of Europe's largest year-round English-speaking expat communities, with international desks across IMED, Vithas, and Quirónsalud clinics.",
    relatedSlugs: [
      "compare/best-digital-nomad-visa-health-insurance-spain",
      "cities/valencia",
      "cities/malaga",
    ],
  }),
  {
    slug: "blog/digital-nomad-visa-health-insurance-requirements-2026",
    title: "Spain Digital Nomad Visa Health Insurance Checklist (2026 UGE-CE Rules)",
    metaDescription:
      "Complete 2026 UGE-CE & Spanish consulate health insurance checklist under Ley 28/2022: €0 copays, DGSFP codes, repatriation clauses, and RETA / A1 exemptions.",
    kicker: "2026 Compliance Checklist · Ley 28/2022",
    h1: "Spain Digital Nomad Visa Health Insurance Checklist (2026 UGE-CE Rules)",
    keyMetricBadge: "€42 – €112/mo (<40) · DGSFP & €0 Copay",
    directAnswer:
      "Under Spain's Startup Law (Ley 28/2022), Digital Nomad Visa applicants must submit a DGSFP-authorized private policy matching Spain's public SNS portfolio with €0 copayments, €0 deductibles, unlimited hospitalization, and full medical repatriation, costing €42 to €112/month for ages 18–39. UGE-CE also accepts RETA or bilateral Social Security certificates, while Spanish consulates typically enforce 12 months paid upfront.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "2026 DNV Insurance Checklist",
        href: "/blog/digital-nomad-visa-health-insurance-requirements-2026/",
      },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "2026 UGE-CE Health Insurance Compliance Audit & Quote",
    },
    comparisonTable: {
      caption: "2026 UGE-CE & Consulate Policy Certificate Verification Checklist",
      headers: [
        "Compliance Element",
        "Mandatory Certificate Wording",
        "Common Rejection Trigger",
        "Compliant Plans (€/mo)",
      ],
      rows: [
        {
          cells: [
            "DGSFP Authorization",
            "Active Spanish C-code (e.g., C-0320, C-0161, C-0124)",
            "Foreign insurer without Spanish DGSFP registry",
            "ASISA, DKV, Adeslas, Sanitas, Allianz",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Cost-Sharing",
            "Sin copagos (€0 copay) & Sin franquicia (€0 deductible)",
            "€6–€15 copay tiers or annual deductible",
            "€42–€112/mo (ages 18–39)",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Benefit Scope",
            "Full SNS parity: primary care, specialists, ER, hospital",
            "Accident-only or outpatient-only limits",
            "Unlimited hospital cover",
          ],
        },
        {
          cells: [
            "Repatriation",
            "Medical evacuation & repatriation of remains included",
            "Omitted from short summary PDF",
            "Included on all 5 DNV tiers",
          ],
        },
        {
          cells: [
            "Payment & Term",
            "12-month policy active on or before filing date",
            "Unpaid quote (presupuesto) or future start date",
            "Annual upfront at consulates",
          ],
        },
      ],
      footnote:
        "Applies to telework visa and residence permit applications filed under Ley 28/2022 before UGE-CE in Madrid or Spanish diplomatic missions abroad.",
    },
    howTo: {
      title: "How to Audit Your Spain DNV Insurance Certificate Before Filing (4 Steps)",
      totalTimeIso: "PT1H",
      steps: [
        {
          name: "Confirm whether you qualify for a Social Security exemption",
          text: "If you register in Spain's RETA as an autónomo upon approval or hold an active bilateral certificate (UK, US SSA, or EU A1) covering Spain, verify with your immigration lawyer whether private insurance is still needed for the initial filing.",
          duration: "PT15M",
        },
        {
          name: "Verify the insurer's DGSFP C-code and plan tier",
          text: "Check that your policy is issued by a DGSFP-registered carrier (such as ASISA C-0087, DKV C-0161, Adeslas C-0124, Sanitas C-0320, or Allianz C-0109) on a strict 'Sin Copagos' tier.",
          duration: "PT15M",
        },
        {
          name: "Inspect the bilingual certificate for 4 mandatory clauses",
          text: "Confirm the PDF shows €0 copays, €0 deductible, unlimited hospitalization across Spain, full repatriation, and zero coverage gaps starting on or before your submission date.",
          duration: "PT15M",
        },
        {
          name: "Attach proof of payment alongside the signed certificate",
          text: "Consulates require the 12-month paid receipt; UGE-CE requires at least the initial paid receipt plus the annual contract schedule. Never upload an unpaid quote ('presupuesto').",
          duration: "PT15M",
        },
      ],
    },
    sections: [
      {
        heading: "1. Core Ley 28/2022 Requirements for Private DNV Policies",
        paragraphs: [
          "Spain's Startup Law (Ley 28/2022) mirrors the long-standing residency standard: remote workers who are not covered by Spanish Social Security must carry private health insurance that places zero financial barriers between the patient and medical care.",
          "Caseworkers at the Unidad de Grandes Empresas y Colectivos Estratégicos (UGE-CE) evaluate your insurance certificate line by line against the public Sistema Nacional de Salud (SNS) portfolio.",
        ],
        bullets: [
          "Zero copayments ('sin copagos') on GP visits, diagnostic imaging, lab tests, and specialist consultations.",
          "Zero annual deductible ('sin franquicia') and no annual or lifetime reimbursement caps.",
          "Authorized entity registered with the Dirección General de Seguros y Fondos de Pensiones (DGSFP).",
          "Medical evacuation and repatriation of remains explicitly written into the visa certificate.",
        ],
      },
      {
        heading: "2. UGE-CE (In-Spain) vs. Consulate (Abroad) Documentation Rules",
        paragraphs: [
          "While the underlying legal standard is identical, consular posts in London, New York, Miami, Los Angeles, and Toronto often enforce stricter administrative proof than UGE-CE's electronic portal in Madrid.",
        ],
        bullets: [
          "Consulates abroad almost universally demand 12 months paid upfront in a single receipt.",
          "UGE-CE in Spain routinely approves annual policies paid monthly by Spanish IBAN direct debit.",
          "Consulates more frequently ask for a zero-waiting-period endorsement ('sin carencias') on the certificate.",
          "UGE-CE accepts standard 6-month elective carencias provided emergency and urgent care start on day 1.",
        ],
      },
      {
        heading: "3. When You Can Skip Private Health Insurance (RETA & Bilateral Certificates)",
        paragraphs: [
          "Not every Digital Nomad Visa applicant needs to keep a private policy long term. Under Ley 28/2022, public healthcare access through Spanish Social Security satisfies the statutory requirement in two specific scenarios.",
        ],
        bullets: [
          "Autónomo (1099 / self-employed) applicants who sign a commitment to register in RETA once residence is granted—though many consulates still ask for a 1-year private policy at initial visa stamping.",
          "W-2 employees whose home-country employer secures a valid bilateral Certificate of Coverage (US SSA-Spain, UK CA8421, or EU A1) expressly covering healthcare in Spain.",
          "Even when exempt, most expats maintain a €42–€65/month private plan for fast English-speaking appointments in Madrid, Barcelona, Valencia, or Málaga.",
        ],
      },
      {
        heading: "4. Exact 2026 Budget Benchmarks by Age",
        paragraphs: [
          "Buying an official DGSFP zero-copay policy is significantly cheaper than global expat plans because pricing is underwritten against Spanish private hospital networks.",
        ],
        bullets: [
          "Ages 18–29: €42 – €52/month (Spanish carriers) or €78 – €96/month (Allianz Care).",
          "Ages 30–39: €48 – €71/month (Spanish carriers) or €88 – €112/month (Allianz Care).",
          "Ages 40–49: €62 – €89/month (Spanish carriers) or €112 – €139/month (Allianz Care).",
          "Ages 50–59: €88 – €125/month (Spanish carriers) or €148 – €186/month (Allianz Care).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I submit an insurance quote (presupuesto) to UGE-CE first and pay after approval?",
        answer:
          "No. UGE-CE issues a 10-business-day cure notice (requerimiento) or outright refusal if you submit an unsigned quote. You must submit an active policy certificate ('certificado de seguro') paired with proof of payment.",
      },
      {
        question: "Does the policy need to be in Spanish?",
        answer:
          "Yes. UGE-CE and Spanish consulates require documents in Spanish or accompanied by a sworn translation. DGSFP carriers like Sanitas, DKV, Adeslas, ASISA, and Allianz issue bilingual Spanish/English visa certificates natively.",
      },
      {
        question: "What happens to my annual premium if my Digital Nomad Visa is denied?",
        answer:
          "Most DGSFP expat desks include a visa-rejection cancellation clause allowing a pro-rata or full refund (minus small administrative fees if unused) when you present the official denial letter.",
      },
      ...commonFaqs.slice(0, 1),
    ],
    relatedSlugs: [
      "requirements/no-copayment-waiting-period-dnv-spain",
      "blog/travel-insurance-vs-private-health-insurance-spain-dnv",
      "compare/best-digital-nomad-visa-health-insurance-spain",
      "cities/madrid",
    ],
  },
  {
    slug: "blog/travel-insurance-vs-private-health-insurance-spain-dnv",
    title: "Why Travel Insurance & SafetyWing Get Rejected for Spain's Digital Nomad Visa",
    metaDescription:
      "Learn why SafetyWing, Genki, and World Nomads fail Spain Digital Nomad Visa checks in 2026, and compare compliant €42+/mo DGSFP zero-copay alternatives.",
    kicker: "Rejection Prevention · Travel vs. DGSFP Cover",
    h1: "Why Travel Insurance & SafetyWing Get Rejected for Spain's Digital Nomad Visa",
    keyMetricBadge: "€0 Copay vs. $250 Deductible · DGSFP Mandatory",
    directAnswer:
      "Travel medical plans like SafetyWing, Genki, and World Nomads are routinely rejected by UGE-CE and Spanish consulates because they lack DGSFP authorization in Spain, impose per-incident deductibles or coverage caps, and omit chronic or preventive SNS care. Compliant zero-copay Spanish policies from ASISA, DKV, Adeslas, or Sanitas start at €42–€52/month for adults under 30 and issue official Ley 28/2022 certificates.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Travel Insurance vs. Private Health Insurance",
        href: "/blog/travel-insurance-vs-private-health-insurance-spain-dnv/",
      },
    ],
    showCalculator: false,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "DGSFP Replacement Policy for Rejected Travel Insurance",
    },
    comparisonTable: {
      caption: "Travel Medical Policies (SafetyWing / Genki) vs. Compliant Spanish DNV Plans (2026)",
      headers: [
        "Evaluation Criterion",
        "Nomad Travel Insurance (SafetyWing / Genki / World Nomads)",
        "Spanish DGSFP Sin Copagos (ASISA / DKV / Adeslas / Sanitas)",
      ],
      rows: [
        {
          cells: [
            "Spanish DGSFP License",
            "None (offshore/travel underwriter — automatic flag)",
            "Yes (C-0087, C-0161, C-0124, C-0320)",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Deductible & Copays",
            "$250 deductible or €50–€100 excess common",
            "Strictly €0 copay and €0 deductible",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Maximum Coverage Limit",
            "Capped ($250k – $1M max) with sub-limits",
            "Unlimited hospitalization & surgical cover",
          ],
        },
        {
          cells: [
            "Primary & Preventive Care",
            "Emergency/acute care only; no routine GP or cancer screenings",
            "Full public SNS parity (GP, specialists, maternity, oncology)",
          ],
        },
        {
          cells: [
            "2026 Monthly Cost (Age 30–39)",
            "~$56 – $95/mo (still requires replacement for DNV)",
            "€48 – €71/month (fully compliant)",
          ],
        },
        {
          cells: [
            "UGE-CE / Consulate Verdict",
            "Rejected or 10-day requerimiento issued",
            "Approved with bilingual DNV certificate",
          ],
        },
      ],
      footnote:
        "SafetyWing Nomad Insurance and similar travel products are designed for short-term trips, not statutory Spanish residency under Ley 28/2022.",
    },
    sections: [
      {
        heading: "1. The Legal Difference: Travel Medical vs. Residency Health Insurance",
        paragraphs: [
          "Nomad travel policies are built as emergency trip-protection riders: they stabilize you after an unexpected accident or acute illness and fly you home if treatment is expensive. Spain's Digital Nomad Visa requires the opposite—comprehensive local healthcare equivalent to Spain's Sistema Nacional de Salud.",
        ],
        bullets: [
          "Travel policies exclude routine GP checkups, chronic disease management, mental health, and preventive screenings.",
          "Residency policies must cover ongoing diagnostics (MRIs, CT scans), oncology, and inpatient surgery without dollar caps.",
          "Under Ley 28/2022, immigration officers compare your policy schedule directly against Spanish SNS benefits.",
        ],
      },
      {
        heading: "2. Four Specific Clauses That Trigger a UGE-CE Requerimiento",
        paragraphs: [
          "Applicants who upload a SafetyWing or Genki visa letter typically receive a 10-business-day cure notice (requerimiento) or an outright refusal for failing multiple statutory tests simultaneously.",
        ],
        bullets: [
          "Missing DGSFP code: Spanish law expects an insurer authorized by Spain's Directorate General of Insurance (DGSFP) or operating under EU Freedom of Services with full Spanish compliance wording.",
          "Deductibles ('franquicias'): Even a $250 annual deductible violates the zero-cost-sharing mandate.",
          "Maximum policy limits: Capped policies ($250,000 or €500,000) fail the unlimited-hospitalization standard.",
          "Subscription billing: Monthly auto-renewing travel subscriptions are not recognized as binding 12-month residency contracts.",
        ],
      },
      {
        heading: "3. Real Price Comparison: Compliant Spanish Plans Often Cost Less",
        paragraphs: [
          "Many remote workers assume travel insurance is cheaper than local Spanish health insurance. In reality, domestic DGSFP zero-copay plans are often €5 to €25/month less expensive than international nomad policies for applicants under 45.",
        ],
        bullets: [
          "SafetyWing Nomad Insurance (ages 18–39): ~$56.28/month (~€52/mo) with a $250 deductible and zero routine care.",
          "ASISA Activa Plus Sin Copagos (ages 18–29): €42–€49/month with €0 deductible and full Spanish hospital access.",
          "DKV Integral Complet (ages 30–39): €54–€63/month with €0 copay, dental included, and English expat support.",
          "Allianz Care (if you also need global multi-country cover): €78–€112/month for ages 18–39 with full Spanish DGSFP C-0109 registration.",
        ],
      },
    ],
    faqs: [
      {
        question: "What about SafetyWing Remote Health (Complete) or Cigna Global?",
        answer:
          "Higher-tier international PMI plans can satisfy consulates only if issued on a zero-deductible, unlimited-coverage schedule with Spanish repatriation wording and an EU/DGSFP-recognized certificate. Even then, local carriers like Sanitas, DKV, Adeslas, or Allianz Care Spain cost 30–60% less and avoid translation disputes.",
      },
      {
        question: "Can I use travel insurance for my tourist entry and switch to Sanitas/DKV before applying?",
        answer:
          "Yes. If you enter Spain visa-free and apply from inside Spain at UGE-CE, you can hold travel cover for your flight and bind a compliant DGSFP zero-copay policy before submitting your UGE-CE dossier.",
      },
      {
        question: "I already received a UGE-CE requerimiento for using SafetyWing—how fast can I fix it?",
        answer:
          "You typically have 10 business days to respond. DGSFP expat desks at Sanitas, DKV, Adeslas, and ASISA can underwrite and issue a compliant bilingual certificate within 24 hours so your lawyer can upload the cure response on time.",
      },
    ],
    relatedSlugs: [
      "blog/digital-nomad-visa-health-insurance-requirements-2026",
      "insurers/sanitas-vs-adeslas-vs-dkv-nomad-visa",
      "requirements/no-copayment-waiting-period-dnv-spain",
      "cities/barcelona",
    ],
  },
  {
    slug: "blog/health-insurance-pre-existing-conditions-spain-nomad-visa",
    title: "Pre-Existing Conditions & Spain Digital Nomad Visa Health Insurance (2026)",
    metaDescription:
      "How Spanish DGSFP insurers underwrite pre-existing conditions for Digital Nomad Visa applicants in 2026, what exclusions mean for UGE-CE approval, and RETA options.",
    kicker: "Medical Underwriting Guide · 2026",
    h1: "Pre-Existing Conditions & Spain Digital Nomad Visa Health Insurance (2026)",
    keyMetricBadge: "€42–€186/mo Base · Exclusion vs. Surcharge",
    directAnswer:
      "DGSFP-licensed insurers (C-0087, C-0161, C-0124, C-0320, C-0109) require a medical questionnaire and may exclude disclosed pre-existing conditions or apply a €15–€60/month surcharge for Digital Nomad Visa policies costing €42–€186/month. Because UGE-CE verifies zero-copay compliance, full repatriation, and DGSFP registration on the certificate rather than private exclusions, applicants with mild conditions still pass Ley 28/2022 review.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Pre-Existing Conditions & DNV Insurance",
        href: "/blog/health-insurance-pre-existing-conditions-spain-nomad-visa/",
      },
    ],
    showCalculator: false,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "Pre-Existing Condition Underwriting & Multi-Insurer Placement",
    },
    howTo: {
      title: "How to Secure DNV-Compliant Insurance With a Pre-Existing Condition (4 Steps)",
      totalTimeIso: "P5D",
      steps: [
        {
          name: "Prepare concise clinical summaries before applying",
          text: "Gather recent lab results, medication lists, and a one-paragraph doctor summary confirming stability (no recent hospitalizations) in English or Spanish.",
          duration: "PT1H",
        },
        {
          name: "Submit medical questionnaires across 2–3 DGSFP insurers via a broker",
          text: "Underwriting appetite varies widely between ASISA, DKV, Adeslas, Sanitas, and Allianz. A multi-carrier broker checks which carrier accepts your condition with minimal exclusions or surcharges.",
          duration: "P2D",
        },
        {
          name: "Verify the visa certificate shows clean zero-copay compliance",
          text: "Confirm the official DNV certificate states €0 copay, €0 deductible, unlimited hospitalization, and repatriation, while condition-specific exclusions stay in the private policy annex.",
          duration: "PT2H",
        },
        {
          name: "Evaluate the RETA / public healthcare path if declined privately",
          text: "If severe conditions result in private underwriting declination, consult an immigration attorney on applying as an autónomo committing to RETA Social Security (which never excludes pre-existing illnesses).",
          duration: "P1D",
        },
      ],
    },
    sections: [
      {
        heading: "1. How Spanish Private Insurers Underwrite Pre-Existing Conditions",
        paragraphs: [
          "Unlike Spain's public healthcare system, private DGSFP carriers are allowed to underwrite individual applicants via a mandatory Declaración de Salud (health questionnaire). Disclosing prior diagnoses honestly is essential so future claims are never voided for non-disclosure.",
        ],
        bullets: [
          "Controlled mild conditions (hypothyroidism, mild asthma, managed hypertension): commonly accepted with standard rates or a modest €15–€35/month surcharge.",
          "Orthopedic history or prior surgeries: typically approved with a specific exclusion for that joint or follow-up hardware.",
          "Active oncology, insulin-dependent diabetes, or recent cardiac events: frequently excluded or declined by standard retail tiers, requiring broker placement or Social Security pathways.",
        ],
      },
      {
        heading: "2. Do Private Exclusions Cause UGE-CE or Consulate Rejections?",
        paragraphs: [
          "In practice, UGE-CE and most consulates assess the standardized visa compliance certificate ('certificado de cobertura') rather than private underwriting annexes—provided the core policy itself does not restrict general hospitalization or impose copayments.",
        ],
        bullets: [
          "Standard Spanish DNV certificates list plan tier, DGSFP code, €0 copays, unlimited hospital cover, and repatriation.",
          "Specific pre-existing exclusions appear in the personal 'Condiciones Particulares', not usually on the summary visa certificate.",
          "However, if an insurer refuses to issue any policy at all due to medical history, private coverage cannot be bound and an alternative path is required.",
        ],
      },
      {
        heading: "3. Insurer Differences: DKV, Sanitas, Adeslas, ASISA & Allianz",
        paragraphs: [
          "Each Spanish insurer applies its own underwriting manual. Applying blindly online can lock a rejection on file; working across carriers improves acceptance odds.",
        ],
        bullets: [
          "DKV Integral Complet: transparent medical triage and strong long-term renewal protection (non-cancellation clause from year 3).",
          "Sanitas Más Salud: fast digital underwriting review (24–72 h) and option to waive waiting periods for DNV applicants.",
          "Adeslas & ASISA: competitive base pricing (€42–€88/mo depending on age) with case-by-case exclusion annexes.",
          "Allianz Care / Salud: higher base premiums (€78–€186/mo) but flexible international underwriting for complex expat profiles.",
        ],
      },
      {
        heading: "4. The Public Healthcare Safety Net: RETA & Convenio Especial",
        paragraphs: [
          "If you have a serious pre-existing condition, Spanish public healthcare offers two major advantages once you hold legal residency.",
        ],
        bullets: [
          "Autónomos (freelancers/contractors) enrolling in RETA gain full public SNS access with zero pre-existing condition exclusions.",
          "Non-working dependents or residents without Social Security can apply for Spain's Convenio Especial after 12 months of continuous empadronamiento (€60/month under 65, €157/month 65+).",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I omit a pre-existing condition on the Spanish health questionnaire?",
        answer:
          "Never. Concealing a known diagnosis violates Ley 50/1980 (Spanish Insurance Contract Law) and allows the insurer to rescind your policy or deny expensive hospital claims—which would also jeopardize your residency renewal.",
      },
      {
        question: "Will prior health insurance in the US or UK waive pre-existing exclusions in Spain?",
        answer:
          "No. A certificate of prior coverage waives time-based waiting periods ('carencias') for new conditions, not pre-existing conditions diagnosed before the Spanish policy start date.",
      },
      {
        question: "Is maternity or pregnancy covered if I am already pregnant when applying?",
        answer:
          "Most Spanish private policies apply an 8-month waiting period for childbirth and exclude ongoing pregnancies at inception, though Sanitas offers DNV waiting-period waivers on select plans—ask for written confirmation before binding.",
      },
    ],
    relatedSlugs: [
      "blog/digital-nomad-visa-health-insurance-requirements-2026",
      "requirements/no-copayment-waiting-period-dnv-spain",
      "prices/health-insurance-cost-spain-nomad-visa-by-age",
      "cities/valencia",
    ],
  },
  {
    slug: "blog/family-dependents-health-insurance-spain-nomad-visa",
    title: "Health Insurance for Spouse & Dependents on Spain's Digital Nomad Visa",
    metaDescription:
      "2026 prices and rules for adding a spouse, partner, or children to Spain Digital Nomad Visa zero-copay health insurance across Sanitas, Adeslas, DKV, ASISA & Allianz.",
    kicker: "Couples & Families · 2026 Multi-Member Pricing",
    h1: "Health Insurance for Spouse & Dependents on Spain's Digital Nomad Visa",
    keyMetricBadge: "€93–€217/mo Couple · +€32–€65/mo per Child",
    directAnswer:
      "Adding a spouse and dependents to a Spain Digital Nomad Visa policy under Ley 28/2022 requires identical €0-copay, DGSFP-authorized coverage for every family member. In 2026, a couple aged 30–39 pays €93 to €217/month combined after multi-member discounts, while adding a dependent child costs €32 to €65/month across ASISA, DKV, Adeslas, Sanitas, and Allianz.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Family & Dependents DNV Insurance",
        href: "/blog/family-dependents-health-insurance-spain-nomad-visa/",
      },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "Spain Digital Nomad Visa Family & Dependent Health Insurance Quotes",
      lowPrice: 84,
      highPrice: 720,
    },
    comparisonTable: {
      caption: "2026 Monthly Cost Estimates for Couples & Families on Spain DNV (Sin Copagos)",
      headers: [
        "Insurer & Plan",
        "Couple (Ages 30–39)",
        "2 Adults + 1 Child",
        "2 Adults + 2 Children",
        "Child Add-On & Discount",
      ],
      rows: [
        {
          cells: [
            "ASISA Activa Plus",
            "€93 – €109/mo",
            "€122 – €144/mo",
            "€151 – €177/mo",
            "+€34–€44/child · Up to 8% family discount",
          ],
        },
        {
          cells: [
            "DKV Integral Complet",
            "€105 – €122/mo",
            "€134 – €156/mo",
            "€163 – €190/mo",
            "+€34–€44/child · 3%–8% multi-member",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Adeslas Plena Plus",
            "€109 – €128/mo",
            "€138 – €162/mo",
            "€167 – €195/mo",
            "+€34–€44/child · Up to 8% family discount",
          ],
        },
        {
          cells: [
            "Sanitas Más Salud",
            "€114 – €138/mo",
            "€143 – €171/mo",
            "€172 – €204/mo",
            "+€34–€44/child · 0-day DNV option",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Allianz Salud / Care",
            "€171 – €217/mo",
            "€197 – €251/mo",
            "€223 – €283/mo",
            "+€34–€44/child · Global family cover",
          ],
        },
      ],
      footnote:
        "Indicative 2026 monthly EUR totals applying standard 3% (2 members), 6% (3 members), and 8% (4 members) multi-insured discounts. Use the live calculator above for exact age combinations.",
    },
    sections: [
      {
        heading: "1. Every Dependent Must Be Named on a Zero-Copay Policy",
        paragraphs: [
          "Under Ley 28/2022, spouses, registered civil partners (pareja de hecho), and dependent children applying alongside the main remote worker must each hold full private healthcare coverage unless covered through the primary applicant's Spanish Social Security registration.",
        ],
        bullets: [
          "Each family member's full passport name and DOB/NIE/passport number must appear on the visa compliance certificate.",
          "Children require €0 copayments and €0 deductibles just like adults—pediatric copay plans are rejected.",
          "Unmarried partners usually qualify when providing official pareja de hecho or cohabitation proof accepted by UGE-CE.",
        ],
      },
      {
        heading: "2. What Happens When the Main Applicant Uses RETA or an A1 / SSA Certificate?",
        paragraphs: [
          "A common family surprise occurs when the primary applicant qualifies for public healthcare via Social Security while dependents still need temporary or permanent proof of cover.",
        ],
        bullets: [
          "Once an autónomo registers in RETA, spouses and minor children residing in Spain can be added as beneficiaries ('beneficiarios') in Spain's Seguridad Social.",
          "However, during the initial consulate or UGE-CE filing—before RETA enrollment is finalized—some lawyers include a family private policy so dependents are never flagged.",
          "Even after obtaining public tarjetas sanitarias, many expat families keep a €122–€171/month private family policy for rapid bilingual pediatricians.",
        ],
      },
      {
        heading: "3. Multi-Member Discounts & Pediatric Networks in Spain",
        paragraphs: [
          "Putting the entire household under a single family policy ('póliza familiar') unlocks automatic group discounts of 3% to 8% depending on household size and simplifies UGE-CE document uploads.",
        ],
        bullets: [
          "2 insured members (couple or 1 adult + 1 child): ~3% discount across ASISA, DKV, Adeslas, and Sanitas.",
          "3 insured members: ~6% discount across the full policy.",
          "4+ insured members: ~8% discount, plus free dental checkups for children on DKV Integral Complet and Sanitas.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do dependent children pay full adult premiums on Spain DNV insurance?",
        answer:
          "No. Children aged 0–17 generally cost €32 to €48/month on Spanish DGSFP zero-copay plans (and €44–€65/month in older-parent household brackets), roughly 25%–45% less than adult premiums.",
      },
      {
        question: "Can my spouse and I buy policies from two different insurers?",
        answer:
          "Yes, UGE-CE accepts separate compliant certificates, but keeping everyone on one family certificate saves 3%–8% in premiums and reduces the risk of mismatched policy dates.",
      },
      {
        question: "Are adult dependent parents or older university-age children eligible on the same policy?",
        answer:
          "Dependent children over 18 and dependent parents can be included on family policies, though applicants aged 60–64 (€128–€256/mo) and 65+ (€175–€352/mo) are priced at senior age bands and undergo stricter medical underwriting.",
      },
    ],
    relatedSlugs: [
      "prices/health-insurance-cost-spain-nomad-visa-by-age",
      "blog/digital-nomad-visa-health-insurance-requirements-2026",
      "compare/best-digital-nomad-visa-health-insurance-spain",
      "cities/malaga",
    ],
  },
  {
    slug: "blog/how-much-is-private-health-insurance-spain-digital-nomad-visa",
    title: "How Much Is Private Health Insurance in Spain? (2026 Digital Nomad Visa Prices)",
    metaDescription:
      "How much is private health insurance in Spain for a Digital Nomad Visa in 2026? Age-by-age breakdown (€42–€210+/mo) across Sanitas, Adeslas, ASISA, DKV & Allianz.",
    kicker: "2026 Pricing Q&A · Age Brackets & Best Plans",
    h1: "How Much Is Private Health Insurance in Spain for a Digital Nomad Visa?",
    keyMetricBadge: "€42–€210+/mo · By Age & Insurer",
    directAnswer:
      "Private health insurance in Spain for a Digital Nomad Visa costs €42 to €112 per month for adults aged 18–39, €62 to €139/month for ages 40–49, €88 to €186/month for ages 50–59, and €128 to €210+/month for applicants 60 and older in 2026. ASISA, DKV, Adeslas, Sanitas, and Allianz offer compliant zero-copay DGSFP policies, with Sanitas and DKV ranking best overall for English support.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "How Much Is Private Health Insurance in Spain?",
        href: "/blog/how-much-is-private-health-insurance-spain-digital-nomad-visa/",
      },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "2026 Spain Private Health Insurance Cost Breakdown & Quotes",
    },
    comparisonTable: {
      caption: "2026 Private Health Insurance Cost in Spain by Age Bracket (DGSFP Zero-Copay DNV Plans)",
      headers: [
        "Age Bracket",
        "ASISA Activa Plus",
        "DKV Integral Complet",
        "Adeslas Plena Plus",
        "Sanitas Más Salud",
        "Allianz Salud / Care",
      ],
      rows: [
        {
          cells: [
            "18–29 years",
            "€42 – €49/mo",
            "€47 – €55/mo",
            "€49 – €58/mo",
            "€52 – €62/mo",
            "€78 – €96/mo",
          ],
        },
        {
          cells: [
            "30–39 years",
            "€48 – €56/mo",
            "€54 – €63/mo",
            "€56 – €66/mo",
            "€59 – €71/mo",
            "€88 – €112/mo",
          ],
          highlighted: true,
        },
        {
          cells: [
            "40–49 years",
            "€62 – €73/mo",
            "€68 – €79/mo",
            "€70 – €83/mo",
            "€74 – €89/mo",
            "€112 – €139/mo",
          ],
        },
        {
          cells: [
            "50–59 years",
            "€88 – €104/mo",
            "€95 – €112/mo",
            "€98 – €117/mo",
            "€104 – €125/mo",
            "€148 – €186/mo",
          ],
        },
        {
          cells: [
            "60–64 years",
            "€128 – €149/mo",
            "€136 – €159/mo",
            "€140 – €166/mo",
            "€149 – €176/mo",
            "€205 – €256/mo",
          ],
        },
        {
          cells: [
            "65+ years",
            "€175 – €208/mo",
            "€186 – €222/mo",
            "€194 – €232/mo",
            "€205 – €246/mo",
            "€285 – €352/mo",
          ],
          highlighted: true,
        },
      ],
      footnote:
        "Indicative 2026 monthly rates in EUR for DNV-compliant zero-copayment plans (€0 copay, €0 deductible, unlimited hospitalization, medical repatriation included).",
    },
    sections: [
      {
        heading: "1. What You Actually Pay per Month in Spain (Age 18 to 65+)",
        paragraphs: [
          "If you are searching how much private health insurance costs in Spain, the answer depends heavily on whether you buy a domestic Spanish DGSFP zero-copay plan or an international expat plan. Local Spanish policies cost a fraction of US or international premiums because private hospital fees in Spain are regulated and negotiated directly by insurers.",
          "For most Digital Nomad Visa applicants in their 20s and 30s, full zero-copayment coverage runs between €504 and €852 per year on Spanish domestic insurers, while international-style plans from Allianz sit around €936 to €1,344 per year.",
        ],
        bullets: [
          "Budget leader (ASISA Activa Plus): €42–€49/mo (18–29), €48–€56/mo (30–39), €62–€73/mo (40–49).",
          "Mid-market favorites (DKV Integral Complet & Adeslas Plena Plus): €47–€66/mo under 40; €68–€83/mo in your 40s.",
          "Top bilingual experience (Sanitas Más Salud): €52–€71/mo under 40; €74–€89/mo in your 40s.",
          "Older & senior applicants (50–65+): €88–€186/mo (50–59), €128–€256/mo (60–64), and €175–€352/mo (65+).",
        ],
      },
      {
        heading: "2. Why Visa-Compliant Plans Cost More Than Basic €25/mo Advertised Policies",
        paragraphs: [
          "You may see Spanish insurers advertise health insurance starting around €20–€35/month on comparison portals. Those entry-level tiers cannot be used for Spain's Digital Nomad Visa because they attach per-visit copayments (€6–€20 per appointment) or exclude inpatient hospitalization.",
        ],
        bullets: [
          "Copayment tiers ('con copagos') trigger automatic UGE-CE cure notices (requerimientos) or consulate refusals.",
          "Outpatient-only policies exclude surgery and hospital stays, failing Spain's public SNS equivalence test.",
          "Adding zero-copay + full repatriation + DNV certificate issuance raises the floor to €42/month for young adults.",
        ],
      },
      {
        heading: "3. Which Is the Best Health Insurance for Spain's Digital Nomad Visa?",
        paragraphs: [
          "There is no single best policy for every nomad—the right pick depends on whether you prioritize lowest annual spend, English-speaking hospital portals, or worldwide cover outside Spain.",
        ],
        bullets: [
          "Best overall for UGE-CE speed & English UX: Sanitas Más Salud (DGSFP C-0320) with optional 0-day waiting-period visa package and English mobile booking.",
          "Best value + day-1 emergency & travel add-on: DKV Integral Complet (DGSFP C-0161) at €47–€79/mo under 50.",
          "Largest clinic & hospital footprint nationwide: Adeslas Plena Plus (DGSFP C-0124) with 43,000+ specialists and 1,100+ centers.",
          "Lowest DNV-compliant monthly premium: ASISA Activa Plus (DGSFP C-0087) starting at €42/mo.",
          "Best for frequent global travel & high international limits: Allianz Salud / Care (DGSFP C-0109) starting at €78/mo.",
        ],
      },
      {
        heading: "4. How Province, Annual Payment & Family Size Shift Your Quote",
        paragraphs: [
          "Spanish private insurers price by province of residence as well as age. Madrid and Barcelona sit roughly 8%–14% higher than Valencia, Málaga, or Alicante due to private hospital tariff agreements.",
        ],
        bullets: [
          "Annual upfront billing: Most insurers apply a 4%–7% discount when paying 12 months upfront (often required by consulates anyway).",
          "Couples & families: Adding a spouse and children under one policy unlocks 3% (2 members), 6% (3 members), and 8% (4+ members) multi-member discounts.",
          "Consular tax (IPS/LEA): Spain levies a small statutory Consorcio surcharge (~0.15%–0.8% depending on rider) included in final policy quotes.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much is health insurance in Spain per month for a single 30-year-old nomad?",
        answer:
          "For a 30-to-39-year-old applicant, compliant zero-copay DGSFP health insurance costs €48–€56/month with ASISA, €54–€63/month with DKV, €56–€66/month with Adeslas, €59–€71/month with Sanitas, and €88–€112/month with Allianz.",
      },
      {
        question: "Is private health insurance in Spain cheaper if I pay annually instead of monthly?",
        answer:
          "Yes. Paying 12 months upfront typically saves 4% to 7% across Sanitas, Adeslas, ASISA, and DKV—and satisfies Spanish consulates abroad that require proof of a fully paid annual policy.",
      },
      {
        question: "Why do quotes vary between Madrid, Barcelona, and Málaga?",
        answer:
          "Insurers calculate base rates using regional hospital fee schedules. Madrid and Barcelona usually carry the highest band, whereas Málaga, Valencia, and Alicante tend to be 5%–14% lower for the exact same plan.",
      },
      {
        question: "Are prescription drugs included in those €42–€210+/month private insurance rates?",
        answer:
          "Hospital-administered medications during inpatient admission are covered 100%, while standard outpatient pharmacy prescriptions from private doctors are normally paid out of pocket at Spanish pharmacies (usually €2–€15 per generic box) unless you add a pharmacy reimbursement rider.",
      },
    ],
    relatedSlugs: [
      "prices/health-insurance-cost-spain-nomad-visa-by-age",
      "compare/best-digital-nomad-visa-health-insurance-spain",
      "blog/how-does-health-insurance-work-in-spain-digital-nomads",
      "blog/digital-nomad-visa-health-insurance-requirements-2026",
    ],
  },
  {
    slug: "blog/how-does-health-insurance-work-in-spain-digital-nomads",
    title: "How Does Health Insurance Work in Spain? (Private Cuadro Médico vs. Seguridad Social)",
    metaDescription:
      "Understand how health insurance works in Spain for digital nomads: private cuadro médico, sin copagos, sin carencias, RETA Seguridad Social, and NIE/TIE updates.",
    kicker: "Spain Healthcare Guide · Private vs. Seguridad Social",
    h1: "How Does Health Insurance Work in Spain for Digital Nomads?",
    keyMetricBadge: "Cuadro Médico · Sin Copagos · RETA & NIE/TIE",
    directAnswer:
      "Health insurance in Spain works through two parallel systems: public Seguridad Social—available to digital nomads who register as autónomos in RETA or hold a bilateral A1/SSA certificate—and private cuadro médico networks. Visa applicants buying private cover from Sanitas, DKV, Adeslas, ASISA, or Allianz receive €0-copay, cashless hospital and specialist care, and can bind policies with a passport before updating to a NIE/TIE.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "How Health Insurance Works in Spain",
        href: "/blog/how-does-health-insurance-work-in-spain-digital-nomads/",
      },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "Spain Cuadro Médico & DNV Zero-Copay Insurance Setup",
    },
    howTo: {
      title: "How to Set Up & Use Spanish Health Insurance as a Digital Nomad (5 Steps)",
      totalTimeIso: "P3D",
      steps: [
        {
          name: "Check whether you use private insurance or RETA Seguridad Social",
          text: "Self-employed contractors enrolling in Spain's RETA Social Security regime—or employees with an active bilateral A1/SSA-Spain certificate—qualify for public healthcare. W-2/1099 applicants without a bilateral certificate must hold private DGSFP sin copagos cover.",
          duration: "PT15M",
        },
        {
          name: "Bind your private policy using your passport before receiving a NIE",
          text: "ASISA, DKV, Adeslas, Sanitas, and Allianz issue compliant Digital Nomad Visa policies with just your passport number and overseas or Spanish address.",
          duration: "PT2H",
        },
        {
          name: "Verify 'sin copagos' and 'sin carencias' waiver eligibility",
          text: "Confirm the schedule shows €0 copayments and attach any prior continuous health insurance certificate so 6–8 month waiting periods (carencias) are waived where eligible.",
          duration: "PT24H",
        },
        {
          name: "Book doctors directly inside your insurer's cuadro médico",
          text: "Unlike public GPs, private cuadro médico plans let you open your insurer app, pick an English-speaking dermatologist, cardiologist, or pediatrician directly without a referral, and tap your digital card at reception for €0.",
          duration: "PT10M",
        },
        {
          name: "Register your NIE/TIE and empadronamiento once approved",
          text: "After your DNV approval and TIE fingerprinting in Spain, send your NIE number and Spanish address to your insurer or broker so your policy card and tax/renewal records match your residency card.",
          duration: "PT30M",
        },
      ],
    },
    sections: [
      {
        heading: "1. How Private 'Cuadro Médico' Networks Work Day to Day",
        paragraphs: [
          "Most Spanish private health policies operate as a 'cuadro médico' (closed provider network) rather than pay-and-claim reimbursement. Each insurer contracts directly with thousands of private clinics, diagnostic labs, and hospital groups such as Quirónsalud, HM Hospitales, Vithas, and Hospiten.",
          "When you need an appointment, you do not need to visit a general practitioner first for a referral. You search the insurer's app or directory by specialty and language, book an appointment directly, and present your digital health card at the clinic desk—paying €0 on a 'sin copagos' plan.",
        ],
        bullets: [
          "Direct specialist access: Book OB-GYN, dermatology, orthopedics, or ophthalmology in days rather than months.",
          "Cashless billing: The clinic bills Sanitas, DKV, Adeslas, ASISA, or Allianz directly—no claim forms to upload.",
          "English-speaking doctors: Major hubs (Madrid, Barcelona, Valencia, Málaga, Alicante) offer dedicated international patient desks and tele-medicine in English.",
        ],
      },
      {
        heading: "2. Sin Copagos vs. Seguridad Social (RETA): Key Differences for Nomads",
        paragraphs: [
          "Digital nomads often confuse Spain's public Seguridad Social with private sin copagos insurance because both satisfy UGE-CE residency rules in different legal tracks. Understanding how they work helps you choose the right route—and avoid gaps during your first months in Spain.",
        ],
        bullets: [
          "Seguridad Social (RETA / Bilateral Certificate): Funded via monthly Social Security contributions (minimum RETA quota starts around €80/mo in year 1 under the tarifa plana, rising with net income). Covers 100% of pre-existing conditions and subsidized public pharmacy prescriptions, assigned to your local public Centro de Salud.",
          "Private Sin Copagos (€42–€139/mo under 50): Available immediately with a passport before you have a NIE, TIE, or empadronamiento. Gives fast private rooms and direct specialist booking, though pre-existing conditions are underwritten via a health questionnaire.",
          "Dual setup: Many autónomos who qualify for public healthcare via RETA still keep a €48–€71/mo private policy for fast English-speaking specialists and private hospital rooms.",
        ],
      },
      {
        heading: "3. What 'Sin Copagos' and 'Sin Carencias' Mean on Your Policy",
        paragraphs: [
          "Two Spanish insurance terms decide whether your visa is approved cleanly and how quickly you can use expensive benefits after arriving.",
        ],
        bullets: [
          "Sin copagos (€0 copayments): Every covered GP visit, specialist consult, MRI, blood test, ER trip, and hospitalization carries €0 out-of-pocket cost. UGE-CE strictly requires this.",
          "Sin carencias (no waiting periods): Standard Spanish private policies apply 3–8 month waiting periods for high-tech diagnostics, planned surgery, and childbirth (though accidents and life-threatening ER care are covered from day 1). Sanitas offers a DNV option with 0-day waiting periods, while DKV, Adeslas, and ASISA often waive carencias if you provide a certificate of prior continuous coverage.",
        ],
      },
      {
        heading: "4. Passport First, Then Updating Your NIE, TIE & Empadronamiento",
        paragraphs: [
          "You do not need a Spanish NIE or local bank account to buy compliant health insurance for your initial visa application. Insurers underwrite DNV policies using your passport number and issue a Spanish/English certificate for UGE-CE or your consulate.",
        ],
        bullets: [
          "Step 1 (Before approval): Bind your policy with passport details and confirm the exact start date matches your visa filing.",
          "Step 2 (After arrival): Register on the municipal padrón (empadronamiento) and complete your TIE card biometrics.",
          "Step 3 (Post-TIE update): Email your NIE/TIE copy to update your policy record and link a Spanish IBAN if switching to local direct debit at renewal.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need a NIE or Spanish bank account to buy health insurance in Spain?",
        answer:
          "No. You can bind a DNV-compliant policy with ASISA, DKV, Adeslas, Sanitas, or Allianz using only your passport. Once your TIE card and Spanish IBAN are ready, your insurer updates your profile.",
      },
      {
        question: "How does a cuadro médico plan differ from reimbursement health insurance?",
        answer:
          "In a cuadro médico plan, you visit in-network doctors and hospitals and pay €0 at the desk because the insurer settles the bill directly. Reimbursement plans charge higher premiums so you can visit out-of-network doctors and claim 80%–90% back later.",
      },
      {
        question: "If I register as an autónomo in RETA, do I still need private health insurance?",
        answer:
          "Once your RETA registration and Spanish Social Security enrollment are active, public Seguridad Social satisfies healthcare coverage for autónomo DNV holders. However, many applicants still buy a private policy initially if RETA enrollment happens after filing or if they want rapid English-speaking private hospitals.",
      },
      {
        question: "Can I use my Spanish private health insurance at public hospitals?",
        answer:
          "In a true medical emergency, public hospitals treat anyone, and your insurer can coordinate care or transfer you. For routine appointments, diagnostics, and planned procedures, your private policy covers private cuadro médico clinics and hospitals—not public Centros de Salud.",
      },
    ],
    relatedSlugs: [
      "requirements/no-copayment-waiting-period-dnv-spain",
      "blog/how-much-is-private-health-insurance-spain-digital-nomad-visa",
      "blog/health-insurance-pre-existing-conditions-spain-nomad-visa",
      "compare/best-digital-nomad-visa-health-insurance-spain",
    ],
  },
  {
    slug: "blog/do-i-need-travel-insurance-for-spain-digital-nomad-visa",
    title: "Do I Need Travel Insurance for Spain's Digital Nomad Visa? (Requirements & Wording)",
    metaDescription:
      "Do you need travel insurance for Spain? Find out why Schengen and nomad travel policies fail UGE-CE & consulate checks, plus exact DNV insurance certificate wording.",
    kicker: "Visa Compliance Q&A · Travel vs. Residency Policy",
    h1: "Do I Need Travel Insurance for Spain's Digital Nomad Visa?",
    keyMetricBadge: "No Travel Policies · Exact Certificate Wording",
    directAnswer:
      "You do not need short-term travel insurance for Spain's Digital Nomad Visa, and standard Schengen or nomad travel policies cannot replace residency health insurance. UGE-CE and Spanish consulates reject travel policies with €30,000 caps, deductibles, or missing Spanish DGSFP registration. Instead, applicants must submit a full private policy (€42–€139/month under 50) explicitly certifying zero copayments, unlimited hospitalization, SNS-equivalent coverage, and medical repatriation.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Do I Need Travel Insurance for Spain DNV?",
        href: "/blog/do-i-need-travel-insurance-for-spain-digital-nomad-visa/",
      },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "DNV-Compliant Health Insurance Certificate (Replaces Travel Insurance)",
    },
    comparisonTable: {
      caption: "Schengen Travel Insurance vs. Spain Digital Nomad Visa Health Insurance Requirements (2026)",
      headers: [
        "Requirement Check",
        "Schengen / Nomad Travel Insurance",
        "Required Spain DNV Private Policy",
      ],
      rows: [
        {
          cells: [
            "Legal Purpose",
            "Short-stay tourist visas (<90 days)",
            "Residency under Ley 28/2022 (1–3 years)",
          ],
        },
        {
          cells: [
            "Coverage Limit",
            "€30,000 Schengen minimum or $250k–$1M cap",
            "Unlimited hospitalization & surgical coverage",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Insurer Authorization",
            "Foreign travel underwriter (not DGSFP-licensed)",
            "DGSFP-registered in Spain (C-0087, C-0161, C-0124, C-0320, C-0109)",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Copays & Deductibles",
            "$100–$250 deductible or per-claim excess",
            "Strictly €0 copay (sin copagos) & €0 deductible (sin franquicia)",
          ],
        },
        {
          cells: [
            "Care Scope",
            "Emergency stabilization & trip interruption only",
            "Full Spanish SNS parity (GP, specialists, chronic care, maternity)",
          ],
        },
        {
          cells: [
            "Certificate Wording",
            "Generic 'Schengen €30k medical' letter",
            "Explicit DGSFP code, no copays, no caps, SNS parity & repatriation",
          ],
        },
      ],
      footnote:
        "Tourist visitors from non-visa-exempt countries need €30,000 Schengen travel insurance, whereas Digital Nomad Visa residents must submit full DGSFP zero-copay health insurance.",
    },
    sections: [
      {
        heading: "1. Do You Need Travel Insurance to Visit Spain vs. Live There on a DNV?",
        paragraphs: [
          "Confusion around 'do I need travel insurance for Spain' stems from mixing up short-term tourist entry rules with long-term residency requirements. A 90-day Schengen tourist visa requires €30,000 emergency travel insurance, while a Digital Nomad Visa is a multi-year residence authorization governed by Ley 28/2022.",
          "If you are applying for the Digital Nomad Visa—whether through a Spanish consulate abroad or inside Spain via UGE-CE—you do not need a separate Schengen travel policy on top of compliant Spanish health insurance. Your DGSFP residency policy covers your medical care in Spain from day one.",
        ],
        bullets: [
          "Applying from abroad at a Spanish consulate: Submit a paid 12-month DGSFP zero-copay health policy (no separate Schengen travel policy required).",
          "Applying inside Spain via UGE-CE while on a 90-day tourist stay: Keep optional trip/baggage protection if flying, but upload your full Spanish DGSFP certificate for UGE-CE.",
          "Using SafetyWing, World Nomads, Genki, or AXA Schengen alone: Triggers an immediate 10-day requerimiento or denial.",
        ],
      },
      {
        heading: "2. Why Schengen & Nomad Travel Policies Fail UGE-CE and Consulates",
        paragraphs: [
          "Even expensive international travel medical plans fail Spain's Digital Nomad Visa audit because immigration caseworkers verify four statutory rules line by line.",
        ],
        bullets: [
          "Coverage caps (€30,000, $250,000, or €1,000,000): Spanish law requires unlimited inpatient and outpatient medical coverage comparable to the public Sistema Nacional de Salud.",
          "Deductibles and copayments: Any $250 deductible ('franquicia') or cost-sharing tier violates the zero-barrier healthcare standard.",
          "Emergency-only wording: Travel policies cover acute stabilization and medical evacuation home—not routine GP checkups, cancer screenings, or ongoing treatment inside Spain.",
          "Lack of Spanish DGSFP registration: Caseworkers check that the underwriter is licensed by Spain's Dirección General de Seguros y Fondos de Pensiones (DGSFP).",
        ],
      },
      {
        heading: "3. Exact Certificate Wording Required for Spain Digital Nomad Visa Approval",
        paragraphs: [
          "Do not upload a generic marketing brochure or an unpaid quote ('presupuesto'). Request an official visa compliance certificate ('certificado para visado / residencia') issued by the insurer containing these exact elements:",
        ],
        bullets: [
          "Insurer legal name & DGSFP code (e.g., Sanitas C-0320, DKV C-0161, Adeslas C-0124, ASISA C-0087, or Allianz C-0109).",
          "Full applicant and dependent names, passport/NIE numbers, and active effective dates (12-month term).",
          "Explicit confirmation of 'sin copagos' (€0 copay), 'sin franquicia' (€0 deductible), and 'sin carencias' (or noted standard waivers).",
          "Full benefit parity with Spain's Sistema Nacional de Salud (primary care, specialists, diagnostics, hospitalization, surgery) with no maximum monetary cap.",
          "Explicit inclusion of medical repatriation and repatriation of remains ('repatriación médica y traslado de restos mortales').",
          "Payment confirmation receipt ('recibo de pago') showing active policy status—especially strict at consulates in the US, UK, and Latin America.",
        ],
      },
      {
        heading: "4. How to Replace a Rejected Travel Policy Within 48 Hours",
        paragraphs: [
          "If you already submitted a travel policy and received a 10-business-day UGE-CE 'requerimiento', you can bind a compliant Spanish DGSFP policy immediately without starting over.",
        ],
        bullets: [
          "Choose a DGSFP zero-copay plan (ASISA Activa Plus from €42/mo, DKV Integral Complet from €47/mo, Adeslas Plena Plus from €49/mo, or Sanitas Más Salud from €52/mo).",
          "Complete the medical questionnaire using your passport so underwriting clears in 24–48 hours.",
          "Upload the signed bilingual compliance certificate plus payment proof directly to the UGE-CE Mercurio portal before your 10-day deadline expires.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you use travel insurance for Spain's Digital Nomad Visa if it covers €1,000,000?",
        answer:
          "No. Even a €1,000,000 or $1,000,000 travel policy will usually be rejected because it still has a monetary ceiling, is underwritten as emergency travel insurance rather than full SNS-equivalent healthcare, and normally lacks Spanish DGSFP registration.",
      },
      {
        question: "Do US or UK citizens need Schengen travel insurance before flying to Spain to apply via UGE-CE?",
        answer:
          "US, UK, Canadian, and Australian tourists entering visa-free do not apply for a Schengen tourist sticker, though border officers may ask for proof of medical coverage. Buying your Spanish DGSFP residency policy before your flight satisfies both arrival health protection and your UGE-CE filing.",
      },
      {
        question: "What if I already paid for SafetyWing or Genki and got a UGE-CE requerimiento?",
        answer:
          "Do not appeal using the travel policy. Instead, bind a compliant zero-copay Spanish policy from Sanitas, DKV, Adeslas, or ASISA within 24–48 hours and upload the DGSFP compliance certificate and payment receipt as your cure response.",
      },
      {
        question: "Does my Spanish DNV health policy include travel insurance when I visit other EU countries?",
        answer:
          "Most Spanish DGSFP plans include €12,000–€30,000 in emergency medical assistance abroad for trips up to 60–90 days, while Allianz Salud / Care offers broader international coverage. For non-medical risks like lost luggage or flight cancellations, add an inexpensive standalone travel rider.",
      },
    ],
    relatedSlugs: [
      "blog/travel-insurance-vs-private-health-insurance-spain-dnv",
      "blog/digital-nomad-visa-health-insurance-requirements-2026",
      "requirements/no-copayment-waiting-period-dnv-spain",
      "blog/how-much-is-private-health-insurance-spain-digital-nomad-visa",
    ],
  },
];

export function getPageBySlug(slug: string): NichePageData | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, "");
  return nichePages.find((p) => p.slug === normalized);
}
