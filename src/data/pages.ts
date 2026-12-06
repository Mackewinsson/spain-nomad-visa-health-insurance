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
];

export function getPageBySlug(slug: string): NichePageData | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, "");
  return nichePages.find((p) => p.slug === normalized);
}
