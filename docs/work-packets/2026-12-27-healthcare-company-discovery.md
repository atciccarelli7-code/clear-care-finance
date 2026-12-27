# Healthcare-company search acquisition cycle - 2026-12-27

## Decision and charter

**Experiment:** Publish two distinct, source-backed company/healthcare finance explainers on the existing architecture. Reader jobs: look up the 2027 negotiated Medicare drug benchmark and understand the difference from a copay; understand insurer medical cost ratios and what a premium actually funds. Both articles serve patients/caregivers, healthcare workers and financially curious readers. No sponsored material, investment recommendation, founder anecdote, price guarantee, individualized coverage determination, clinical decision, or data-dependent signup. Keep ads off and preserve ad-eligibility policy.

**Evidence:** Main `e8e1f3f` and live sitemap HTTP 200 with 199 canonical URLs, Dec 27. Open PR #325 covers medical technology; do not duplicate it. PR #323 covers ad preparation; do not merge it as part of this work. Dec 26 work packet records the latest Search Console export (Nov 28-Dec 23, 4,999 impressions/15 clicks, CTR 0.30%, position 19.1, down from 20 clicks/4,739 impressions in prior equal period) and 160 indexed / 50 excluded from Dec 20; these are prior verified observations, not current private dashboard reads. No direct new search-volume, approved AdSense, GA, newsletter delivery, or revenue evidence. This is an organic demand hypothesis, not a forecast or guarantee.

**Selection:** January 1 effective dates create specific, immediate search intent for drug names, 2027 Part D prices, and Medicare coverage. The second explains a durable question (medical loss ratio vs profit) with current quarter evidence, supporting the founder insurer feature. Avoid generic company stock news, commodity earnings summaries, unverified investment views, additional standalone calculators and duplicative med-tech content. 2027 coverage rules change rapidly; review March 1 or earlier on a material agency change/filing.

## Primary evidence and methods

- CMS 2027 negotiated-price fact sheet, p. 2: https://www.cms.gov/files/document/fact-sheet-negotiated-prices-ipay-2027.pdf (15 groups, 2024 list and 2027 equivalent price, rounded discount, estimated savings). CMS Dec 21 selected-drugs price file index: https://www.cms.gov/initiatives/medicare-prescription-drug-affordability/overview/medicare-drug-price-negotiation-program/selected-drugs-negotiated-prices. Drug table reproduces the *published 30-day-equivalent* figures, not each NDC/package or pharmacy copay. Filter/sort remain browser-local; no drug input tracked.
- CMS 2027 rate announcement Table V-6: https://www.cms.gov/files/document/2027-announcement.pdf#page=99; GLP-1 Bridge https://www.cms.gov/medicare/coverage/prescription-drug-coverage/medicare-glp-1-bridge (through Dec 31, 2027; separate $50 copay, no Part D deductible or TrOOP). CMS estimates are clearly distinguished from observed savings. The page links the controlling file and Plan Finder, does not tell patients to change medications.
- Lilly third-quarter 2026 release: https://investor.lilly.com/node/55191; Novo Nordisk 2026 Q3: https://www.novonordisk.com/content/nncorp/global/en/news-and-media/news-and-ir-materials/news-details.html?id=919765. Compare changes in volume, realized price, sales and reported/adjusted profit. No conversion of list-price discounts into direct manufacturer losses.
- ACA MLR / CMS reporting: https://www.cms.gov/marketplace/private-health-insurance/medical-loss-ratio and https://www.cms.gov/cciio/mlr. Q3 filings: UNH https://www.sec.gov/Archives/edgar/data/731766/000073176626000255/earningsrelease3q26unh.htm; CVS https://investors.cvshealth.com/news/news-details/2026/CVS-HEALTH-CORPORATION-REPORTS-THIRD-QUARTER-2026-RESULTS-AND-RAISES-FULL-YEAR-2026-GUIDANCE/default.aspx; HUM https://www.sec.gov/Archives/edgar/data/49071/000004907126000064/hum-2026q3xex99x1briefxsep.htm; CI https://newsroom.thecignagroup.com/2026-11-05-The-Cigna-Group-Reports-Strong-Third-Quarter-2026-Results,-Raises-2026-Outlook. Metrics retain exact reporting scopes; no rankings or standardized MLR and no claim that 100 minus MCR equals profit. Model deliberately uses $100 hypothetical premium, excludes financing, tax and other business lines. CVS adjusted operating income / segment revenue 912/36,855 = 2.475% (approx 2.5%).

## Implementation and metrics

