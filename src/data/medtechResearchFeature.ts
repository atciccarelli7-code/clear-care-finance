import type { EditorialFeature } from "./articles";

export const MEDTECH_RESEARCH_FEATURE: EditorialFeature = {
  "disclosures": "This feature uses publicly available data and AI-assisted research and drafting under the founder’s editorial direction. No private patient, employer or contract information is used. Company-specific financial interests and compensation for coverage have not yet been confirmed.",
  "blocks": [
    {
      "kind": "paragraph",
      "text": "One of the reasons I find medical technology such an interesting industry to invest in is also one of the reasons I find it so difficult. The companies are developing products that physicians, nurses and patients genuinely need. But the people who use those products are not always the people who pay for them, and the people paying for them do not necessarily reimburse the additional cost of choosing a better device."
    },
    {
      "kind": "paragraph",
      "text": "Working in healthcare, I have come to appreciate that a hospital has a financial system running alongside its clinical one. The equipment may be excellent, but that alone does not mean the hospital can afford to use it everywhere or that the manufacturer can earn an attractive return on the money it invested to develop it. That distinction is what I wanted to investigate."
    },
    {
      "kind": "paragraph",
      "text": "My initial impression was that cardiovascular and surgical technology would make better investments than respiratory devices, and that imaging would fall somewhere in between. Rather than treating all medical device stocks as interchangeable, CAF assembled a historical sample of 64 public companies across 19 categories, including a few adjacent businesses for comparison. The evidence changed my view. It is difficult to make money simply by investing in medtech, but some of the individual business models inside it are remarkably attractive."
    },
    {
      "kind": "heading",
      "text": "Medical technology has not been one good investment"
    },
    {
      "kind": "paragraph",
      "text": "The most revealing comparison is not one medical-device stock versus another. It is what an investor could have earned by owning a broad-market fund instead."
    },
    {
      "kind": "table",
      "headers": [
        "Calendar period",
        "Companies",
        "Buy & hold CAGR",
        "Annually rebalanced CAGR",
        "Median stock CAGR",
        "IHI CAGR",
        "SPY CAGR"
      ],
      "rows": [
        [
          "2016–2025",
          "39",
          "12.59%",
          "16.59%",
          "12.46%",
          "12.2%",
          "14.7%"
        ],
        [
          "2019–2025",
          "56",
          "8.46%",
          "8.57%",
          "5.99%",
          "9.8%",
          "17.2%"
        ],
        [
          "2021–2025",
          "62",
          "0.46%",
          "−1.16%",
          "−2.99%",
          "3.1%",
          "14.3%"
        ]
      ]
    },
    {
      "kind": "paragraph",
      "text": "Source: CAF exploratory calculations from [FinanceCharts historical total-return series](https://www.financecharts.com/etfs/SPY/performance), issuer filings and the [iShares U.S. Medical Devices ETF](https://www.blackrock.com/us/individual/products/239516/ishares-u-s-medical-devices-etf-ihi). IHI represents a device-equity ETF and SPY an investable S&P 500 proxy. These are annualized total returns through December 31, 2025, not annual averages or current quotes. The three windows have different eligible companies; they are not a controlled time-series comparison."
    },
    {
      "kind": "paragraph",
      "text": "Of the 56 companies with a full seven-year history, just seven beat SPY and 23 beat IHI; 36 had a positive return. Over five years, five of 62 beat SPY, 20 beat IHI and 23 were positive. Over ten years, 13 of 39 beat SPY and 20 beat IHI. The ten-year annually rebalanced basket did outperform SPY, even while the buy-and-hold basket lagged. How one constructs the portfolio changes the answer."
    },
    {
      "kind": "paragraph",
      "text": "Put another way, $10,000 growing at the seven-year buy-and-hold sample's 8.46% annual rate would have become about $17,656, compared with about $30,343 at SPY's 17.18% rate. That is a substantial opportunity cost, particularly for someone trying to compound wealth over decades. This is a retrospective illustration, not an actual fund or a prediction."
    },
    {
      "kind": "heading",
      "text": "What happens when we separate the devices?"
    },
    {
      "kind": "table",
      "headers": [
        "Research category",
        "Sample n",
        "10-year CAGR (n)",
        "7-year CAGR (n)",
        "7-year rebalanced",
        "7-year median",
        "5-year CAGR (n)",
        "5-year rebalanced"
      ],
      "rows": [
        [
          "Respiratory / sleep",
          "4",
          "12.1% (3)",
          "8.6% (4)",
          "5.1%",
          "12.1%",
          "−7.5% (4)",
          "−7.8%"
        ],
        [
          "Surgical robotics / instruments",
          "3",
          "17.9% (2)",
          "11.3% (2)",
          "9.0%",
          "7.2%",
          "4.2% (2)",
          "0.5%"
        ],
        [
          "Orthopedics / spine",
          "7",
          "13.5% (4)",
          "12.9% (7)",
          "8.4%",
          "0.5%",
          "−1.2% (7)",
          "−0.2%"
        ],
        [
          "Cardiovascular / vascular",
          "7",
          "14.9% (5)",
          "12.6% (7)",
          "16.8%",
          "14.3%",
          "8.5% (7)",
          "9.4%"
        ],
        [
          "Imaging proxies",
          "5",
          "3.4% (1)",
          "−0.7% (3)",
          "0.9%",
          "−1.0%",
          "−9.4% (4)",
          "−10.5%"
        ],
        [
          "Diabetes",
          "3",
          "13.8% (3)",
          "11.4% (3)",
          "11.6%",
          "12.0%",
          "−7.2% (3)",
          "−6.1%"
        ],
        [
          "Ophthalmology / vision",
          "4",
          "13.1% (3)",
          "4.3% (3)",
          "7.4%",
          "3.7%",
          "−0.4% (4)",
          "0.2%"
        ],
        [
          "Dental",
          "3",
          "9.0% (1)",
          "−4.1% (1)",
          "−4.1%",
          "−4.1%",
          "−17.0% (3)",
          "−16.3%"
        ],
        [
          "Hospital infusion / access / supplies",
          "4",
          "2.4% (1)",
          "−6.9% (4)",
          "−6.2%",
          "−8.1%",
          "−12.1% (4)",
          "−12.4%"
        ],
        [
          "Specialty monitoring",
          "2",
          "14.3% (1)",
          "15.7% (2)",
          "17.2%",
          "13.1%",
          "20.8% (2)",
          "13.3%"
        ],
        [
          "Dialysis",
          "2",
          "−3.6% (1)",
          "−2.1% (1)",
          "−2.1%",
          "−2.1%",
          "−20.0% (2)",
          "−32.3%"
        ],
        [
          "Sterilization",
          "1",
          "—",
          "14.2% (1)",
          "14.2%",
          "14.2%",
          "7.0% (1)",
          "7.0%"
        ],
        [
          "Blood management",
          "1",
          "—",
          "−3.1% (1)",
          "−3.1%",
          "−3.1%",
          "−7.6% (1)",
          "−7.6%"
        ],
        [
          "Transplant",
          "1",
          "—",
          "—",
          "—",
          "—",
          "43.6% (1)",
          "43.6%"
        ],
        [
          "Cardiopulmonary / neuromodulation",
          "1",
          "0.4% (1)",
          "−5.5% (1)",
          "−5.5%",
          "−5.5%",
          "−1.5% (1)",
          "−1.5%"
        ],
        [
          "Human diagnostics",
          "4",
          "0.1% (2)",
          "−0.3% (4)",
          "−1.0%",
          "−1.7%",
          "−10.7% (4)",
          "−12.9%"
        ],
        [
          "Life sciences tools (adjacent)",
          "9",
          "12.3% (8)",
          "9.9% (9)",
          "9.3%",
          "10.5%",
          "−0.6% (9)",
          "−1.2%"
        ],
        [
          "Veterinary diagnostics (adjacent)",
          "1",
          "25.0% (1)",
          "20.3% (1)",
          "20.3%",
          "20.3%",
          "6.2% (1)",
          "6.2%"
        ],
        [
          "Diversified medtech",
          "2",
          "9.6% (2)",
          "7.1% (2)",
          "7.2%",
          "6.8%",
          "2.0% (2)",
          "2.2%"
        ]
      ]
    },
    {
      "kind": "paragraph",
      "text": "Returns shown as equal initial dollar buy-and-hold CAGRs unless labeled otherwise. Parentheses are the number with complete history in that period; sample n includes newer and incomplete histories. A single-company row is just that company's return, not a subsector index. The adjacent categories are intentionally included for comparison, not pure medical device investments. Full company-level data and source URLs are downloadable below."
    },
    {
      "kind": "paragraph",
      "text": "The cardiovascular group makes the strongest multi-company case in this sample across the seven- and five-year periods. The broad surgical category is less impressive than I anticipated, and the respiratory category is not universally poor. Imaging proxies were weaker than I anticipated. These observations are a starting point for analyzing the businesses, not proof that a particular type of device will outperform in the future."
    },
    {
      "kind": "heading",
      "text": "Why the hospital's reimbursement matters so much"
    },
    {
      "kind": "paragraph",
      "text": "Consider how most businesses work. If the cost of producing a product rises, a business with sufficient bargaining power can raise its price. But a hospital may not have the same flexibility. For many inpatient admissions under Original Medicare, the hospital is paid primarily according to the patient's Medicare Severity Diagnosis Related Group (MS-DRG). It generally receives a prospective payment related to the admission, with exceptions and adjustments. It does not simply pass through the cost of every item it uses."
    },
    {
      "kind": "paragraph",
      "text": "That means a new device can be clinically advantageous but financially difficult to adopt. [CMS explains the inpatient prospective payment system](https://www.cms.gov/cms-guide-medical-technology-companies-and-other-interested-parties/payment/ipps), including the new technology add-on payment pathway for qualifying technologies. Outpatient hospital care is generally paid using [ambulatory payment classifications (APCs)](https://www.cms.gov/cms-guide-medical-technology-companies-and-other-interested-parties/payment/opps); many device costs are packaged into the payment for a service, with exceptions such as qualifying temporary device pass-through payments. The rules for other settings, payers and contracts differ."
    },
    {
      "kind": "paragraph",
      "text": "To put it in perspective, MedPAC's March 2026 report found that U.S. hospitals' aggregate fee-for-service Medicare margin was −12.1% in fiscal 2024, while their aggregate all-payer operating margin was 6.5%. The median Medicare margin among relatively efficient hospitals was −1%. [MedPAC, March 2026 Report to Congress, Chapter 3](https://www.medpac.gov/document/chapter-3-hospital-inpatient-and-outpatient-services-march-2026-report/). Those national hospital figures are not medical-device manufacturer margins and do not mean every Medicare admission loses money."
    },
    {
      "kind": "table",
      "headers": [
        "Hypothetical case",
        "Payment",
        "Hospital cost",
        "Illustrative difference"
      ],
      "rows": [
        [
          "Existing care",
          "$15,000",
          "$13,000",
          "+$2,000"
        ],
        [
          "New $3,000 device, no offset",
          "$15,000",
          "$16,000",
          "−$1,000"
        ],
        [
          "Same device, $4,000 saved elsewhere",
          "$15,000",
          "$12,000",
          "+$3,000"
        ]
      ]
    },
    {
      "kind": "paragraph",
      "text": "These numbers are illustrative, not actual hospital prices or Medicare rates. The last row assumes genuine savings within the provider's relevant cost base; an avoided complication or shorter stay might save less than expected, or benefit another party rather than the hospital. Clinical safety and patient needs must always take precedence over the arithmetic."
    },
    {
      "kind": "paragraph",
      "text": "The question I want an investor to ask is who actually captures the value of the technology. If a manufacturer helps a hospital reduce costly complications, saves staff time, increases throughput or enables a procedure the hospital can sustainably provide, that gives it an economic argument beyond simply selling a more expensive product. Medicare generally pays the provider or supplier, rather than the device company directly. Payment and coverage policy can therefore shape volumes and what purchasers are willing or able to pay."
    },
    {
      "kind": "heading",
      "text": "Respiratory technology is not one business"
    },
    {
      "kind": "paragraph",
      "text": "When I began looking at respiratory technology, I expected poor investment results. The four-stock respiratory/sleep basket's five-year return was −7.5%, and Inogen, a portable oxygen equipment business, had a ten-year annualized return of −16.4%. But ResMed returned 17.6% annually over ten years and Fisher & Paykel Healthcare 15.3%. Both are an important challenge to the original thesis."
    },
    {
      "kind": "paragraph",
      "text": "Part of the difference may lie in how the product is sold and replaced. Under Original Medicare's durable medical equipment rules, oxygen equipment generally has a 36-month rental payment cap, with ongoing supplier obligations and some separate payments under specified circumstances. [CMS oxygen payment policy](https://www.cms.gov/medicare/payment/fee-schedules/durable-medical-equipment-prosthetic-devices-prosthetics-orthotics-supplies/payment-policies-dmepos-items-services) and [CMS oxygen compliance guidance](https://www.cms.gov/training-education/medicare-learning-networkr-mln/compliance/medicare-provider-compliance-tips/oxygen). This is a supplier payment framework, not a fixed manufacturer selling price. It is nevertheless a constraint that can flow back to equipment vendors."
    },
    {
      "kind": "paragraph",
      "text": "ResMed has a different mix: devices, replacement masks and accessories, and software. Fisher & Paykel sells respiratory systems and consumables used across home and hospital care. Compare that with selling oxygen equipment into a market where supplier reimbursement, servicing and competition can constrain the economics. We should distinguish these models rather than describe respiratory technology as inherently unprofitable. ResMed's FY2025 operating margin was about 32.7%, compared with its 27.4% in FY2020. [ResMed annual report and fiscal-date shareholder return](https://investor.resmed.com/sec-filings/content/0000943819-25-000035/0000943819-25-000035.pdf#page=54)."
    },
    {
      "kind": "heading",
      "text": "Cardiovascular devices deserve a closer look"
    },
    {
      "kind": "paragraph",
      "text": "Seven cardiovascular and vascular companies compounded at 12.6% over seven years, or 16.8% with annual rebalancing. Their median stock returned 14.3%. Over five years the group returned 8.5% buy-and-hold and 9.4% rebalanced, substantially above IHI's 3.1% but below SPY's 14.3%. The seven names are Edwards Lifesciences, Boston Scientific, LeMaitre Vascular, Penumbra, AtriCure, iRhythm and Merit Medical. Several sell outside the specific category, which is another reason to be cautious."
    },
    {
      "kind": "paragraph",
      "text": "I think the most interesting businesses here are not necessarily the biggest ones. LeMaitre Vascular sells specialized products used in vascular surgery. From 2020 to 2025 its revenue grew from $129.4 million to $249.6 million, its gross margin rose from 65.4% to 71.5%, and diluted earnings per share increased from $1.04 to $2.52. Diluted shares also increased from 20.48 million to 22.93 million, so total profit and per-share profit should not be confused. Its five-year stock return was 16.0% annualized. [LeMaitre's 2022 filing](https://ir.lemaitre.com/static-files/faaa7ae2-ee76-4d35-a3f8-0757db55471d#page=66) and [2025 annual report](https://www.sec.gov/Archives/edgar/data/1158895/000119312526153754/lmat_2025_ars.pdf#page=77)."
    },
    {
      "kind": "paragraph",
      "text": "A narrowly specialized product, evidence supporting its clinical use and a small market that larger competitors may not find worth pursuing can produce a very different business from a company selling interchangeable hospital supplies. That is a hypothesis about competitive advantage, not proof that LeMaitre's advantage will persist. I would want to understand the actual competition, reimbursement exposure, acquisitions and organic growth before assigning a valuation."
    },
    {
      "kind": "heading",
      "text": "Surgical technology: an installed base can change the business"
    },
    {
      "kind": "paragraph",
      "text": "Intuitive Surgical is a good example of why I separate the equipment from the business model. Its seven-year annualized stock return was 19.8%; CONMED's was −5.5%. The two-stock basket returned 11.3% rather than Intuitive's 19.8%. PROCEPT's incomplete longer history leaves it outside those calculations."
    },
    {
      "kind": "paragraph",
      "text": "In 2025, Intuitive reported $10.06 billion in revenue, of which $6.02 billion came from instruments and accessories and $1.57 billion from services. Those two revenue streams together represented 75.4% of sales; system sales made up the remaining $2.47 billion. [Intuitive 2025 annual report](https://www.sec.gov/Archives/edgar/data/1035267/000103526726000025/a2025_annualreportxv4.pdf#page=97). A surgical robot generates sales when it is installed, but the accompanying instruments and services can generate additional revenue as procedures are performed. This is fundamentally different from depending only on selling more robots."
    },
    {
      "kind": "paragraph",
      "text": "An installed base, clinician training, service relationships and specialized instruments can create switching costs. The hospital still needs a reasonable return on its initial purchase, and clinical evidence, procedure volume, competition and payment remain important. Recurring revenue is a characteristic to investigate, not a guarantee of a moat."
    },
    {
      "kind": "paragraph",
      "text": "Orthopedics shows the danger of drawing a conclusion from a few winners. Our original four-stock basket returned 20.3% over seven years, but adding three businesses lowered the result to 12.9%. The seven-stock median was just 0.5%. Excluding Alphatec Spine lowered the buy-and-hold CAGR to 2.7% and no remaining company beat SPY. Alphatec grew revenue from $113.4 million in 2019 to $764 million in 2025, while reporting a $143.4 million 2025 net loss. [2019 issuer release](https://www.sec.gov/Archives/edgar/data/1350653/000156459020008965/atec-ex991_6.htm) and [2025 filing](https://www.sec.gov/Archives/edgar/data/1350653/000119312526067393/atec-20251231.htm). Strong growth and strong historical returns do not automatically mean a company has achieved durable profitability."
    },
    {
      "kind": "heading",
      "text": "Imaging, monitoring and the economics of a niche"
    },
    {
      "kind": "paragraph",
      "text": "The imaging proxies returned −0.7% over seven years and −9.4% over five. But GE HealthCare did not trade independently until 2023; Varex sells industrial as well as medical components; and Philips faced a major [respiratory device recall](https://www.fda.gov/medical-devices/respiratory-devices/recalled-philips-ventilators-bipap-machines-and-cpap-machines). Today's imaging businesses cannot be treated as identical or isolated from their other activities."
    },
    {
      "kind": "paragraph",
      "text": "An especially interesting contrast is iRadimed, which manufactures equipment designed for use in MRI environments. The company reported $83.8 million of 2025 revenue, a 76.7% gross margin and a 31.2% operating margin. It sold approximately $60.0 million of devices, $17.6 million of single-use products and the remainder in maintenance amortization and other services. Its five-year annualized shareholder return was 36.1%. [iRadimed's 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1325618/000110465926024691/irmd-20251231x10k.htm)."
    },
    {
      "kind": "paragraph",
      "text": "I would not classify that as an imaging manufacturer in the same sense as a company manufacturing scanners. It is a specialty monitoring and infusion equipment business inside the imaging workflow. Masimo, the other specialty monitoring company in our sample, returned −13.5% annually over five years. One very profitable small niche does not establish the attractiveness of monitoring as a whole."
    },
    {
      "kind": "heading",
      "text": "A good business can still be a bad investment at the wrong price"
    },
    {
      "kind": "table",
      "headers": [
        "Company",
        "2020 revenue",
        "2025 revenue",
        "Revenue CAGR",
        "2025 operating margin",
        "2021–25 TSR CAGR"
      ],
      "rows": [
        [
          "Intuitive Surgical",
          "$4,358.4M",
          "$10,064.7M",
          "18.2%",
          "29.3%",
          "15.7%"
        ],
        [
          "LeMaitre Vascular",
          "$129.4M",
          "$249.6M",
          "14.0%",
          "27.2%",
          "16.0%"
        ],
        [
          "Dexcom",
          "$1,926.7M",
          "$4,662.0M",
          "19.3%",
          "19.6%",
          "−6.4%"
        ],
        [
          "ResMed",
          "$2,957M",
          "$5,146M",
          "11.7%",
          "32.7%",
          "3.4%"
        ],
        [
          "Inogen",
          "$308.5M",
          "$348.7M",
          "2.5%",
          "—",
          "−31.5%"
        ],
        [
          "Align Technology",
          "$2,472M",
          "$4,035M",
          "10.3%",
          "13.5%",
          "−21.8%"
        ],
        [
          "iRadimed",
          "—",
          "$83.8M",
          "—",
          "31.2%",
          "36.1%"
        ],
        [
          "Tandem Diabetes",
          "—",
          "$1,014.7M",
          "—",
          "−18.5%",
          "−25.5%"
        ]
      ]
    },
    {
      "kind": "paragraph",
      "text": "Source: company annual reports and CAF calculations. Financials are fiscal-year reported values (USD millions, GAAP operating margins), not adjusted earnings. Returns are calendar-year total returns, not fiscal-year returns; ResMed's fiscal year ends June 30. Blanks indicate values not established in this research pass. [Intuitive](https://isrg.intuitive.com/static-files/32988150-1696-48b9-9413-658ca94d4a3a#page=52), [LeMaitre](https://www.sec.gov/Archives/edgar/data/1158895/000119312526153754/lmat_2025_ars.pdf#page=77), [Dexcom](https://www.sec.gov/Archives/edgar/data/1093557/000109355726000027/dxcm-20251231.htm), [ResMed](https://investor.resmed.com/_assets/_3ad82dc96aa2c49b9d388c3163861f4c/resmed/db/2579/48371/pdf/RMD_4Q25_Earnings_Presentation_31JUL25_vF.pdf#page=13), [Inogen](https://www.sec.gov/Archives/edgar/data/1294133/000119312526082630/ingn-20251231.htm), [Align](https://investor.aligntech.com/static-files/1a9c36a7-e767-442b-bf61-a08424186b12#page=13), [iRadimed](https://www.sec.gov/Archives/edgar/data/1325618/000110465926024691/irmd-20251231x10k.htm), [Tandem](https://www.sec.gov/Archives/edgar/data/1438133/000143813326000039/annualreport2025.pdf#page=78)."
    },
    {
      "kind": "paragraph",
      "text": "Dexcom may be the most instructive example in the table. From 2020 to 2025, revenue grew from $1.93 billion to $4.66 billion and operating income from $299.5 million to $911.8 million. Yet its stock compounded at −6.4% annually over the five calendar years. Its 2020 results also included an unusual tax benefit, so comparing trailing P/E without normalizing earnings can mislead. [Dexcom's 2022 annual report with prior-year financials](https://d18rn0p25nwr6d.cloudfront.net/CIK-0001093557/1124ace5-093b-4aa7-81cd-cbb51789c58d.pdf#page=99) and [2025 filing](https://www.sec.gov/Archives/edgar/data/1093557/000109355726000027/dxcm-20251231.htm)."
    },
    {
      "kind": "paragraph",
      "text": "One potential explanation is that investors paid for too much future growth in the first place. That needs a separate valuation analysis, not an assumption that the decline was exclusively caused by the starting valuation or reimbursement. Competition, profitability expectations, dilution, capital needs and the price paid at the start all matter. An investor buys a claim on future cash flows, not past revenue growth."
    },
    {
      "kind": "heading",
      "text": "Management and capital allocation matter as much as the product"
    },
    {
      "kind": "paragraph",
      "text": "The other thing I am interested in as a long-term investor is what management does with the money once the company earns it. A technology can be difficult to replicate, but executives can still overpay for acquisitions, take on too much debt or issue so many shares that the growth of the business does not translate into growth for each shareholder."
    },
    {
      "kind": "paragraph",
      "text": "Baxter's 2021 acquisition of Hillrom, announced as a roughly $10.5 billion transaction, illustrates the questions to ask. Management expected about $250 million in annual pretax synergies by year three, high-single-digit return on invested capital by year five, and net leverage of approximately 2.75 times adjusted EBITDA within two years. [Baxter's closing announcement](https://investor.baxter.com/investors/events-and-news/news/press-release-details/2021/Baxter-Completes-Acquisition-of-Hillrom-Creating-15-Billion-Global-Medtech-Leader/default.aspx). These were forecasts, not established outcomes. The next step is to measure what actually happened after the transaction. The hospital infusion, access and supplies basket returned −12.1% over five years; its weakness alone does not establish that this acquisition was responsible."
    },
    {
      "kind": "paragraph",
      "text": "I would focus on operating margins, return on invested capital including acquisition goodwill, free cash flow per share, net debt, share dilution, reinvestment opportunities and how accurately management's prior forecasts describe what eventually occurred. A company's ability to generate an attractive return on incremental capital for a long period is more important to me than simply how advanced its newest product sounds."
    },
    {
      "kind": "heading",
      "text": "What I would look for in a medical technology investment"
    },
    {
      "kind": "paragraph",
      "text": "First, I want to know who buys the device, who uses it, and who pays for the procedure or service. Is the device paid separately, included in a fixed payment, sold to a supplier under its own fee schedule, or paid for directly by consumers? What happens if that payment changes?"
    },
    {
      "kind": "paragraph",
      "text": "Second, I want to know whether the device materially improves care or makes the delivery of care more economical. Are purchasers willing to pay for the difference? The answer should be based on clinical evidence, competition, real workflows and payer policy—not the manufacturer's marketing."
    },
    {
      "kind": "paragraph",
      "text": "Third, I want to understand how sales translate to cash. Are the margins sustained by repeat purchases of necessary consumables, by genuinely differentiated technology, or merely by a temporary lack of competition? Can the product be replaced by a cheaper alternative? How much cash must the business reinvest to maintain its position?"
    },
    {
      "kind": "paragraph",
      "text": "Finally, I want to evaluate management and valuation. How much capital did it take to generate those profits? Did past acquisitions increase per-share cash flow? At the price available today, how much growth is already assumed? Even the best clinical technology can make a disappointing investment."
    },
    {
      "kind": "paragraph",
      "text": "My initial conclusion is that some cardiac and surgical businesses have particularly interesting characteristics, and that specialized respiratory and monitoring businesses should not be dismissed. But I have not established a causal link between reimbursement and the historical stock returns in this study, nor have I established that any of these securities is undervalued today. I would rather own a business I understand at a reasonable price than invest in an entire category because it sounds promising."
    },
    {
      "kind": "heading",
      "text": "Study methodology and limitations"
    },
    {
      "kind": "paragraph",
      "text": "This is an exploratory, retrospectively assembled sample, not the population of publicly listed device companies, a survivorship-free study or an investable index. Company-level listing returns in U.S. dollars (including reported dividends/reinvestment) were collected for calendar years 2016–2025 where available. Dentsply Sirona uses approximate returns derived from its rounded issuer shareholder-return graph. The remainder primarily use FinanceCharts; selected Intuitive and LeMaitre issuer-return graphs and IHI's 2021–2025 issuer market returns were cross-checked. Most individual annual histories have not been independently reconciled, and some 2016 observations were not obtained. No 2026 partial-year returns are included."
    },
    {
      "kind": "paragraph",
      "text": "For each stock, the annual wealth factors (1 + annual return) are multiplied, then raised to the inverse of the number of years to obtain the compound annual growth rate. For each buy-and-hold category, we average constituent terminal wealth factors before annualizing; all stocks start with equal dollars but weights drift. For annual rebalancing, we average constituent returns each year and compound those yearly portfolio factors. The stock median is the median of individual CAGRs, not a portfolio return. No taxes, transaction costs or pre-IPO zero returns are assumed."
    },
    {
      "kind": "paragraph",
      "text": "IPO dates, spin-offs, acquisitions, bankruptcies and current segment classifications complicate the comparison. For example, Invacare was suspended from the NYSE during Chapter 11; Hillrom was acquired by Baxter for cash in 2021; NuVasive merged into Globus in 2023; and Silk Road Medical and Axonics were acquired by Boston Scientific in 2024. These discontinued histories are not reconstructed in this sample. [NYSE Invacare announcement](https://ir.theice.com/press/news-details/2023/NYSE-to-Suspend-Trading-Immediately-in-Invacare-Corporation-IVC-and-Commence-Delisting-Proceedings/default.aspx), [Nasdaq NuVasive corporate action](https://www.nasdaqtrader.com/TraderNews.aspx?id=ECA2023-493), [Boston Scientific SEC disclosure](https://www.sec.gov/Archives/edgar/data/885725/000088572526000010/R10.htm). Their omission can shift the results in either direction. Other acquisition candidates for reconstruction include Shockwave, Abiomed, Cardiovascular Systems, Inari and Wright Medical."
    },
    {
      "kind": "paragraph",
      "text": "The next research phase is a historical, start-date-defined universe with delisted securities, independent dividend and corporate-action checks, historical segment shares, normalized ROIC and free cash flow per share, and valuation analysis. Until then, these results are evidence for questions worth asking, not a verdict on the entire medical technology market or an instruction to trade. Data assembled December 20, 2026; financial and returns windows through FY/calendar 2025."
    }
  ],
  "downloads": [
    {
      "label": "Annual total returns, eligibility, company classifications and source links (64 companies and two ETFs)",
      "href": "/research/medtech/annual-total-returns-2016-2025.csv"
    },
    {
      "label": "Subsector portfolio calculations and constituent counts",
      "href": "/research/medtech/subsector-returns.csv"
    }
  ]
};
