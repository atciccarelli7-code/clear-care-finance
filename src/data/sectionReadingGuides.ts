export const DESK_GUIDES = {
  "healthcare-business": {
    heading: "Read a healthcare business through its operating model",
    intro: "A hospital, an insurer and a drugmaker can all report rising revenue while facing very different economic constraints. Start with the source of payment, what the company must deliver, and what it actually retains after costs. Comparing sales alone is not enough.",
    questions: [
      { title: "Who earns the dollar?", detail: "Trace a payment to the appropriate business segment. A patient's bill, an insurer's premium and a drugmaker's realized price are different amounts.", href: "/articles/health-insurance-medical-loss-ratio-profit-margin", label: "Follow $100 of insurance premium" },
      { title: "What changes the cost?", detail: "A staffed hospital bed, a claim and a manufactured prescription all have distinct cost structures. A higher volume of care can raise revenue without improving margins.", href: "/articles/why-hospitals-care-about-length-of-stay", label: "Understand bed capacity and length of stay" },
      { title: "What changes the price?", detail: "Coverage expansion may increase volume while negotiation reduces realized prices. The 2027 Medicare schedule provides a real example; it is not a list of pharmacy copays.", href: "/articles/medicare-negotiated-drug-prices-2027", label: "Look up 2027 negotiated prices" },
    ],
    conclusion: "For a fair comparison, inspect the period, segment, accounting definitions and payer mix. Our analyses distinguish economic mechanisms from investment opinions and use the original filings or government releases.",
  },
  "investing-markets": {
    heading: "A repeatable way to evaluate healthcare earnings",
    intro: "A healthcare investment thesis should survive a check against the underlying filings. Reported growth should be separated into price, volume, acquisitions and changes in accounting scope. Profitability should be evaluated alongside the cost of maintaining and expanding capacity.",
    questions: [
      { title: "Check the denominator", detail: "Consolidated revenue eliminates internal transactions. Adding the revenue of related business segments can produce a misleading margin or price-to-sales comparison.", href: "/articles/illusion-of-pricing-power-health-insurers", label: "Explore the insurer business-model analysis" },
      { title: "Separate claims from profit", detail: "A medical cost ratio does not capture every operating cost, financing expense or other business segment. Use the same definition and period before comparing insurers.", href: "/articles/health-insurance-medical-loss-ratio-profit-margin", label: "Compare current insurer cost ratios" },
      { title: "Examine reinvestment and adoption", detail: "For medical technology, ask whether more devices create more procedures and whether the manufacturer earns recurring revenue after placement.", href: "/sections/innovation-technology", label: "Read the robotic surgery economics example" },
    ],
    conclusion: "A durable business is not automatically an attractive security at any price. Use these checks to understand the economics, then consult the full filings and risk disclosures. CAF does not recommend individual investments here.",
  },
  "healthcare-economics": {
    heading: "Where costs move when a patient's care moves",
    intro: "Healthcare spending is not just a price problem. It is also a capacity, payment and coordination problem. In March 2026, MedPAC reported a 6.5% all-payer operating margin and a negative 12.1% fee-for-service Medicare margin for hospitals in fiscal 2024. Those figures use different payment populations; they cannot be substituted for one another.",
    questions: [
      { title: "Payment versus measured cost", detail: "Hospitals may receive different payments for services from Medicare, other insurers and patients. A single admission or charge is not proof of a hospital-wide profit.", href: "/articles/what-nonprofit-hospital-actually-means", label: "Read the nonprofit hospital margin analysis" },
      { title: "Capacity versus time", detail: "A patient may be clinically ready to leave but unable to move because medication access, transport, equipment or family support is unresolved. The bed and staff still carry costs.", href: "/articles/why-hospitals-become-the-systems-shock-absorber", label: "See why hospitals absorb system delays" },
      { title: "Costs versus who absorbs them", detail: "Moving care out of the hospital may shift work to the household rather than eliminate the work. A sustainable transition must account for who will actually perform it.", href: "/articles/home-with-family-is-not-a-free-care-plan", label: "Read about unpaid caregiver work" },
    ],
    conclusion: "Benchmark the economics with primary-source data, then follow the operational pathway to understand what a policy means in practice.",
    source: { label: "MedPAC, March 2026 Report to Congress, chapter 3", href: "https://www.medpac.gov/document/chapter-3-hospital-inpatient-and-outpatient-services-march-2026-report/" },
  },
  "innovation-technology": {
    heading: "Technology adoption is not the same as economic value",
    intro: "A device manufacturer can benefit from installations, recurring supplies, service or usage. A hospital has a different question: will that technology improve care, capacity or workflow enough to justify its ongoing costs? Our coverage follows both perspectives.",
    questions: [
      { title: "Measure actual use, not just installations", detail: "An expanding installed base is useful evidence of adoption, but procedure volume, replacement cycles and utilization per active system explain what happens after a sale.", href: "#robotic-surgery-note", label: "Read the current Intuitive Surgical case study" },
      { title: "Identify the payment pathway", detail: "Reimbursement and negotiation can determine whether a clinically useful product is affordable and commercially attractive. Markets with similar technology may have different incentives.", href: "/articles/medicare-negotiated-drug-prices-2027", label: "See how Medicare price negotiations affect manufacturers" },
      { title: "Look beyond the equipment budget", detail: "For hospital leaders, staffing, treatment time and discharge capacity are often as relevant as the purchase price. Consider the whole care pathway rather than the device alone.", href: "/articles/why-hospitals-care-about-length-of-stay", label: "Understand the capacity economics" },
    ],
    conclusion: "A useful device must deliver value to patients, clinicians and the organization using it. Manufacturer revenue is one measure, not proof of superior clinical outcomes or a lower total cost of care.",
  },
  "personal-finance": {
    heading: "Start with the healthcare or money decision you need to make",
    intro: "A medical bill, discharge plan and employer benefit election each require different information. Instead of starting with dozens of tools, identify the decision first, then use the relevant CAF guide to understand the rule, estimate the exposure or prepare the next conversation.",
    questions: [
      { title: "A hospital bill arrived", detail: "Find out what the insurer allowed, which provider sent each bill and whether the processed patient responsibility agrees with the amount requested.", href: "/insurance/medical-bill-review-toolkit", label: "Organize bills and explanations of benefits" },
      { title: "Coverage or care is changing", detail: "Before a discharge or insurance transition, clarify which program applies, where care will occur and what support actually needs to be arranged.", href: "/tools/medicare-medicaid-eligibility-check", label: "Explore potential Medicare and Medicaid pathways" },
      { title: "Benefits, pay or retirement are changing", detail: "Compare recurring deductions, employer contributions, vesting and out-of-pocket exposure before choosing an option. Your employer's plan documents control the actual terms.", href: "/healthcare-workers/paycheck-tools", label: "Compare healthcare-worker pay and benefits" },
    ],
    conclusion: "These are educational resources, not individualized coverage decisions or financial advice. Go to your insurer, employer or administering agency to verify the final result.",
  },
} satisfies Record<string, {
  heading: string; intro: string;
  questions: { title: string; detail: string; href: string; label: string }[];
  conclusion: string; source?: { label: string; href: string };
}>;