- 199 -> 201 public canonicals (+2, +1.0%), 82 -> 84 articles (+2, +2.4%); all current routes preserved. Two article-local utilities, no standalone tool URLs. Homepage company research area and healthcare business desk link directly; related reading connects existing Medicare, discharge and insurer content; newsletter form uses existing consent flow. Structured data, canonical meta description and sitemap generated. Attribution is CAF Research and AI-assisted source analysis, not Andrew's signature or endorsement. Structured author is Organization, no fictitious RN credential.
- 35 ad-eligible routes remain unchanged; both new pages deliberately ad-free and governed as interactive. No ads, payment, backend, auth, clinical or privacy flow changed. Existing consent model preserved.
- Inherited five current sections and canonical-preservation policy still fit this scoped work. Pre-existing legacy five-archive-area mapping preserved; articles have direct main desk access rather than creating a third taxonomy. Strongest objection: two pages may not rank despite timeliness; high competition and 37 discovered/crawled but unindexed routes means no guarantee. Do not repeat expansion absent 28 settled days of evidence. No direct search volume assertion.

## Accountable review

| Role / executive lens | Status | Finding and action |
|---|---|---|
| Orchestrator / CEO | PASS | Bounded timely content plus reusable data tools; no strategy drift. |
| Context steward / COO | PASS | Latest main, production sitemap, prior Dec 26 ledger and open PRs checked; no route duplication or med-tech collision. |
| Capability router / COO | PASS | SEC/company releases, CMS, GitHub, static prerender and Chrome local verification; current private GSC/AdSense data unavailable in this cycle. |
| Executive strategy / CEO-CFO | PASS | No spend; 2 rather than dozens of routes; assess traffic and conversion before expansion. |
| Product management / CPO | PASS | Immediate lookup and transparent model, meaningful coverage and further-reading steps. |
| Healthcare user research / clinical context | WARN | Primary reader questions grounded in prior founder experience and official rules; user testing/keyword volume not observed. No fabricated first-person experience. |
| Information architecture / CPO | PASS | Homepage, business desk, archive and curated internal links; canonical generation. |
| UX design / CPO | PASS | Responsive, accessible semantic table, clear labels, no personal advice or ambiguous dollar amounts. |
| Content and evidence integrity / editorial officer | PASS | Primary figures and definitions checked Dec 27, dated coverage and quarter, clear inference and review date. |
| Frontend engineering / CTO | PASS | Browser-local filter and independent bounded slider arithmetic; focused tests and production build. |
| Systems architecture / CTO | PASS | Reuse article registry, source, newsletter and SEO systems. No new backend or URL schema. |
| Backend data security / CTO | NOT IMPLICATED | No new persistence, transmissions, auth, payments or data migrations; existing newsletter flow only. |
| Platform / DevOps / COO | WARN | Local build and preview verified; require hosted PR checks and production verification before release claim. |
| SEO discovery / marketing | WARN | Target exact named-drug and MLR search questions; all 201 canonical URLs validated; no indexing uplift promised. |
| Monetization / revenue | PASS | No ad-settings changes; preserve sensitive/interactive exemptions; newsletter invitation. Actual approval/revenue unverified. |
| Analytics / data | WARN | 26-day baseline recorded from last work packet; compare query/page click, impression, CTR, position, and newsletter consent counts; no sensitive interaction data. |
| Accessibility/performance / reliability | PASS | 390px and 1280px browser checks no document overflow; table region keyboard-scrollable; proper labels; bundle budget passed, entry near 500 KiB threshold. |
| Privacy/legal/risk / user protection | PASS | The drug filter does not leave browser; model is hypothetical, no medical or investment instruction; source links and coverage verification. |
| Publishing governance / editorial | PASS | 84 articles classified, explicit ad-free decisions, dated sources, no invented author credentials. |
| Quality/release | WARN | Focused 11/11 passed; lint 0 errors, production build and search/readiness passed; full local suite 924/925; the single failure was an unchanged SQL migration checked out with Windows CRLF. Its 12 tests passed after temporary LF normalization and the original checkout was restored. CI still required. |
| Adversarial red team | WARN | MFP could be mistaken for copay; emphasized caveat repeatedly, exact NDC lookup separate. MCR not regulatory MLR/profit; labels retain scope. No ranking promise or traffic projection. |
| Process improvement | PASS | Dedicated source-backed dataset, reusable numerical function / tests, dated recheck trigger. |

## Acceptance and measurement

Production release only after normal PR workflow. Verify both routes return HTTP 200 and self-canonical with article data in HTML; ensure homepage and desk links work and same 35 eligible routes. On settled 14-28 days inspect GSC URL index state and page/query impressions, CTR, click-through, and position; at 28 days compare with recent prior baseline, separately evaluate new article query groups (Medicare negotiated prices, drug names, MLR/profit). Review newsletter opt-ins only in aggregate. If no impressions, check actual index/crawl status and internal links rather than scaling page count. If impressions but few clicks, use observed query terms to tune titles, not these hypotheses alone. Reassess AdSense only after actual account dashboard confirms review availability and post-release evidence, with Auto ads and serving disabled. Roll back via normal revert / remove the two routes only if required for a genuine error; no other URLs affected.

