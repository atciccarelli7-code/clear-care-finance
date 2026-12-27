# Community Acquired Finance Evidence Ledger

This ledger defines where material project facts must be verified, how evidence is classified, and when it becomes stale. It is a governance index, not a substitute for retrieving the underlying source.

## Evidence classes

| Class | Meaning | Examples |
|---|---|---|
| `DIRECT-CURRENT` | Retrieved directly from the authoritative system during the assignment | latest GitHub head, live route response, Vercel deployment state, current Search Console report |
| `PRIMARY-SOURCE` | Current controlling or original external source | IRS, CMS, DOL, BLS, statute, regulation, official plan document, issuer filing |
| `INTERNAL-RECORD` | Versioned project record or connected workspace artifact | decision ledger, source registry, approved Notion specification, Linear issue |
| `FOUNDER-CONFIRMATION` | Explicit founder decision or firsthand workflow experience | confirmed product direction, nursing workflow observation |
| `SECONDARY` | Reputable analysis used for context but not controlling authority | nonpartisan research organization, high-quality technical analysis |
| `INFERENCE` | Model or team conclusion derived from cited evidence | opportunity ranking, likely user behavior, architecture implication |
| `STALE-OR-UNVERIFIED` | Historical, indirect, screenshot-only, inaccessible, or not revalidated | old chat claim, prior deployment status, uncited metric |

## Authoritative source map

| Domain | Preferred evidence | Freshness expectation | Required caveat |
|---|---|---|---|
| Repository and code | GitHub latest `main`, relevant branch, PR diff, CI | every assignment | branch and commit SHA |
| Production behavior | live domain and affected routes, browser journey | every release or audit | exact route and date/time |
| Deployment/runtime | Vercel deployment, logs, domains, environment posture | every release or runtime claim | deployment ID/status and coverage |
| Database/auth | Supabase schema, migrations, RLS, project configuration | every implicated assignment | environment and access limits |
| Payments/entitlements | Stripe objects, webhook evidence, server code, feature flags | every implicated assignment | test/live mode and coverage |
| Search performance | Google Search Console | current reporting window | data lag and property coverage |
| Site analytics | connected analytics and event implementation | current reporting window | coverage date, consent, and event definition |
| Advertising | AdSense account/site status and current policy evidence | every approval or revenue claim | account coverage and decision date |
| Project planning | repository docs, Notion, Linear, Drive | when relevant | identify controlling record when conflicts exist |
| Tax/retirement | IRS, Treasury, DOL, official plan documents | verify for current year and claim | year, plan-specific, and jurisdiction limits |
| Medicare/Medicaid | CMS, Medicare.gov, Medicaid.gov, state agency, controlling law | verify at publication and freshness interval | geography, enrollment period, and plan variation |
| Insurance/benefits | official carrier/plan documents, DOL, CMS, state regulator | verify for affected plan/year | plan-specific variation |
| Labor/careers | BLS, official employer posting, collective agreement, employer policy | verify for current period | occupation/geography and employer specificity |
| Medical/patient education | authoritative clinical guideline, agency, professional body, peer-reviewed primary evidence | verify at publication and clinical review interval | educational scope and emergency boundaries |
| Legal/privacy | controlling law, regulator, official guidance, qualified review where needed | verify for jurisdiction and current date | not legal advice; unresolved jurisdiction issues |
| External platform behavior | official documentation and current product state | every material platform claim | version/date and account-specific limits |

## Claim record template

Use this structure when a material fact requires ongoing governance:

| Field | Required content |
|---|---|
| Evidence ID | Stable ID such as `CAF-E-001` |
| Claim or state | What the evidence supports |
| Domain | Category from the source map |
| Source | Exact system, document, route, or official authority |
| Evidence class | One class above |
| Verified date | Date of substantive verification |
| Coverage | Scope, account, jurisdiction, year, route, or population |
| Freshness trigger | Date or event requiring revalidation |
| Used by | Routes, calculations, documents, or decisions |
| Limitations | What the evidence cannot establish |
| Owner | Role or workflow responsible for maintenance |

## Initial governed evidence

### CAF-E-001 — Repository operating system

- **Claim or state:** The repository contains a mandatory multi-role agent operating system.
- **Domain:** Repository and code
- **Source:** GitHub PR #229 and `AGENTS.md`
- **Evidence class:** DIRECT-CURRENT
- **Verified date:** 2026-07-30
- **Coverage:** Repository governance only
- **Freshness trigger:** Changes to `AGENTS.md`, `.agents/skills`, or `docs/ai`
- **Used by:** All substantial AI-assisted assignments
- **Limitations:** Does not prove every future agent followed the system
- **Owner:** Context steward and quality/release

### CAF-E-002 — Platform mission and audience model

- **Claim or state:** Community Acquired Finance is a healthcare financial decision-support platform for healthcare workers, patients, and caregivers, with focused phased execution.
- **Domain:** Project planning
- **Source:** Founder-confirmed project direction and `docs/ai/PROJECT_CONTEXT.md`
- **Evidence class:** FOUNDER-CONFIRMATION
- **Verified date:** 2026-07-30
- **Coverage:** Strategy and information architecture
- **Freshness trigger:** Explicit founder revision or new validated strategy decision
- **Used by:** Product prioritization, navigation, content, monetization, and roadmap work
- **Limitations:** Does not determine the next feature without current evidence
- **Owner:** Executive strategy and context steward

### CAF-E-003 — Student-loan refinance and private/federal boundaries

- **Claim or state:** A private refinance comparison must distinguish federal debt, compare total cost rather than monthly payment alone, disclose fixed/variable and term/fee assumptions, and defer lender-specific protections to current loan documents and final disclosures.
- **Domain:** Legal/privacy and consumer finance
- **Source:** Consumer Financial Protection Bureau, `Should I consolidate or refinance my student loans?`; CFPB, `Choosing a student loan`; CFPB private student-loan repayment resources; Federal Student Aid dashboard/account guidance; current loan documents remain controlling for lender-specific terms.
- **Evidence class:** PRIMARY-SOURCE
- **Verified date:** 2026-07-31
- **Coverage:** General U.S. federal/private student-loan and consumer-protection boundaries; private-loan payoff/refinance educational calculator.
- **Freshness trigger:** 2027-01-31, substantive CFPB/Federal Student Aid change, partner activation, or a changed claim about federal protections, credit inquiries, prepayment, relief, cosigners, or tax/legal treatment.
- **Used by:** `/tools/private-student-loan-payoff-calculator`, `/student-loans`, `privateStudentLoanDecisionProduct`, CAF-D-007.
- **Limitations:** Does not establish individual eligibility, approval, forgiveness, discharge, tax treatment, cosigner release, hardship rights, a lender relationship, or the terms of any promissory note or final lender disclosure.
- **Owner:** Content/evidence integrity and privacy/legal protection

