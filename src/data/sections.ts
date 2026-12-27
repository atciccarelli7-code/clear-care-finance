export const sections = [
  {
    id: "healthcare-business",
    label: "Healthcare Business",
    description:
      "How hospitals, insurers and drug companies earn revenue, manage costs and compete.",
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
      "How reimbursement, staffing and public spending shape the price and availability of care.",
  },
  {
    id: "innovation-technology",
    label: "Innovation & Technology",
    description:
      "Medical devices, emerging treatments and the economics of adopting new technology.",
  },
  {
    id: "personal-finance",
    label: "Personal Finance & Resources",
    description:
      "Practical guides to benefits, retirement, medical bills, coverage and paying for care after discharge.",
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
    title: "What 1,204 more da Vinci systems tell us about robotic surgery",
    paragraphs: [
      "Intuitive Surgical ended 2025 with about 11,106 da Vinci surgical systems installed, up from 9,902 a year earlier. That is a net increase of about 1,204 systems, or 12.2%. A replacement can produce a sale while leaving the installed count unchanged.",
      "For a hospital deciding whether to add a second robot, the scarce resource might be staffed operating time. If the same team moves the same cases between two rooms, the hospital has more equipment but may perform no additional procedures.",
      "Consider an illustrative hospital with 400 cases a year on one system. Two systems handling 600 cases would lift total volume by half while reducing average cases per system from 400 to 300. If annual fixed costs per machine stayed constant, fixed equipment cost per case would rise by a third.",
      "To evaluate adoption, compare procedure growth with the average active fleet over the same period. For the hospital, ask how many additional cases fit into staffed hours and what happens to outcomes. A year-end equipment count alone answers neither question.",
    ],
    source: "Intuitive Surgical · 2025 Form 10-K, da Vinci installed base",
    url: "https://isrg.intuitive.com/static-files/d01bbc25-f8cf-433b-8ebb-b5afc1926236#page=75",
  },
];
