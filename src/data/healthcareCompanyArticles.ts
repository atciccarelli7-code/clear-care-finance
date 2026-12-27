import type { Article } from "./articles";

export const DRUG_PRICE_SLUG = "medicare-negotiated-drug-prices-2027";
export const INSURER_RATIO_SLUG = "health-insurance-medical-loss-ratio-profit-margin";
export const CAF_RESEARCH_AUTHOR = "CAF Research";
export const CMS_PRICE_SOURCE = "https://www.cms.gov/files/document/fact-sheet-negotiated-prices-ipay-2027.pdf#page=2";

// CMS's published 30-day-equivalent figures, not package-specific or patient prices.
export const negotiatedDrugs = [
  ["Ozempic; Rybelsus; Wegovy", "Novo Nordisk", 959, 274, 71],
  ["Trelegy Ellipta", "GSK", 654, 175, 73],
  ["Xtandi", "Astellas", 13480, 7004, 48],
  ["Pomalyst", "Bristol Myers Squibb", 21744, 8650, 60],
  ["Ofev", "Boehringer Ingelheim", 12622, 6350, 50],
  ["Ibrance", "Pfizer", 15741, 7871, 50],
  ["Linzess", "AbbVie", 539, 136, 75],
  ["Calquence", "AstraZeneca", 14228, 8600, 40],
  ["Austedo; Austedo XR", "Teva", 6623, 4093, 38],
  ["Breo Ellipta", "GSK", 397, 67, 83],
  ["Xifaxan", "Salix", 2696, 1000, 63],
  ["Vraylar", "AbbVie", 1376, 770, 44],
  ["Tradjenta", "Boehringer Ingelheim", 488, 78, 84],
  ["Janumet; Janumet XR", "Merck", 526, 80, 85],
  ["Otezla; Otezla XR", "Amgen", 4722, 1650, 65],
] as const;

export const insurerRatios = [
  { name: "UnitedHealth Group", metric: "Medical care ratio", scope: "Reported group ratio", ratio: 88.4, previous: 89.9 },
  { name: "CVS Health / Aetna", metric: "Medical benefit ratio", scope: "Health Care Benefits segment", ratio: 91.3, previous: 92.8 },
  { name: "Humana", metric: "GAAP benefit ratio", scope: "Insurance segment", ratio: 93.7, previous: null },
  { name: "Cigna Healthcare", metric: "Medical care ratio", scope: "Cigna Healthcare segment", ratio: 85.0, previous: 84.8 },
] as const;

export function premiumIllustration(ratio: number, admin: number) {
  // Values represent dollars per fictional $100 of premium, not any insurer's accounts.
  const medical = Math.round(ratio * 10) / 10;
  const operatingExpense = Math.round(admin * 10) / 10;
  return { medical, operatingExpense, remainder: Math.round((100 - medical - operatingExpense) * 10) / 10 };
}