### CAF-E-004 — AdSense publisher-content and exclusion controls

- **Claim or state:** Google evaluates the connected site for AdSense review, instructs publishers to place ad code on pages where ads should appear, and supports page and section exclusions from Auto ads. These facts support selective route-level ad eligibility but do not establish a minimum eligible-page count, approval probability, traffic level, ad fill, RPM, or account approval state.
- **Domain:** Advertising and external platform behavior
- **Source:** Official Google AdSense Help: connect site to AdSense; page exclusions; excluded areas; ad-code placement; Auto ads optimization guidance.
- **Evidence class:** PRIMARY-SOURCE
- **Verified date:** 2026-07-31
- **Coverage:** Google AdSense product and policy guidance relevant to site connection, route eligibility, and exclusions.
- **Freshness trigger:** 2027-01-31, Google policy/product change, AdSense account review result, or material change to Auto ads/exclusion controls.
- **Used by:** `src/data/publisherArticleReviews.ts`, `src/lib/contentGovernance.ts`, `scripts/check-adsense-readiness.mjs`, CAF-D-009, PR #234.
- **Limitations:** Does not prove Google approves the site, sees all current pages immediately, values one route more than another, or will serve ads on any eligible route. Account-level settings and approval status remain owner-controlled evidence.
- **Owner:** Monetization/conversion, publishing/governance, and privacy/legal protection

### CAF-E-005 — Current growth baseline and server-only evidence controls

- **Claim or state:** The connected CAF operating dashboard records 8 organic clicks in its latest 28-day scorecard, a dated `/insurance` opportunity of 18 impressions, 0 clicks, and average position 11.28 through 2026-07-20, and no verified downstream behavioral denominators. The active Supabase project had no behavioral evidence table before PR #235. Supabase requires table privileges as well as RLS, and service credentials must remain on a trusted backend.
- **Domain:** Search performance, site analytics, database/auth, and external platform behavior
- **Source:** `CAF Growth & Revenue Operating Dashboard` in Google Sheets; current GitHub analytics implementation; direct Supabase schema inspection for project `uzfcvtgnpkvuapgrkfcb`; official Supabase documentation `Securing your API`, `Row Level Security`, and April 28, 2026 API-key/grants guidance.
- **Evidence class:** DIRECT-CURRENT for the connected dashboard/schema/code; PRIMARY-SOURCE for Supabase security behavior.
- **Verified date:** 2026-07-31
- **Coverage:** The dashboard's latest recorded 28-day summary, dated Search Baseline through 2026-07-20, current production repository, and the active CAF Supabase project.
- **Freshness trigger:** New Search Console export; 28 days after evidence-loop production release; Supabase schema or security change; or expansion to another tracked surface.
- **Used by:** `/insurance`, `api/evidence-event.ts`, `public.growth_events`, CAF-D-010, PR #235, AND-98.
- **Limitations:** Dashboard blanks are unverified rather than zero; the Search Console snapshot is small and dated; consented sessions are not representative of all visitors; event storage cannot establish user satisfaction or causality; official Supabase documentation does not validate this implementation without direct migration and privilege checks.
- **Owner:** Data/analytics, privacy/legal protection, and quality/release



### CAF-E-006 — Structured service-navigation release and bounded evidence controls

- **Claim or state:** PR #237 replaced eight generic overflow links and fourteen flat mobile choices with a four-group `Explore CAF` system, preserved six primary destinations and all 160 sitemap routes, and added two consent-gated fixed navigation events to the existing private `growth_events` table. The final release passed 558 unit tests, exact-head CI, browser accessibility/mobile/performance certification, Decision Journey validation, Supabase effective-access testing, production route smoke checks, and runtime-error review.
- **Domain:** Repository and code, production behavior, site analytics, database/auth, accessibility, and deployment/runtime
- **Source:** GitHub PR #237 and merge `08f6a051754acdf94dec94f0b564349acc7aa1ea`; Vercel production deployment `dpl_9K3StXWYyBXg5gnCTe5kkqPui1ZY`; CI `30676794553`; browser certification `30676794548`; Decision Journey `30676794615`; Supabase project `uzfcvtgnpkvuapgrkfcb` migration `service_navigation_evidence` and direct SQL/advisor verification; Notion release record; Linear AND-99.
- **Evidence class:** DIRECT-CURRENT
- **Verified date:** 2026-07-31
- **Coverage:** Exact implementation head `7f4788430ab251e9a404fcb358b0c518fce1d065`, merged production, representative worker/patient/Medicare/guide routes, the production evidence endpoint, and the active CAF Supabase project.
- **Freshness trigger:** Twenty-eight days after release; 25 distinct consented navigation-open sessions; any navigation, route, schema, privacy, consent, performance, accessibility, or production change.
- **Used by:** `src/components/layout/Header.tsx`, `src/data/serviceNavigation.ts`, the first-party evidence client and API, `public.growth_events`, CAF-D-011, CAF-W-008, AND-99, and experiment `SERVICE-NAVIGATION-2026-08`.
- **Limitations:** Open and selection events do not establish comprehension, satisfaction, task completion, causal impact, or representativeness of all visitors. The benchmark analysis was an expert heuristic review, not controlled usability testing. Consent and low traffic may prevent the 25-session threshold from being reached in the initial window.
- **Owner:** Product/information architecture, data/analytics, accessibility/reliability, privacy/legal protection, and quality/release.


### CAF-E-007 — Patient cost-sharing definitions and bounded estimate controls

- **Claim or state:** Deductibles, copayments, coinsurance, allowed amounts, and out-of-pocket limits are distinct plan terms whose service-specific sequence must be verified. The in-network out-of-pocket maximum does not establish that every premium, non-covered service, out-of-network charge, balance bill, or amount above the allowed amount is protected. A standardized Summary of Benefits and Coverage helps identify the applicable service row, while the current plan document, insurer accumulator, processed EOB, and provider bill control an individual case.
- **Domain:** Insurance/benefits, patient financial education, search performance, and repository/product evidence
- **Source:** HealthCare.gov glossary pages for deductible, copayment, coinsurance, allowed amount, cost sharing, and out-of-pocket maximum; CMS Summary of Benefits and Coverage guidance; founder-provided Search Console export dated 2026-08-01; GitHub PR #247.
- **Evidence class:** PRIMARY-SOURCE for insurance definitions; DIRECT-CURRENT for the search export and implementation evidence.
- **Verified date:** 2026-08-01
- **Coverage:** General U.S. educational health-insurance cost-sharing boundaries and the CAF route `/tools/health-insurance-visit-cost-calculator`.
- **Freshness trigger:** 2027-02-01; substantive HealthCare.gov/CMS change; any calculation discrepancy; changed route logic; or new post-release search/completion evidence.
- **Used by:** Patient Cost Share Calculator, `healthInsuranceCostShareDecisionProduct`, CAF-D-012, CAF-W-009, and PR #247.
- **Limitations:** Does not determine individual coverage, network status, medical necessity, prior authorization, claim adjudication, balance-billing rights, appeal rights, final allowed amount, or amount ultimately owed. Search impressions do not establish causality, demand size, comprehension, completion, or revenue.
- **Owner:** Content/evidence integrity, healthcare user research, privacy/legal protection, analytics, and quality/release.

