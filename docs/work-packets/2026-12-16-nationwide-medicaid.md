# Nationwide Coverage Navigator expansion — December 16, 2026

## Charter and release boundary
Expand the existing private eligibility interview, not the number of pages. A patient or caregiver can screen ordinary Medicaid and CHIP income in each jurisdiction where the category exists, identify expensive-care and Medicare pathways separately, and reach an official agency. This is a high-risk benefits-information change; a numeric comparison is never a determination or a reason not to apply.

## Baseline and evidence
- Latest main at implementation start: 13b2599a64c3218ad5909f51a05d8c1046b910ac. Production route returned HTTP 200; its existing code offered numerical NC and VA comparisons, referral-only elsewhere. Existing 51 jurisdiction directory retained.
- CMS national MAGI table dated December 2023 was too old for December 2026. CMS August 2026 enrollment map (published November 30) confirms 41 expansion jurisdictions and 10 non-expansion states: https://www.medicaid.gov/medicaid/map-element-medicaid-and-chip-enrollment.
- CMS January 23, 2026 poverty and dual-eligible standards: https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf; HHS guidelines: https://www.federalregister.gov/documents/2026/01/15/2026-00755/annual-update-of-the-hhs-poverty-guidelines.
- KFF/Georgetown CCF January 2026 survey of state officials supplies child age-specific, pregnancy and adult income percentages. Source URL and effective date are shown in results; this is a survey snapshot, not a live state determination. The official state agency governs subsequent changes. Child comparison takes the maximum of applicable age-specific Medicaid/CHIP-funded and separate CHIP standards. Pregnancy includes pregnancy Medicaid/direct pregnancy CHIP but not FCEP. No second five-point disregard is added.
- Georgia official 2026 Pathways FAQ and Wisconsin official BadgerCare Plus guidelines confirm distinct 100% FPL adult pathways. Other eight non-expansion jurisdictions get category referral and parent/caretaker family-of-three survey benchmark only when children are reported; do not extrapolate fixed-dollar caregiver standards.
- CMS federal MSP amounts now cover Alaska/Hawaii as well as contiguous states; Medicare's 2026 prescription guide supplies Alaska/Hawaii Extra Help amounts. These are federal comparisons, not state-specific MSP limits/exclusions.
- Official sources from state-specific NC/VA implementations retained. Questions about additional pregnancies deliberately stop unsupported estimates (except existing VA methodology). NC state pay conversion preserved; other jurisdictions ask for current-month income instead of using unverified payroll factors.

## Impact and decision
Ordinary child/pregnancy income comparison jurisdiction coverage 2/51 to 51/51; non-pregnant adult coverage 2/51 to 43/51, including 41 ACA expansion and two distinct 100% pathways. Remaining eight offer categorical referrals, not a fake $0 limit. Long-term care, disability, aged, spend-down, buy-in, immigration, spousal/estate and state-specific Medicare cost help remain official-agency reviews. All 193 canonical routes and public URL structure unchanged; no pages, advertising, persistence, accounts, API or analytics events added. Business value is improved useful coverage, not demonstrated traffic or revenue.

## Role and executive accountability
| Role(s) | Disposition | Evidence / action |
|---|---|---|
| Orchestrator, product, strategy | PASS | One existing workflow, national decision coverage, no generic new routes. |
| Context steward, process improvement, operations | PASS | Dated typed data registry; add review trigger; existing ledgers updated. |
| Capability router, editorial integrity, healthcare context | WARN | Sourced federal standards, state-official survey snapshot; no individualized adjudication. Maintain state-specific reviews and check new guidance before rollover. |
| Information architecture, UX, frontend, systems architecture | PASS | Existing route, accessible interview and card components retained; current monthly income only outside NC; explicit referral. |
| Backend/data/security, privacy/legal | PASS | Client-side data only; no changes to storage, routing, advertising, analytics or sharing. Verify in browser. |
| SEO/discovery, revenue/monetization/finance | NOT IMPLICATED | No changes to indexing policies or monetization. No forecast or achievement claim. |
| Analytics/experimentation | WARN | No sensitive-state, income or condition telemetry. Measure only aggregate route visibility; no current readership evidence. |
| Accessibility/reliability, quality/release, platform/DevOps | WARN | Focused 99 tests passed; full build and browser checks must be completed on final head, production verification required. |
| Publishing/governance, adversarial red team | WARN | Snapshot age, state dollar thresholds, unborn child rules and annual rollout require guarded treatment; do not autodenial. |

## Validation and release
51 jurisdiction fixtures cover adult (or state referral), child, pregnancy, aged/long-term care, regional MSP; verify boundary cents, Alaska/Hawaii, age windows, missing values and stale-year fallback. Existing NC/VA tests preserved; Alaska Extra Help regression expectations updated to verified regional standard. Existing browser privacy/accessibility suite plus new California walkthrough. No change to established route privacy exclusion. Type checks note pre-existing unrelated repository diagnostics; compare changed files separately. Latest-head CI and deployment preview required before production merge. Revert this scoped commit if regressions occur.

## Maintenance
Recheck the annual rule registry before January 1, 2027, CMS/HHS 2027 poverty release, state implementation dates, and work/community engagement notices. NC continues under its separately validated rules window, while other numerical estimates go to official review when their review window closes; do not silently reuse 2026 figures as 2027 policy. Add state primary-source overrides as verified. Do not describe the tool as a full Medicaid adjudicator.
