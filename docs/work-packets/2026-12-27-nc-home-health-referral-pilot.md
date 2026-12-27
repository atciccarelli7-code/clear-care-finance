# NC home-health historical-service ZIP pilot — 2026-12-27

## Decision and audience goal

The binding constraint is audience acquisition, not another site redesign or AdSense application. The long-term target is 1,000 genuine monthly visitors, measured as first-party users where available, not Search Console impressions, clicks, scraped traffic or provable pageviews. The most recent settled Search Console baseline in the earlier Dec 27 work packet was 5,362 impressions / 16 clicks (Nov 27–Dec 24, 0.30% CTR); no new GA user counts or attribution were available. Existing public article was checked HTTP 200, and main was directly verified at ab9516d491486d91dbd8743d8377659daa7d21dc. This experiment targets institutional/resource sharing, not speculative search volume. Do not open a second article URL or churn today's recent SEO release.

## Research evidence and reproduction

- CMS Provider Data Catalog, [Home Health Care ZIP Codes](https://data.cms.gov/provider-data/dataset/m5eg-upu5) and [Home Health Care Agencies](https://data.cms.gov/provider-data/dataset/6jpm-sxkc), both October 21, 2026 releases; [archived releases](https://data.cms.gov/provider-data/archived-data/home-health-services). Download the matching CSVs: HH_Zip_Oct2026.csv, HH_Provider_Oct2026.csv. CMS [data dictionary, p. 8](https://data.cms.gov/provider-data/sites/default/files/data_dictionaries/home_health/HHS_Data_Dictionary.pdf#page=8) defines service ZIP based on patient service during the data collection period, not current capacity or agency headquarters.
- Primary files downloaded directly, 581,387 service-zip records and 12,409 unique provider records. Group the first four preselected postal prefixes 282, 287, 288, 289 using ZIP text; join by full CCN against the national provider file, do not restrict provider headquarters to NC, and deduplicate service ZIP–CCN pairs. No unmatched CCNs. 119 observed ZIPs and 648 pairs. Counts for five named ZIPs were independently reconstructed from raw rows; all agreed. Missing ZIPs are not zeros; the selection is not a representative statewide sample; no census population, county, capacity, staffing, actual referral, coverage network, or outcomes denominator is present.
- Reproduce via 'scripts/research/nc-home-health-oct-2026.py' from the dated downloads. The script checks source SHA-256 fingerprints and count cardinalities. Aggregate CSV contains no patient data, demographic, provider ranking, or license restrictions asserted beyond public CMS source attribution.
- Prefix 282xx: 27 ZIPs, median 12 (range 1–17); 288xx: 7, 7 (1–9); 287xx: 79, 4 (1–8); 289xx: 6, 2 (1–2). Publication uses exact release date and CAF Research AI-assisted attribution, not an invented founder experience. No current availability or scarcity causal claims.

## Implementation and scope

One existing article, 'home-health-after-discharge', gets a distinct CAF Research section; Andrew's existing clinical narrative, canonical, title, source claims and original review metadata are preserved. New printable one-page research brief with accessible text, source links, four questions, and a QR/clickable campaign URL; CSV contains all 119 observed ZIPs. Both public downloads are linked from article Sources. Existing homepage flagship already links to the guide. No new canonical pages, article inventory, ads, checkout, backend, data collection, new personal inputs, or advertising changes. Existing public links remain available. Update only the narrow existing static-download gate to require both new files actually exist; no widening of HTML route acceptance. Preserve the 201 canonical URLs and 35 ad-eligible routes on main. No spend, partner relationship, claimed endorsement or promised-placement assertion.

## Decision review and accountability

| Perspective | Finding |
|---|---|
| CEO/strategy/orchestrator | PASS: one original citable asset supporting a current founder guide; avoids additional article churn. |
| CFO/revenue | PASS: no new spend or ad changes; opportunity cost is one bounded experiment instead of more monetization work. |
| COO/context/capability | PASS: latest main, current live target, open PRs and earlier traffic data verified; social sessions not verified CAF brands; no posting through personal profiles. |
| Product/healthcare user | PASS: practical discharge questions and resource for caregivers; no medical or eligibility advice. WARN: no new external user interviews. |
| IA/design/creative | PASS: existing guide and homepage discovery; one-page print brief with high-contrast text, accurate simple bars and campaign QR. |
| Engineering/architecture | PASS: narrow source-data edit and static files, no new route or state; existing download verification pattern extended. |
| Backend/security | NOT IMPLICATED: public aggregated data only, no backend, account access or input data changes. |
| Evidence/editorial | PASS: original source join and independent count checks; preserve original founder text and distinguish CAF Research. |
| Data & analytics | WARN: query/visit outcomes not yet known, cohort-specific UTM path and existing consent-controlled source_click behavior. |
| Discovery/marketing | WARN: partner outreach and measured visits not confirmed; target existing caregiver guide and measure downstream referrals. |
| Accessibility/performance | PASS: rendered brief 1 page, selectable text and readable bars/values; PDF is not a replacement for accessible HTML and CSV. |
| Privacy/legal | PASS: no patient records, personalized tracking content or healthcare decisions; no send from private personal profiles. |
| QA/release | WARN until green hosted checks and production HTTP verification for guide + file downloads. |
| Red team | PASS: historical service cannot show current acceptance or need; limitations explicit in article and brief. |
| Process improvement | PASS: reproducible dated file verification, data artifact, narrow download regression. |

## Measurement and stop conditions

After production, record release time and verify both static asset responses/mime, PDF signature, source links and guide's current rendered content. Use UTM campaign 'nc_home_health_pilot'; distinguish PDFs distributed, outreach attempts, public placements, actual unique/engaged referral users and newsletter opt-ins. Review at 14 and 28 settled days: first-party acquisition if available, entry page/engaged reading, outbound source clicks, tagged referrals and query rank/CTR for existing guide. A credible channel signal is one verified relevant resource placement with attributable visits, or a meaningful response offering review (not a guaranteed 1,000 visitors). If no distribution or improvement, don't build more ZIP articles: prioritize approved distribution and assess whether institutional audiences want this asset. Keep advertising disabled. Roll back via normal revert if factual or technical defects. Recheck against next CMS release; maintain snapshot as dated historical data rather than silently overwriting it.

No emails, public social posts or external resource placements are claimed from the repository change.

## Local release check

Fresh npm ci and npm run build completed with exit 0 and 201 canonical URLs, no search-readiness warnings, 4 controls and 40 redirects. The final local article rendered at 390 and 1280 px without horizontal overflow. Both downloads served HTTP 200 with expected MIME and content, and the PDF was checked for one-page layout, selectable text, readable chart, links and QR. The reproduction script matched the public CSV. Hosted and production validation remain required.