### CAF-E-009 — Directional CTA baseline and route ownership evidence

- **Claim or state:** The sitemap contains 160 canonical routes. Before the CTA resolver, 37 routes received at least one global endcap and 14 received two or more; 14 dynamic ToolPage routes used `Open the tool`; the total-compensation hero did not enter its comparison; and three selected article handoffs used equal-weight next-step cards. Current dashboard evidence is too sparse and stale to establish CTA conversion or causality.
- **Domain:** Repository/code, information architecture, analytics/privacy, search inventory, and product truthfulness.
- **Source:** `docs/audits/2026-08-03-directional-cta-route-inventory.csv`; sitemap; route/action configs; current production inspection; connected Growth & Revenue dashboard snapshot through 2026-07-20; Stripe/Supabase release boundaries; independent role reviews.
- **Evidence class:** DIRECT-CURRENT for code, routes, product availability, and deployment baseline; STALE-OR-INCOMPLETE for conversion performance; INFERENCE for likely decision-burden reduction.
- **Verified date:** 2026-08-03.
- **Coverage:** All 160 canonical routes at inventory level; detailed implementation on 30 routes; three article pilot handoffs; 14 dynamic tool routes.
- **Freshness trigger:** Any route/endcap/action registry change; 28 days after release; adequate consented completion data; navigation/insurance experiment interpretation; or direct user research.
- **Used by:** CAF-D-014, CAF-W-011, AND-104, CTA build contracts, and the route inventory generator.
- **Limitations:** Click selection does not establish comprehension, satisfaction, task completion, revenue, or causal lift. Consented analytics are not representative of all visitors. The route inventory uses governed classifications and a ranked backlog, not direct testing of every page with users.
- **Owner:** Product, information architecture, frontend/systems, analytics/privacy, SEO, accessibility, and quality/release.

### CAF-E-010 — Hospital financial-assistance policy and screening evidence

- **Claim or state:** The 2026 HHS poverty guideline is $15,960 plus $5,680 per additional person in the contiguous states/DC, $19,950 plus $7,100 in Alaska, and $18,360 plus $6,530 in Hawaii. North Carolina's current participating-hospital program publishes a 100% discount below 200% FPG, at least 75% from 200–250%, and at least 50% from 250–300% for insured and uninsured North Carolina residents, subject to program and hospital terms. Eighteen launch records have current official hospital/system policy, application, or controlling financial-assistance sources; absent terms are not inferred.
- **Domain:** Hospital financial assistance, medical bills, income-screening math, state program rules, privacy, and search architecture.
- **Source:** HHS/ASPE 2026 poverty guidelines; IRS Sections 501(r)(4) and 501(r)(6); NCDHHS Medical Debt program and hospital-policy list; official Atrium, Novant, Duke, UNC, WakeMed, ECU, Cone, Mission, Cleveland Clinic, Mass General Brigham, Johns Hopkins, Mayo Clinic, UPMC, Stanford, Cedars-Sinai, Northwestern, Mount Sinai, and Providence sources recorded in `src/data/hospitalFinancialAssistancePolicies.ts`; settled Search Console export reconciliation dated 2026-07-29.
- **Evidence class:** PRIMARY-SOURCE for federal/state/system policy terms; DIRECT-CURRENT for repository, production, and release validation; STALE-OR-INCOMPLETE for lagged Search Console performance; INFERENCE for product prioritization and future demand.
- **Verified date:** 2026-08-06.
- **Coverage:** 2026 U.S. poverty-guideline screening and the 18 named system records; North Carolina statewide terms only where NCDHHS says they apply.
- **Freshness trigger:** January 2027; new annual HHS guidelines; policy effective-date/source change; hospital merger; broken link; reported discrepancy; or calculation defect.
- **Used by:** `/tools/financial-assistance-checklist`, national/state hubs, 18 policy routes, CAF-D-015, CAF-W-012, measurement/query maps, and maintenance documentation.
- **Limitations:** A published threshold does not determine eligibility. Coverage can vary by facility, service, provider, residency, date, insurance status, and hospital income/household method. The launch set is not a national directory. Search Console data is lagged and cannot prove demand, causality, comprehension, or ranking lift.
- **Owner:** Content/evidence integrity, healthcare user research, privacy/legal protection, SEO/discovery, product, analytics, and quality/release.

### CAF-E-011 — Medicare decision, marketing boundary, and multi-product isolation evidence

- **Claim or state:** Medicare.gov distinguishes Original Medicare and Medicare Advantage across provider choice, cost structure, drug coverage, prior authorization, and travel; plan-specific drug and local plan comparison belongs in Medicare Plan Finder; working-past-65/HSA and MA-to-Original/Medigap transitions require timing and rights verification. Current 42 CFR Parts 422 and 423 and CMS guidance regulate plan communications, marketing, TPMOs, agents, and brokers; CAF's implementation is narrowed to independent education with no sponsor relationship, compensation, enrollment, leads, insurer ordering, or plan-specific recommendation. The active Supabase project now contains two private-build products, forced RLS, and a transactionally verified product-specific workspace boundary.
- **Domain:** Medicare education, insurance regulatory boundary, product architecture, payments, database/auth, privacy, and accessibility.
- **Source:** Medicare.gov comparison, Plan Finder, working-past-65, Medigap, cost-assistance, and plan-type resources; Social Security Medicare sign-up; Medicaid.gov and SHIP; CMS Medicare Communications and Marketing Guidelines page; eCFR 42 CFR Parts 422 and 423; current repository; direct Supabase project `uzfcvtgnpkvuapgrkfcb` migration and rolled-back policy test.
- **Evidence class:** PRIMARY-SOURCE for Medicare and regulatory facts; DIRECT-CURRENT for repository, production baseline, Supabase product/RLS state, and test results; INFERENCE for legal risk narrowing and product-investment value.
- **Verified date:** 2026-08-09.
- **Coverage:** U.S. federal baseline with explicit state-specific handoffs, 2026 plan-year source registry, both CAF premium products, and the Medicare public/private routes.
- **Freshness trigger:** Source registry review dates; 2027 plan-year update; CMS/eCFR change; state-specific feature; Stripe test/live configuration; schema/RLS change; or regulated commercial relationship.
- **Used by:** Medicare Coverage Decision System, `src/data/medicareCoverageSources.ts`, product/workspace registries, checkout/webhook/entitlement layers, CAF-D-016, CAF-W-013, and the Medicare work packet.
- **Limitations:** Educational narrowing is a risk-control decision, not a legal opinion. No authorized Stripe test-mode surface was available, so code-level payment tests do not establish a real hosted Checkout/webhook/refund cycle. Search Console evidence was unavailable and no user study has yet established comprehension or value.
- **Owner:** Product, content/evidence, healthcare user research, privacy/legal protection, systems/security, accessibility, monetization, and quality/release.