export const HEALTHCARE_COMPANY_ARTICLES: Article[] = [
  {
    slug: DRUG_PRICE_SLUG,
    title: "Medicare's 2027 Negotiated Drug Prices: Ozempic, Trelegy and All 15 Drugs",
    description: "Look up Medicare's 2027 negotiated prices for 15 drug groups, including Ozempic, Wegovy and Trelegy. Understand pharmacy costs, the $2,400 Part D cap and drugmaker revenue.",
    category: "Healthcare Business",
    readTime: "8 min read",
    promise: "See the January 2027 negotiated prices and why a lower Medicare price is not necessarily your pharmacy copay.",
    audience: "Medicare beneficiaries, caregivers, clinical teams and readers following pharmaceutical economics.",
    author: CAF_RESEARCH_AUTHOR,
    reviewer: "AI-assisted analysis of CMS publications and company earnings releases; no founder-authored clinical observation or separate professional review is claimed.",
    publishedAt: "2026-12-27", lastReviewedAt: "2026-12-27", nextReviewAt: "2027-03-01", rulesEffectiveAt: "2027-01-01", timeSensitive: true,
    reviewScope: "CMS 2027 negotiated prices and Part D benefit parameters, December 2026 drug-list update, GLP-1 Bridge terms and third-quarter 2026 public company results.",
    summary: "Starting January 1, 2027, Medicare-negotiated prices take effect for a second group of selected Part D drugs. CMS reports a 30-day-equivalent price of $274 for the selected semaglutide drug group and $175 for Trelegy Ellipta. These are not guaranteed prices at the pharmacy counter. The plan, covered indication, drug presentation and cost-sharing stage matter.",
    body: ["A Medicare-negotiated drug price is a price in the payment system, not a universal retail price.", "In 2027 the Part D standard deductible rises to $700 and the annual out-of-pocket threshold to $2,400.", "Drugmaker financial performance depends on both realized prices and volume, so comparisons with historic list prices alone can mislead."],
    editorialSections: [
      {title: "What changes on January 1, 2027?", paragraphs: [
        "The second cycle of Medicare's drug price negotiation program covers 15 selected Part D drug groups. CMS reports that about 5.3 million Part D beneficiaries received one or more of those drugs in 2024; their prescriptions accounted for $42.5 billion in gross covered drug spending. The negotiated prices apply beginning January 1, 2027.",
        "CMS estimates that applying the negotiated prices to 2024 spending would have reduced net spending by about $12 billion before accounting for the former coverage-gap discount program, or about $8.5 billion including it. Its projected reduction in beneficiary out-of-pocket costs in 2027 under the defined standard benefit is $685 million. These are modeled system-level estimates, not savings already achieved or savings for a particular person.",
        "The searchable table below compares CMS's published 2027 maximum fair prices for a 30-day-equivalent supply with its own historical 2024 list-price benchmark. Actual dosage, package, strength and covered use can change the relevant amount. CMS maintains a separate product-code file, most recently updated December 21, 2026."
      ]},
      {title: "Why Trelegy at $175 does not mean everyone pays $175", paragraphs: [
        "Trelegy Ellipta illustrates how Medicare drug affordability works. The $175 benchmark is much lower than CMS's 2024 $654 list-price comparison. But at the pharmacy there are several different numbers: the price recognized by the benefit, the amount credited toward a deductible, and the patient's copay or coinsurance. A plan may have a lower deductible or different tier cost sharing than the standard design.",
        "CMS's final 2027 defined standard benefit specifies a $700 annual deductible (up from $615 in 2026), 25% cost sharing in the initial coverage phase, and a $2,400 annual out-of-pocket threshold (up from $2,100). Once eligible spending reaches the threshold, covered Part D drugs have no further beneficiary cost sharing for the calendar year. Premiums and noncovered drugs are not included in that protection.",
        "For illustration only, 25% of $175 is $43.75. That could describe coinsurance on a hypothetical $175 covered price after the deductible, but it is not a quote for Trelegy, a guarantee of formulary coverage or an estimate for a particular patient. Ask the plan or pharmacy to run the actual prescription under your 2027 coverage."
      ]},
      {title: "Ozempic and Wegovy: two separate Medicare mechanisms", paragraphs: [
        "CMS groups Ozempic, Rybelsus and Wegovy together for its $274 30-day-equivalent negotiating benchmark. Its fact sheet also shows that the per-package amount can differ by presentation. This negotiation does not by itself give everyone Medicare coverage for weight management.",
        "CMS separately extended its Medicare GLP-1 Bridge demonstration through December 31, 2027. Eligible beneficiaries can obtain certain drugs under the Bridge at a $50 copay if they meet its requirements. CMS says the Bridge is outside the usual Part D coverage and payment flow: the Part D deductible does not apply, the $50 does not count toward true out-of-pocket Part D costs, and the low-income subsidy does not apply to the Bridge copay.",
        "The Bridge and the negotiated-price program are not interchangeable. Eligibility, the qualifying drug and formulation and the prescriber's authorization still need to be checked with the applicable program. Do not change or skip a medication based on a published national price."
      ]},
      {title: "What lower realized prices mean for Novo Nordisk and Eli Lilly", paragraphs: [
        "A drug manufacturer can grow despite lower revenue per unit if enough additional units are sold. Eli Lilly's October third-quarter 2026 release reported worldwide revenue of $24.4 billion, up 39% year over year. It attributed the change to volume growth of 53%, partially offset by a 15% decline in realized prices. Mounjaro generated $10.7 billion and Zepbound $5.35 billion in quarterly worldwide revenue. Those figures are company revenue, not Medicare spending or retail prescription prices.",
        "Novo Nordisk's November 2026 release reported third-quarter sales of DKK 79.2 billion, up 4% at constant exchange rates, and adjusted operating profit of DKK 31.7 billion. Reported operating profit fell 9% at constant exchange rates, reflecting sizable impairment charges. The company reported growth across its GLP-1 business and revised its adjusted full-year outlook. The reported-versus-adjusted difference is a reminder not to equate product demand with profit.",
        "This creates a commercial tradeoff: broader coverage can increase the pool of patients who obtain treatment, while negotiated payment rates and competition can pressure the realized price. A 71% reduction relative to a historical list price is not necessarily a 71% reduction in a manufacturer's net revenue. Rebates, product mix, geography, volume and terms of different programs make that comparison unreliable.",
        "For the next financial releases, the useful questions are whether volumes increase as access expands, whether net realized prices continue declining, and whether operating cash flow and margins follow. These are analytical questions, not predictions about stock returns."
      ]},
      {title: "What to check before filling a prescription in 2027", paragraphs: [
        "If you take one of the selected medications, check the exact name, strength and formulation against your plan's 2027 formulary. Ask what cost sharing applies before and after any deductible, whether the pharmacy is preferred, whether authorization is required, and whether the cost is counted toward the annual Part D threshold. For GLP-1 Bridge access, check the separate official eligibility process.",
        "The pharmacist or plan can provide a patient-specific price. If it is unaffordable, contact the prescriber and pharmacist about covered alternatives or official assistance programs; never substitute or stop a prescribed drug on price alone. Retail cash prices, employer coverage, Medicaid and other programs may operate under different rules."
      ], keyPoints: ["Compare the exact prescription through Medicare Plan Finder or your plan's pharmacy tool.", "Ask whether the cost is subject to your deductible, a tier copay or coinsurance.", "Check eligibility for Extra Help and other official assistance separately."]}
    ],
    takeaway: "Use the CMS table to understand the new negotiated benchmark. Use your plan and pharmacy to establish your actual price; the two numbers are not the same.",
    sources: [
      {name:"CMS",pageTitle:"2027 negotiated prices and historical spending",url:CMS_PRICE_SOURCE,note:"Table of selected drugs, 30-day equivalents, list-price comparison, enrollment and modeled savings."},
      {name:"CMS",pageTitle:"Selected drugs and negotiated prices (December 21, 2026 update)",url:"https://www.cms.gov/initiatives/medicare-prescription-drug-affordability/overview/medicare-drug-price-negotiation-program/selected-drugs-negotiated-prices",note:"Controlling product-code files and subsequent updates."},
      {name:"CMS",pageTitle:"2027 rate announcement, Table V-6",url:"https://www.cms.gov/files/document/2027-announcement.pdf#page=99",note:"Defined standard Part D deductible and out-of-pocket threshold."},
      {name:"CMS",pageTitle:"Medicare GLP-1 Bridge",url:"https://www.cms.gov/medicare/coverage/prescription-drug-coverage/medicare-glp-1-bridge",note:"Extension, eligibility, copay and Part D accounting boundary."},
      {name:"Eli Lilly",pageTitle:"Third-quarter 2026 results (October 29)",url:"https://investor.lilly.com/node/55191",note:"Company revenue, volume, realized price changes and product revenue."},
      {name:"Novo Nordisk",pageTitle:"Third-quarter 2026 financial report (November 4)",url:"https://www.novonordisk.com/content/nncorp/global/en/news-and-media/news-and-ir-materials/news-details.html?id=919765",note:"Sales, reported and adjusted operating profit, and constant exchange-rate growth."},
      {name:"Medicare",pageTitle:"Compare Medicare health and drug plans",url:"https://www.medicare.gov/plan-compare/",note:"Verify exact covered prescription and plan-specific cost."}
    ],
  },
  {
    slug: INSURER_RATIO_SLUG,
    title: "How Much Do Health Insurance Companies Keep? Medical Loss Ratios vs. Profit",
    description: "Compare Q3 2026 medical cost ratios for UnitedHealth, Humana, Aetna and Cigna, and see why the remaining premium dollars are not pure profit.",
    category: "Healthcare Business", readTime: "7 min read",
    promise: "Follow $100 of premium through medical claims, operating costs and the insurer's residual using current earnings data.",
    audience: "People trying to understand insurance premiums, healthcare workers and readers of insurer financial statements.",
    author: CAF_RESEARCH_AUTHOR,
    reviewer: "AI-assisted analysis of reported company financial data and CMS guidance; no separate credentialed professional review is claimed.",
    publishedAt: "2026-12-27", lastReviewedAt: "2026-12-27", nextReviewAt: "2027-03-01", timeSensitive: true,
    reviewScope: "Third-quarter 2026 earnings releases, reported medical-cost definitions, regulatory MLR distinction and modeled premium arithmetic; revisit after full-year 2026 results.",
    summary: "UnitedHealth reported a quarterly medical care ratio of 88.4%, CVS Health's Health Care Benefits segment 91.3%, Humana's Insurance segment 93.7%, and Cigna Healthcare 85.0%. These are different company-reported measurements, not directly comparable profit margins. The balance is not all profit: it must fund operating expenses and other obligations.",
    body: ["A reported medical cost ratio describes the share of relevant premium revenue consumed by medical costs.", "Its complement is not net profit or evidence of a particular denial.", "A hypothetical premium model shows how a small change in claim costs can materially affect residual earnings."],
    editorialSections: [
      {title:"What do medical loss ratio and medical care ratio mean?",paragraphs:[
        "Suppose a health plan receives $100 in premium revenue and incurs $88 of medical costs. Its simple medical cost ratio is 88%. The remaining $12 is not a windfall: it must also support operating costs, which can include administering claims, provider contracting, enrollment, customer service and other activities. The amount ultimately reflected in the company's net income depends on many additional items.",
        "The regulatory medical loss ratio (MLR) and the financial ratios in an earnings release are not identical. Under federal Affordable Care Act rules, applicable health insurance issuers generally must spend at least 80% of premium revenue in individual and small-group markets, or 85% in the large-group market, on specified medical care and quality-improvement activities or pay rebates. Regulatory calculations have prescribed definitions, adjustments and aggregation rules; CMS publishes data by issuer, state and market, not by individual policy.",
        "A quarterly earnings ratio may use a company's own definitions and mixes of fully insured business, government programs and other arrangements. Neither figure establishes what happened to your claim."
      ]},
      {title:"What the largest insurers reported in Q3 2026",paragraphs:[
        "UnitedHealth Group's October report showed medical care ratio falling from 89.9% in Q3 2025 to 88.4% in Q3 2026. Group revenue modestly declined to $112.7 billion, but operating earnings rose from $4.3 billion to $6.6 billion. UnitedHealthcare itself recorded a 3.3% operating margin; the parent group reported a 3.6% net margin. That is a direct example of the distinction between the medical-cost measure and profit.",
        "CVS's Health Care Benefits segment reported a 91.3% medical benefit ratio versus 92.8% a year earlier. Its adjusted operating income was $912 million on $36.855 billion of segment revenue, an illustrative ratio of about 2.5% using those two reported figures. This is adjusted segment income divided by segment revenue, not GAAP corporate net margin.",
        "Humana's Insurance segment reported a 93.7% GAAP benefit ratio, while consolidated adjusted earnings were a loss of $0.70 per share. Cigna Healthcare reported an 85.0% MCR versus 84.8% a year earlier, alongside a 10.2% adjusted pre-tax segment margin. These are not ranks of management quality: Cigna's business mix, Humana's Medicare exposure and UnitedHealth's broad service businesses make a simple comparison misleading.",
        "The comparison below retains the names and scopes of the metrics reported by each company. It is a contemporary snapshot, not a standardized regulatory MLR analysis."
      ]},
      {title:"Why a percentage point matters",paragraphs:[
        "A movement from 88% to 89% means $1 more medical cost on each $100 of premium, holding premiums fixed. If the other operating costs are $10, the illustration moves from $2 of operating residual to $1, a 50% decline. It takes only a small change in the medical-cost share to change a thin residual dramatically. Try different assumptions in the $100 model below.",
        "The model deliberately excludes investment income, tax, financing, reserve adjustments, reinsurance and other lines. Real companies earn and recognize revenue from businesses outside insured medical benefits, including administrative services, pharmacy and care delivery. Corporate profit cannot be inferred by subtracting a medical-cost ratio from 100%.",
        "Conversely, a falling ratio does not prove that patients are better off or that every provider is being paid less. Improved risk selection, premium increases, favorable reserve development, care utilization, changing enrollment and payment rates can all change reported financial outcomes. A particular prior authorization or denial needs its own review."
      ]},
      {title:"What this means for hospitals, employers and patients",paragraphs:[
        "Medical-cost containment creates incentives for insurers to negotiate network contracts and manage utilization. A hospital may face lower reimbursement on some services or additional administrative steps, even while its staff and operating costs increase. The provider's financial pressure and the insurer's profitability are connected, but not symmetric: a hospital does not receive every dollar of a premium.",
        "When comparing coverage, use the actual provider network, benefits, prescription terms and appeals process rather than the insurer's aggregate financial ratio. Employers and consumers should distinguish fully insured arrangements from employer-funded plans with an administrator. The risk-bearing party and accounting treatment can differ.",
        "For financial statement readers, the next step is to compare each business with its own prior period, reconcile reported and adjusted earnings, understand reserve development and examine segment profitability. The best question is not which company has the lowest ratio; it is what caused the change, and what it means for service, cost and sustainable operating results."
      ],keyPoints:["Use CMS's official MLR reports to check issuer-level regulatory data; do not infer an individual rebate from an earnings release.","If a claim or authorization is disputed, request the reason and applicable plan criteria, then use the plan's review process."]}
    ],
    takeaway:"Medical cost ratios describe only one part of insurer economics. Separate the claims share, operating expenses and actual profit before drawing conclusions about the business or patient coverage.",
    sources:[
      {name:"CMS",pageTitle:"Medical Loss Ratio",url:"https://www.cms.gov/marketplace/private-health-insurance/medical-loss-ratio",note:"Regulatory medical spending and rebate standards."},
      {name:"CMS",pageTitle:"Medical Loss Ratio Search Tool",url:"https://www.cms.gov/cciio/mlr",note:"Official aggregation by issuer, market and state."},
      {name:"UnitedHealth Group / SEC",pageTitle:"Third-quarter 2026 financial results",url:"https://www.sec.gov/Archives/edgar/data/731766/000073176626000255/earningsrelease3q26unh.htm",note:"Group medical care ratio, operating earnings and net margin; UnitedHealthcare segment operating margin."},
      {name:"CVS Health",pageTitle:"Third-quarter 2026 financial results",url:"https://investors.cvshealth.com/news/news-details/2026/CVS-HEALTH-CORPORATION-REPORTS-THIRD-QUARTER-2026-RESULTS-AND-RAISES-FULL-YEAR-2026-GUIDANCE/default.aspx",note:"Health Care Benefits MBR and adjusted operating income."},
      {name:"Humana / SEC",pageTitle:"Third-quarter 2026 results",url:"https://www.sec.gov/Archives/edgar/data/49071/000004907126000064/hum-2026q3xex99x1briefxsep.htm",note:"Insurance GAAP benefit ratio and consolidated adjusted earnings."},
      {name:"The Cigna Group",pageTitle:"Third-quarter 2026 results",url:"https://newsroom.thecignagroup.com/2026-11-05-The-Cigna-Group-Reports-Strong-Third-Quarter-2026-Results,-Raises-2026-Outlook",note:"Cigna Healthcare medical care ratio and adjusted pre-tax segment margin."}
    ]
  }
];
