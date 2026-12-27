export const sections = [
  {
    id: "healthcare-business",
    label: "Healthcare Business",
    description:
      "Healthcare company analysis: hospital operating margins, insurer medical costs, Medicare drug pricing and the business models behind care.",
  },
  {
    id: "investing-markets",
    label: "Investing & Markets",
    description:
      "Reading healthcare companies’ financial statements for evidence of durable returns, reinvestment and risk.",
  },
  {
    id: "healthcare-economics",
    label: "Healthcare Economics",
    description:
      "Healthcare economics explained: Medicare reimbursement, hospital margins, staffing, length of stay and costs shifted to families.",
  },
  {
    id: "innovation-technology",
    label: "Innovation & Technology",
    description:
      "Medical technology business and adoption economics: surgical robotics, utilization, recurring revenue, reimbursement and hospital capacity.",
  },
  {
    id: "personal-finance",
    label: "Personal Finance & Resources",
    description:
      "Practical RN-led medical bill, Medicare, discharge and healthcare-worker money guides, calculators and benefits decisions.",
  },
] as const;

const business = new Set([
  "medicare-negotiated-drug-prices-2027",
  "health-insurance-medical-loss-ratio-profit-margin",
  "what-nonprofit-hospital-actually-means",
  "why-hospitals-care-about-length-of-stay",
  "patient-in-the-bed-and-patient-in-the-chart",
  "what-happens-while-hospital-is-waiting-on-insurance",
]);
const economics = new Set([
  "why-hospitals-become-the-systems-shock-absorber",
  "20-dollar-tylenol-hospital-prices",
  "home-with-family-is-not-a-free-care-plan",
  "why-just-send-them-to-rehab-is-not-simple",
  "what-medicare-advantage-looks-like-from-hospital-side",
  "from-the-bedside-long-term-care-medicaid-hospital-delay",
  "medically-ready-is-not-the-same-as-ready-for-home",
]);
export const sectionFor = (slug: string) =>
  slug === "illusion-of-pricing-power-health-insurers" ? sections[1] : business.has(slug)
    ? sections[0]
    : economics.has(slug)
      ? sections[2]
      : sections[4];

export const resources = [
  [
    "Medicare & Medicaid screening",
    "/tools/medicare-medicaid-eligibility-check",
  ],
  ["Visit cost calculator", "/tools/health-insurance-visit-cost-calculator"],
  ["Healthcare worker paycheck guide", "/healthcare-workers/paycheck-tools"],
  ["Hospital financial assistance", "/medical-bills/financial-assistance"],
  [
    "Healthcare worker benefits",
    "/products/healthcare-worker-benefits-decision-system",
  ],
] as const;

export const notes = [
  {
    section: sections[1],
    published: "December 18, 2026",
    title:
      "Why $168 billion disappears when UnitedHealth adds up its businesses",
    paragraphs: [
      "UnitedHealthcare reported $344.903 billion in 2025 revenue and Optum reported $270.620 billion. Add them and you get $615.523 billion. UnitedHealth Group’s consolidated revenue came to $447.567 billion. The difference is a clue to how the company works.",
      "Optum booked $167.956 billion from affiliated customers after eliminations within Optum. A service sold to another part of the group can generate revenue for one division and a cost for another. Counting that sale again at the parent would overstate what the group brought in. The consolidation removes the same amount from revenue and operating costs.",
      "That leaves operating earnings unchanged at $18.964 billion. Divide by consolidated revenue and the operating margin is 4.24%. Using the unadjusted sum would give 3.08%. Even a simple comparison with a stand-alone insurer can go wrong before the analyst gets to valuation.",
      "To test whether Optum is winning more business outside the group, track its $100.917 billion in unaffiliated customer revenue separately. Growth in internal sales alone cannot establish pricing power with outside buyers.",
    ],
    source: "UnitedHealth Group · FY 2025 segment table, amounts in millions",
    url: "https://www.sec.gov/Archives/edgar/data/731766/000073176626000062/R44.htm",
  },
  {
    section: sections[3],
    published: "December 27, 2026",
    title: "Intuitive Surgical Q3 2026: Why robotic surgery revenue grows beyond system sales",
    paragraphs: [
      "Intuitive Surgical reported 12,094 installed da Vinci systems at September 30, 2026, compared with 10,763 one year earlier. Its da Vinci procedures rose about 14% year over year in the third quarter. These are different measures: the installed base is a point-in-time count, while procedures measure activity over a period. Comparing them directly cannot establish exact average utilization.",
      "Instruments and accessories accounted for $1.80 billion of quarterly revenue, about 59% of the reported $3.05 billion total. Systems revenue was $769 million. The commercial model extends beyond a machine placement: instruments, service and leases can generate subsequent revenue. Of 546 quarterly da Vinci placements, 291 were operating leases, including 160 under usage-based arrangements.",
      "A hospital has a different calculation. Consider a hypothetical hospital completing 400 cases annually on one system. With two systems and 600 total cases, volume rises by half but cases per machine fall to 300. If each machine has the same annual fixed cost, fixed equipment cost per procedure rises by one-third. This is illustrative, not an Intuitive or hospital cost estimate.",
      "Total company revenue rose 22% in the quarter, while GAAP net income declined to $523 million from $704 million. Intuitive recorded a $450 million pretax charge related to a proposed antitrust litigation settlement; the October release said court approval was still required. Adjusted net income was $1.05 billion. Growth alone does not tell us what remains after expenses and unusual charges.",
      "Compare subsequent procedure growth with the average active fleet, replacement activity, lease mix and instrument sales. For the purchasing hospital, compare incremental cases within actually staffed operating-room hours and clinical outcomes. More devices or manufacturer revenue is not itself proof of lower care costs or better outcomes."
    ],
    source: "Intuitive Surgical · Q3 2026 earnings release (October 20, 2026)",
    url: "https://isrg.intuitive.com/news-releases/news-release-details/intuitive-announces-third-quarter-earnings-6",
  },
];