### CAF-E-012 — August 10 search baseline and flagship outcome-evidence gap

- **Claim or state:** The August 10, 2026 Search Console Web export covers daily data from 2026-06-21 through 2026-08-08 and reports 17 daily clicks/1,490 impressions, while the page table reports 18 clicks/1,992 impressions. The disclosed query table contains 396 rows, 0 clicks, and 862 impressions because low-volume click queries are privacy suppressed. Qualified near-winners include the hospital 403(b) article (2 clicks, 124 impressions, position 8.15), nurse 403(b) contribution article (1/23/6.04), total-compensation tool (1/10/8.10), facility-fee article (0/48/12.50), check-assistance-before-paying page (0/13/4.92), and EOB/bill matcher (0/9/5.22). The active first-party `growth_events` table contained 12 navigation/offer events and no flagship lifecycle result evidence.
- **Domain:** Search performance, site analytics, product strategy, database/auth, and privacy.
- **Source:** Founder-provided August 10 Search Console export `communityacquiredfinance.com-Performance-on-Search-2026-08-10.zip`; current production/main/Vercel reconciliation; direct Supabase project `uzfcvtgnpkvuapgrkfcb` query; July 21 Library research *What Makes Websites Succeed and What Community Acquired Finance Should Become*; detailed reconciliation in the dated work packet.
- **Evidence class:** DIRECT-CURRENT for GSC, code, production, Vercel, and Supabase; INTERNAL-RECORD for the research paper; INFERENCE for opportunity clustering and the selected intervention.
- **Verified date:** 2026-08-10.
- **Coverage:** Web search only for the exported property/window; current first-party event store; five selected released flagships.
- **Freshness trigger:** New Search Console export; 2026-09-07; 25 consented first-party views for any selected journey; analytics schema/consent change; or a major product/SEO release.
- **Used by:** CAF-D-017, CAF-W-014, `public.journey_events`, the first-party journey evidence API/client, and `docs/work-packets/2026-08-10-first-party-journey-evidence.md`.
- **Limitations:** GSC tables are intentionally non-additive and cannot be reliably joined at this low volume; rankings and impressions do not establish product value, causality, conversion, or willingness to pay. Consented first-party sessions are not representative of all visitors, and lifecycle events do not establish comprehension or satisfaction.
- **Owner:** Data/analytics, SEO/discovery, product, privacy/legal protection, and quality/release.

### CAF-E-013 — First-party flagship journey evidence production release

- **Claim or state:** CAF's consent-gated, answer-free flagship lifecycle evidence system is released. PR #270 merged at `5848f129e80efdd389cc367e36b8cd1dcb6e9fef`; production deployment `dpl_CXZYmwB4wq2QAU3dJbgznAeXFHfs` was READY with 12 Node functions and the canonical production alias. A controlled allowlisted POST returned 202 and persisted the exact fixed event fields; an invalid journey returned 400, a foreign origin returned 403, and the controlled row was deleted with zero retained synthetic rows. Exact-head CI #1053, Decision Journey #730, and Browser certification #666 passed.
- **Domain:** Product analytics, production release, privacy, database security, accessibility, and reliability.
- **Source:** GitHub PR/run/deployment metadata; Vercel deployment, build, and runtime logs; direct production route/API responses; direct Supabase read and exact-row cleanup; browser artifact `browser-certification-31400534644` digest `sha256:16dc3fc35422f0dff968e800603f26a11bd8ce5dc348b9ae7ea91e0d272d1231`.
- **Evidence class:** DIRECT-CURRENT for release, runtime, database, and browser evidence; no user-value claim is made.
- **Verified date:** 2026-08-10.
- **Coverage:** Five explicitly instrumented flagships, the strict shared journey contract, production server boundary, and private `public.journey_events` store.
- **Freshness trigger:** Any schema, event-contract, consent, privacy, endpoint, deployment, or flagship-flow change; 2026-09-07; or 25 consented view sessions for any journey.
- **Used by:** CAF-D-017, CAF-W-014, the dated work packet, and future aggregate product-measurement reports.
- **Limitations:** The release event was synthetic and deleted. No organic production sample, user comprehension evidence, causality, conversion, retention, or willingness-to-pay evidence exists yet. Preview writes fail closed because privileged Supabase credentials are production-only. Vercel's successful build log contains a non-fatal cancellation diagnostic before `Build Completed`.
- **Owner:** Product, data/analytics, privacy/legal protection, systems/security, accessibility, and quality/release.

### CAF-E-014 — 403(b) qualified-search cluster and entry-to-tool friction

- **Claim or state:** In the August 10 GSC page export, the hospital 403(b) matching article recorded 2 clicks/124 impressions at average position 8.15, the nurse contribution article recorded 1/23 at 6.04, and the 403(b) calculator recorded 0/8 at 11.38. Direct production inspection found no tool action in either article hero; on the nurse article, the first calculator link was roughly 2,926 CSS pixels below the initial inspected desktop viewport. The released first-party `journey_events` store contained 0 organic rows, so no start, result, usefulness, or abandonment conclusion is available.
- **Domain:** Search performance, healthcare-worker product acquisition, product UX, analytics, and privacy.
- **Source:** Founder-provided August 10 Search Console export; direct production DOM/browser inspection at `239c0dd741cf0a814f78e6e01200aff9a40c4e00`; direct Supabase `journey_events` count; current repository routes and measurement contract.
- **Evidence class:** DIRECT-CURRENT for page rows, production behavior, code, and database count; INFERENCE for opportunity ranking and expected impact.
- **Verified date:** 2026-08-10.
- **Coverage:** Two 403(b) article entries, one existing 403(b) decision product, Web search export through 2026-08-08, and the consented first-party store at inspection time.
- **Freshness trigger:** New GSC export; 2026-09-07; 25 consented 403(b) tool views; search/route/CTA/product change; or privacy/accessibility/runtime defect.
- **Used by:** CAF-D-018, CAF-W-015, the article hero-action registry, and `docs/work-packets/2026-08-10-403b-search-to-decision-loop.md`.
- **Limitations:** The search sample is small and lagged, query clicks are privacy suppressed, tables are non-additive, scroll distance varies by device, and event-defined result reach cannot establish comprehension, satisfaction, causality, conversion, or willingness to pay.
- **Owner:** SEO/discovery, product, analytics, UX/accessibility, privacy, and quality/release.

### CAF-E-015 — 403(b) search-to-decision production release

- **Claim or state:** PR #272 released direct, tracked calculator actions on CAF's two current 403(b) search-entry articles and a calculator-first owned end state for the nurse contribution article. The feature head `8e56f8b060b78db273b04070085c9da72cd566d5` reached READY preview `dpl_k3fcGB6vokQnVW5xqhYgnKjdG8AS`; merged main `8ffb942e997efa187d1863fcc56e745ccdbb88a2` reached READY production `dpl_AeFaeXVDGNF24w8FNAfJn65KPiKB` with 12 Node functions and the canonical production alias. Exact-head CI #1058, Decision Journey #732, and Browser certification #668 passed. Direct production inspection verified visible button treatment, correct calculator destinations and canonicals, single end-state hierarchy, and zero horizontal overflow for both entries and the destination. Post-smoke runtime errors were 0, and a necessary-only visit retained 0 synthetic `journey_events` rows.
- **Domain:** Healthcare-worker acquisition, product activation, analytics, accessibility, reliability, privacy, and release.
- **Source:** GitHub PR #272 and workflow runs 31410715108, 31410715131, and 31410715113; Vercel preview and production deployment/build/runtime metadata; direct production browser inspection; direct Supabase aggregate query; browser artifact `browser-certification-31410715113`, artifact ID 9071661361, digest `sha256:ecf1e1cb4d72979296c182eaff1906a4f94bf4c08a1ac576e45f0128fc0b09a9`.
- **Evidence class:** DIRECT-CURRENT for code, automation, deployment, production behavior, runtime, and database state; INFERENCE for expected acquisition and activation impact.
- **Verified date:** 2026-08-10.
- **Coverage:** The hospital matching article, nurse per-paycheck contribution article, shared tracked-link composition, existing 403(b) calculator entry, production deployment, and necessary-only analytics behavior.
- **Freshness trigger:** Route/CTA/component/product/consent/schema/deployment change; a production, privacy, accessibility, or search defect; 2026-09-07; or 25 consented 403(b) tool views.
- **Used by:** CAF-D-018, CAF-W-015, the dated work packet, and the next aggregate 403(b) journey assessment.
- **Limitations:** Release and functional behavior are proven; organic discovery, CTA use, start rate, result rate, result quality, satisfaction, causality, conversion, retention, and willingness to pay are not. Consented samples will not represent all visitors. Vercel's successful build retains the known non-fatal cancellation diagnostic before `Build Completed`.
- **Owner:** SEO/discovery, product, frontend, analytics, accessibility, privacy, platform, and quality/release.

### CAF-E-016 — Financial-assistance search entry and product-fit evidence

- **Claim or state:** In the August 10 GSC page export, `/articles/check-hospital-financial-assistance-before-paying` recorded 0 clicks/13 impressions at average position 4.92. Direct production inspection found its first tool action roughly 2,997 CSS pixels below the inspected desktop viewport and mapped through `/tools#insurance` to visit-cost estimation. The existing `/tools/financial-assistance-checklist` route is an eight-step source-backed Finder with verification, result, copy, print, handoff, and consent-gated answer-free lifecycle events. The connected `journey_events` store contained 0 organic rows at inspection time.
- **Domain:** Patient-cost discovery, medical-bill product activation, product UX, analytics, accessibility, and privacy.
- **Source:** Founder-provided August 10 Search Console export; direct production DOM/browser inspection at `197e97f189c461ecd094002b8c12b617b36042ca`; current repository action/product contracts; direct Supabase aggregate; exact-head preview `dpl_4xCNT3njH8YjDoHLbHgzX4bFcErf` for feature commit `ca48616513496a85eaf5917d93ef2b1c9b141ee1`.
- **Evidence class:** DIRECT-CURRENT for page rows, production behavior, code, deployment, and database state; INFERENCE for opportunity ranking and expected impact.
- **Verified date:** 2026-08-11.
- **Coverage:** One assistance-before-paying search entry, one existing Hospital Financial Assistance flagship, current production/preview, GSC through the supplied August 10 export, and the consented first-party store at inspection time.
- **Freshness trigger:** New GSC export; 2026-09-07; 25 consented `hospital_financial_assistance` views; route/product/consent/deployment change; or a search/accessibility/privacy/runtime defect.
- **Used by:** CAF-D-019, CAF-W-016, the action-route regression, and `docs/work-packets/2026-08-11-patient-financial-assistance-search-to-action.md`.
- **Limitations:** The search sample is small and lagged, query clicks are privacy suppressed, scroll distance varies by device, and capability or event-defined result reach cannot establish usefulness, eligibility, satisfaction, causality, conversion, retention, or willingness to pay.
- **Owner:** SEO/discovery, patient-cost product, frontend, analytics, accessibility, privacy, and quality/release.

### CAF-E-017 — Benefits v1 inconsistency and pre-commerce v2 baseline

- **Claim or state:** At inspection, the production Total Compensation endcap advertised a $29 Benefits proposition, but its canonical destination was a complete free browser-local workflow and did not expose a priced offer or commitment form. The canonical route nevertheless recorded a v1 offer view on page load. Supabase contained one `benefits_offer_29_v1` view from one session on 2026-08-06, zero Benefits commitments, and zero Benefits lifecycle rows; provenance for the one view is unknown. The v2 contract is released with forced RLS, no browser grants/policies, service-role-only DML, fixed event constraints, observed/release-verification classes, and bounded exclusion reasons. PR #275 merged at `85791d5fb4adec1b9ebcc9f92887f768171536a3`; production `dpl_5jmA1Xx7FCmi2YrEGWEhYAxHdJrr` is READY. Controlled production verification persisted exactly three classified events and one classified commitment, exercised origin/consent/honeypot/duplicate behavior, sent no email, and was deleted. The final report returns `No data` for both v2 buckets and retains the v1 row as `unknown_legacy`.
- **Domain:** Benefits product strategy, monetization, analytics, privacy, database security, and release readiness.
- **Source:** Baseline main/production/Vercel reconciliation at `d3da388a1f3055c50b64e21997a3ce2c2e85ea98`; PR #275, exact-head CI #1067, Decision Journey #737, Browser certification #673, preview and production deployment metadata; direct production route/API responses and runtime scan; direct Supabase project `uzfcvtgnpkvuapgrkfcb` queries, migration `20260811115156_precommerce_demand_validation_v2`, exact-row verification and cleanup; current repository free and private workspace implementations; July 21 Library research *What Makes Websites Succeed and What Community Acquired Finance Should Become*.
- **Evidence class:** DIRECT-CURRENT for code, deployment baseline, database counts/schema/security/report; INTERNAL-RECORD for strategy research; INFERENCE for proposition selection and activation economics.
- **Verified date:** 2026-08-11.
- **Coverage:** Benefits v1/v2 offer evidence, canonical free workflow, dormant private Benefits workspace, Supabase event/commitment stores, and the $29 one-time hypothesis.
- **Freshness trigger:** v2 code deployment; any event/commitment/schema/consent/offer change; 25 qualified views; 3 genuine commitments; 50 views with zero commitments; or privacy/security/runtime defect.
- **Used by:** CAF-D-020, CAF-W-017, the fixed pre-commerce registry, API/UI contract, operational SQL report, and the dated work packet.
- **Limitations:** `observed` means only “not explicitly marked release verification” and does not prove organic provenance. Necessary-only visitors suppress anonymous denominators but can intentionally submit a commitment. Stated intent cannot establish purchase conversion, revenue, price optimality, satisfaction, retention, or representative demand. The proposed workspace still requires launch-time auth/persistence/fulfillment certification.
- **Owner:** Product, monetization, data/analytics, backend/security, privacy/legal protection, accessibility, platform, and quality/release.

### CAF-E-018 — Hospital-to-Home current state, release, and zero-organic baseline

- **Claim or state:** At selection time CAF had 182 canonical routes, at least 15 discharge-adjacent surfaces, a canonical discharge page combining long-form source content with a shallow checklist and generic command center, zero `journey_events`, 12 sparse `growth_events`, and zero Benefits v2 commitments. The latest accessible repository search export contained 13 clicks and 1,139 impressions across 105 rows but did not establish current Hospital-to-Home demand. The released canonical route now generates an owner-assigned brief after 8–10 relevant fixed questions. Production certification persisted exactly one view, one start, ten step completions, one result, one save, and one copy under a single fixed session; all 15 certification rows were deleted and no synthetic Hospital-to-Home rows remain.
- **Domain:** Care-transition product strategy, Medicare/discharge coverage, UX, accessibility, privacy, analytics, SEO, database security, and release reliability.
- **Source:** Direct main/production route and repository inventory; latest available July 29 search export; direct Supabase baseline/schema/constraint/grant/RLS/advisor queries; Medicare.gov status, SNF, home-health, DME, and appeal pages verified 2026-08-12/13; competitor first-party pages; PR #277 and its exact-head workflow/deployment metadata; production browser flow; exact production event rows and cleanup result.
- **Evidence class:** DIRECT-CURRENT for code, route, deployment, database, event, and production behavior; PRIMARY-SOURCE for Medicare facts; FIRST-PARTY-COMPETITOR for alternative availability; INTERNAL-RECORD for supplied strategy research; INFERENCE for opportunity ranking, differentiation, and expected business value.
- **Verified date:** 2026-08-13.
- **Coverage:** Canonical Hospital-to-Home route, related current architecture, first-party evidence boundary, Benefits comparison baseline, current Medicare source anchors, exact release and production certification.
- **Freshness trigger:** 25 consented Hospital-to-Home views; 50-view stop denominator; new Search Console evidence; official Medicare or payer-rule change; route/analytics/privacy/source/deployment change; direct user feedback; or safety/accessibility/runtime defect.
- **Used by:** CAF-D-021, CAF-W-018, journey event allowlists, the operational SQL report, and `docs/work-packets/2026-08-12-hospital-to-home-navigator.md`.
- **Limitations:** Search Console was unavailable and the latest export was small and stale. Consented lifecycle rows are nonrepresentative and cannot establish comprehension, usefulness, satisfaction, causality, willingness to pay, or safety in every payer/facility context. The controlled production session proves transport and event semantics only and was removed. Competitor descriptions do not prove outcomes. `graph 2.html` was unavailable and was not used.
- **Owner:** Product, healthcare/case-management, engineering, data, security/privacy, accessibility, SEO/discovery, compliance/evidence, and quality/release.

### CAF-E-019 — August 28 search baseline, founder manuscript, and hospital-economics evidence

- **Date captured:** 2026-08-29
- **Claim or state:** The August 28, 2026 last-six-month Google Web export reports 20 clicks and 3,449 impressions in both the Chart sum and Devices totals. Desktop contributed 10 clicks/2,325 impressions, mobile 9/1,112, and tablet 1/12. The Pages table is non-additive at 21 clicks/3,974 impressions, and disclosed Queries contain 0 clicks/1,733 impressions because low-volume query data are privacy filtered. Early page signals include the hospital 403(b) article at 3 clicks/219 impressions/position 8.16, allowed amount at 0/308/58.94, facility fee at 0/86/10.15, observation status at 0/56/72.27, and the Hospital Economics hub at 0/43/75.40. The full 406-paragraph founder manuscript contains original price, nonprofit, staffed-capacity, length-of-stay, discharge, rehabilitation, insurance, and family-work observations, but it is not a factual authority.
- **Source:** Direct connected Google Drive/Docs/Sheets reads of `communityacquiredfinance.com-Performance-on-Search-2026-08-28` and `Hospitals Are a Business — Rough Draft / Idea Dump`; direct production/repository audit; CMS hospital price transparency, EOB, IPPS, and readmission sources; Medicare.gov SNF and IRF coverage; IRS charitable-hospital and Section 501(r) sources; AHRQ ED-boarding review; June 2026 HHS OIG post-acute prior-authorization evaluations; March 2026 MedPAC hospital chapter; RAND commercial hospital-price research.
- **Evidence class:** DIRECT-CURRENT for connected Drive, repository, and production state; PRIMARY-SOURCE for government rules and federal payment evidence; DIRECT-RESEARCH for RAND; FOUNDER-EXPERIENCE for manuscript observations; INFERENCE for topic priority and future audience value.
- **Used for:** Publisher-first positioning, four-article selection, factual correction, content triage, internal links, publisher disposition, and the durable CAF Content Engine.
- **Freshness trigger:** Any controlling-source change; 2026-11-30 rehab review; 28 and 90 settled days after release; a new Search Console export; new manuscript additions; or a privacy/safety correction.
- **Limitations:** Twenty clicks cannot establish product-market fit, causal SEO lift, demand size, reader satisfaction, or monetization readiness. Page/query tables are incomplete and non-additive. MedPAC aggregates do not describe every hospital or patient; OIG findings are defined payer/month samples; Original Medicare rules do not generalize to all plans; founder experience does not prove prevalence or universal practice.
- **Owner:** Editorial, evidence, SEO/discovery, healthcare context, product, privacy, and quality/release.

### CAF-E-020 — Founder-led systems portfolio, current rules, and pre-release validation

- **Date captured:** 2026-08-30
- **Claim or state:** The protected 406-paragraph manuscript yields two distinct high-value mechanisms not already represented by a canonical CAF article: the hospital as a system shock absorber and the household as an often-unpaid care setting. The existing observation-status route is the correct canonical destination for the manuscript's classification concern and has been upgraded rather than duplicated. Local generation now reports 188 canonical routes, 77 articles, 42 explicitly ad-eligible routes, 146 ad-free routes, 39 permanent redirects, and zero search-readiness warnings. The full local suite passes 759 tests across 136 files; lint has zero errors and 15 existing Fast Refresh warnings; the complete build, API TypeScript, publication, freshness, premium, institutional, patient-education, AdSense, 188-route prerender, redirect, sitemap, search, and unchanged 500 KiB bundle gates pass. The entry is 499.81 KiB and therefore remains a watch item. Local Playwright could not launch because the pinned Chromium executable is absent; no browser assertion ran locally.
- **Source:** Read-only connected Google Doc `Hospitals Are a Business — Rough Draft / Idea Dump`; strategic research PDF `What Makes Websites Succeed and What Community Acquired Finance Should Become`; current CMS EMTALA and MOON materials; Medicare.gov inpatient/outpatient status, SNF, status-change appeal, and home-health pages; current 42 CFR 482.43; AHRQ emergency-department boarding and IDEAL discharge resources; BLS `Unpaid Eldercare in the United States — 2023–2024`; ACL National Family Caregiver Support Program; DOL FMLA family-caregiver guidance; March 2026 MedPAC hospital chapter; local repository tests and generated release artifacts. The March 2026 AHA `Costs of Caring` report was used as an industry/adversarial perspective, not as the factual backbone.
- **Evidence class:** FOUNDER-EXPERIENCE for manuscript observations; PRIMARY-SOURCE for federal rules, national survey data, and agency guidance; INTERNAL-RECORD for strategy research; DIRECT-CURRENT for repository inventory and local validation; INFERENCE for article selection, system-shock interpretation, and expected reader value.
- **Used for:** Two finished founder-derived articles, the observation canonical upgrade, Hospital Economics and patient-guide internal links, homepage/article-directory discovery, route-level AdSense classification, the selected/deferred manuscript register, CAF-D-023, and the exact-head release plan.
- **Freshness trigger:** Medicare and care-transition review by 2026-11-30; systems explainer review by 2027-02-28; controlling-rule or source change; hosted-browser, preview, or production defect; AdSense decision; or 28/90 settled days of joined reader/Search evidence.
- **Limitations:** EMTALA does not make the hospital responsible for solving every social or access problem. AHRQ boarding evidence does not prove every local bottleneck has the same cause. MedPAC aggregates do not identify staffed capability at a particular hospital. BLS eldercare estimates cover unpaid care related to aging for people 65+ and do not measure every family-care arrangement. Medicare rules do not generalize to every Medicare Advantage or commercial plan. FMLA is generally job protection, not a new source of pay, and eligibility is bounded. Local browser certification is blocked by the missing executable and must be supplied by hosted exact-head CI. No post-release traffic, reader-value, AdSense, RPM, or revenue effect exists yet.
- **Owner:** Editorial, healthcare research, evidence, product, SEO/discovery, monetization, accessibility/performance, privacy, and quality/release.

### CAF-E-021 — Complete article-library classification and conservative pruning evidence

- **Date captured:** 2026-09-02
- **Claim or state:** Current main and production contain 188 canonical/indexable routes, 77 public articles, 39 permanent redirects, and six founder-led flagship articles. The August 28 Search Console baseline is 20 clicks/3,449 impressions sitewide; its page table is non-additive at 21 clicks/3,974 impressions. Several generic pages have isolated clicks or page-one tests, while many aligned pages have no disclosed row. All 77 public articles have now been classified exactly once: 6 FLAGSHIP, 52 KEEP, 8 REWORK, 0 CONSOLIDATE, 11 DE-EMPHASIZE, and 0 RETIRE. Current evidence supports archive-level de-emphasis but not deletion, deindexing, canonical replacement, or redirects.
- **Source:** Direct production HTML and route checks; exact main commit and Vercel deployment reconciliation; complete `ALL_ARTICLES`, article-template, navigation, sitemap, robots, canonical, redirect, and internal-link inspection; direct connected read of Google Sheet `communityacquiredfinance.com-Performance-on-Search-2026-08-28`; complete audit `docs/editorial/2026-09-02-editorial-library-audit.md`.
- **Evidence class:** DIRECT-CURRENT for repository, production, deployment, Search Console export, and inventory state; SUPPORTED-INFERENCE for classification and archive hierarchy; CONSERVATIVE-PRECAUTION for preserving URLs without backlink data.
- **Used for:** CAF-D-024, CAF-W-021, five editorial desks, the secondary additional-guides section, related-reading overrides, and classification regression tests.
- **Freshness trigger:** New Search Console or analytics export; available backlink evidence; route/content/taxonomy change; 28/90 settled days; query cannibalization; or content safety/freshness defect.
- **Limitations:** The search sample is tiny, privacy filtered, lagged, and non-additive by table. Page impressions do not prove usefulness or satisfaction. External backlinks and reliable article-level engagement were unavailable. Classification is editorial judgment, not a claim that every kept page is equally strong.
- **Owner:** Editorial, information architecture, SEO/discovery, content integrity, analytics, frontend, and quality/release.

### CAF-E-022 — Audience baseline and founder discovery

- **Retrieved:** 2026-09-10
- **Source:** Full Google Sheet `1D6gL_FpHxhgV7ZEiHLg4mGRyDOjSYxl9H1BggB6XUlU`, old Sheet `1fBTepaQtnzC0k9WqIdcl7gKv0UZE9Kigp5h-2CC1hCs`, current main/production, live Google results, CMS price-transparency/EOB sources.
- **Class:** DIRECT-CURRENT for retrieved exports and implementation; PRIMARY-SOURCE for CMS; SUPPORTED-INFERENCE for demand verdict/intent.
- **Findings:** 27 property clicks/4,257 impressions; 17 clicked URLs; six flagship pages 2/322. Last14 days 7/1,106 vs previous14 3/1,661. Page sums 28/4,793 are not property totals. Query table discloses only one click.
- **Limits:** No joined page-query-date data, backlink export, engaged sessions, returners, provider contact/delivery counts. Non-mutating email endpoint validation does not prove signup saving/delivery.
- **Used for:** CAF-D-025 and CAF-W-022; full scoreboard and sources in the September10 work packet. Replaces earlier search baseline for future comparison; no causal lift claimed.

## Usage rules

- Retrieve the underlying evidence during each assignment; do not cite this ledger as if it were the source itself.
- Mark unavailable or conflicting evidence rather than silently substituting a weaker class.
- Record model conclusions as `INFERENCE`, not fact.
- Current-state claims require `DIRECT-CURRENT` evidence whenever the system is accessible.
- Consequential external claims require `PRIMARY-SOURCE` evidence unless a documented reason prevents it.
- Screenshots and chat summaries may orient research but remain `STALE-OR-UNVERIFIED` until confirmed.

### CAF-E-023 — Editorial visual implementation evidence

- Date: 2026-11-25. DIRECT-CURRENT: fresh main d02de4f matches READY production dpl_7r2cSXMDRZq93p2qoeQi96KZkCE4; live desktop/mobile before inspection and local built after inspection. Six original conceptual artworks, 24 derivatives; provenance `docs/editorial-art.md`.
- Validation and final release evidence: `docs/work-packets/2026-11-25-editorial-visual-overhaul.md`. No new readership/AdSense approval evidence; no business uplift claim.

### CAF-E-030 — November publisher remediation baseline

- **Date:** 2026-11-26.
- **Evidence:** Production sitemap and direct HTML crawl of 192 URLs on main `10a134b`. Link checks returned 404 at 11 unique citation destinations. Meta and ads.txt publisher identifiers matched. The founder’s AdSense notice reported low-value content and a December 3 retry date without identifying URLs.
- **Limit:** No direct current private audience, Search Console manual-action, or approval evidence. Crawl counts and ad eligibility do not predict AdSense approval. Details in `docs/work-packets/2026-11-26-adsense-editorial-remediation.md`.

### CAF-E-031 — Hospital bill flagship provenance and implementation baseline

- Date: 2026-11-27. DIRECT-CURRENT: refreshed GitHub main `9337cbd`; tracked production sitemap 191 canonical routes; existing stack, lazy route, static SEO/prerender, consent and source/newsletter contracts inspected. Fresh open-PR read distinguishes this branch from unmerged #298, #293, #287, #286 and #283.
- PRIMARY-SOURCE: source-specific CMS/Medicare/state/IRS records and retrieval limitations are retained in `src/data/hospitalBillSources.ts` and `docs/hospital-bill-research.md`; the prior chat's dollar example is a lead, not independent evidence.
- Integration evidence: 61 focused SEO/privacy/advertising-governance tests pass. No claim that this partial pass certifies the whole financial product or production.
- Limitation: Current private Search Console, audience, AdSense approval and newsletter delivery not established. Product effectiveness remains an experiment. Final financial/browser/build/hosted release evidence is recorded in `docs/work-packets/2026-11-27-hospital-bill.md`.

### 2026-12-01 — Patient cost visuals evidence

- The November 18 Search Console snapshot provides the six-page historical baseline. It does not establish current engagement.
- CMS Part A releases govern the 2026 and 2027 tiers. HealthCare.gov definitions, the CMS EOB guide, and CMS QMB documentation govern the explanatory copy. The commercial model and EOB amounts are fictional. See the [source and validation record](../work-packets/2026-12-01-patient-cost-visuals.md).

### 2026-12-16 — Nationwide eligibility source snapshot

- CMS August 2026 expansion statuses and January 2026 HHS federal poverty/dual-eligible standards; KFF/Georgetown survey of state officials (January 2026); Georgia and Wisconsin state program guidance; Medicare 2026 regional Extra Help amounts. Exact source URLs and review limitations appear in the rule registry, result cards and work packet.
- Survey is not a December 2026 state-by-state legal audit; current agency rules control. Review by January 1, 2027, earlier on material state policy notices.

### 2026-12-16 - State ABD eligibility schedules

- Verified NC MA-2252 and Basic Eligibility chart, SC Healthy Connections program limits, VA CoverVA ABD schedule/flyer and Virginia DMAS eligibility manual; source links and exact limitations in [state policy evidence](../work-packets/2026-12-16-state-medicaid-policy-layer.md). Do not use inconsistent or stale values for spousal protection or NC MSP resources.


### 2026-12-18 — Dark publication implementation evidence

- Direct GitHub main `3c6a7f5` and Vercel production `dpl_4CmBZdLDcKMb7NB9cEVWa12aQRNY` confirm latest business-publication release. Six existing cover sets and semantic theme inspected in source.
- Six replacement originals visually reviewed and converted to 24 validated derivatives; all WebP files below 160KB. Fictional photo illustrations, not actual clinical events. See [editorial art provenance](../editorial-art.md).
- No evidence of audience gains; hosted release and browser results must be checked on current PR head.

### 2026-12-19 - Search Console indexing baseline

- December 13 coverage report: 161 indexed, 48 exclusions; 32 live excluded routes, 16 expected/stale. 199 current sitemap URLs fetched successfully and self-canonical. Eight one-link targets, healthy crawl and no manual actions. New December 18 insurer feature not yet indexed, live inspection allows indexing. Source: authenticated property and public HTML; [work packet](../work-packets/2026-12-19-indexing-recovery.md). No indexation or growth claim.

### 2026-12-27 - Current-company research and search evidence

- DIRECT-CURRENT: main e8e1f3f and live 199-route sitemap; open PRs #325 med-tech and #323 advertising preparation not part of this experiment. Prior GSC official export recorded in Dec 26 packet is the latest available baseline, not newly verified private dashboard.
- PRIMARY-SOURCE: CMS 2027 selected prices, Dec 21 selected-list update, Part D parameters, GLP-1 Bridge, current Q3 company results from SEC/IR; citations and calculation limits in [work packet](../work-packets/2026-12-27-healthcare-company-discovery.md). Search target priority is supported inference, not measured search volume or known ranking potential.

- **2026-12-27 — Publisher readiness:** authenticated AdSense detail (Needs attention; Low value content; Dec 12; ads.txt Not found); external GET/HEAD across apex/www and both protocols returned correct ads.txt after redirects; 201/201 sitemap HTTP 200/canonical/verification meta; Search Console final Nov 27–Dec 24: 5,362 impressions, 16 clicks. Google recrawl and genuine sustained readership are not established. Primary company/CMS/MedPAC/IRS sources and validation scope: [work packet](../work-packets/2026-12-27-adsense-reader-value-review.md).

### 2026-12-27 - Original CMS home-health ZIP pilot

- Verified dated CMS datasets and dictionary, 119 observed ZIPs, 648 agency-ZIP pairs, exact join and reproducible hashes; no availability/capacity inference. [Method and results](../work-packets/2026-12-27-nc-home-health-referral-pilot.md). No live referral or audience uplift yet.
