# Search discovery recovery - 2026-12-19

Founder asked to complete the previous coverage-diagnostic priorities, then resubmit the sitemap. Scope: reader-oriented editorial routes, link graph, one overlap, production verification and one sitemap submission. No AdSense changes, new generic articles, tools, clinical decision rules, tracking or route removals.

## Confirmed baseline and decision
- Search Console property, December 13 report: 161 indexed, 48 exclusions (35 crawled/not indexed, 3 discovered/not indexed, 6 redirects, 3 alternate canonical, 1 intentional noindex). Six crawled exclusions already redirect; 32 live exclusions in that report. New insurer feature separately not yet indexed. Report lags deployment.
- Public sitemap and 199 current canonical route responses inspected: all 200, self-canonical, titles unique; static HTML content and no orphans. Live inspection of insurer research and Medicare rehab article: crawl allowed, fetch successful, indexing allowed. Crawl stats healthy, 98% OK, no manual actions.
- Eight weak routes had a single linking canonical page: hypertension, kidney failure, GI bleeding, AFib, dyslipidemia, AKI, Providence Oregon assistance and career decisions. Rather than treating Google exclusion as proof of low quality, link these from relevant reader entry points, including the diagnosis directory and applicable related-guide paths. Link three higher-priority original/substantive articles including hospital-side Medicare Advantage and new insurer research.
- Make the skilled/custodial explainer a care-needs worksheet (distinct from the Medicare coverage question). Keep its stable URL, existing sources, dated review metadata, original illustrative example and calculator. Preserve the coverage article, glossary lookup and applied glossary article, rehab coverage and facility comparison, and all 199 canonical URLs; no evidence justifies mass retirement. Intentional redirects, canonical alternatives and noindex should remain as-is. No fabricated lastmod.
- Position complete original research before short research note in investing desk. Existing homepage, archive and five desks remain.
- Technical acceptance: generated canonical route inventory unchanged; complete build/test, valid links in prerender, at least three distinct canonical sources for each eight weak targets and three priority articles, responsive and keyboard-readable UI. Current-head CI and preview before production; verify live canonical responses and submit existing sitemap once. Revert PR if actual reader or search regressions occur.
- Business acceptance is separate: Google decides indexing. Compare exact URL-level coverage after 14-28 days, then page impressions/clicks over 28 days; compare cohort to rest of site, note report lag and recent site restructuring. No causal attribution or traffic promise.

## Specialist and executive review
| Lens | Finding |
| --- | --- |
| Orchestrator / operations | PASS - bounded reversible slice, no inventory loss |
| Context steward | PASS - current main and coverage snapshot, preserve founder editorial direction |
| Capability router | PASS - Search Console for private state, live HTTP and repository for technical truth |
| Executive strategy / finance | PASS - improve original work discovery, no spend or new content factory |
| Product management | PASS - care-needs checklist and next-read paths address specific reader tasks |
| Healthcare user research | WARN - no new user study; links avoid implying diagnoses, evaluate actual use |
| Information architecture | PASS - no unnecessary redirects; separate search intents; strengthen weak real links |
| UX design system | PASS - short accessible list with existing semantic tokens, original full feature first |
| Content/evidence integrity | PASS - existing source-supported material and review metadata retained; editorial restructuring not clinical re-review |
| Frontend engineering | PASS - shared declarative links, no client-only discovery |
| Systems architecture | PASS - existing article/guide rendering and route registry remain authoritative |
| Backend/data/security | NOT IMPLICATED - no backend, auth or data handling changes |
| Platform/DevOps | WARN - current-head CI, preview and hosted release must pass |
| SEO/discovery | PASS for target intent/implementation; indexing impact WARN until Google recrawls |
| Monetization/CRO | PASS - unchanged disabled ad controls, no synthetic promotion |
| Analytics/experimentation | WARN - future cohort results unknown; no new tracking or causal assertion |
| Accessibility/performance | PASS for simple native links and small static markup; check hosted rendering |
| Privacy/legal/user protection | PASS - no new patient data, medical decisions or securities advice |
| Publishing governance | PASS - sources, review ownership, existing authorship preserved; no new review-date claims |
| Quality/release | WARN - run gates before deployment |
| Adversarial red team | WARN - links cannot force indexation; avoid claiming diagnosis or approval, monitor results |
| Process improvement | PASS - executable prerender link regression check and dated cohort baseline |

Risk: low-to-moderate URL intent adjustment, no route change; 0/199 URLs removed (0%). Maintain baseline technical contracts, no claim of audience lift. If release fails revert the change or withhold merge; never submit a broken sitemap.

## Validation and inherited release warnings
- Local search-readiness: 199 canonical routes, 40 permanent redirects, zero search warnings. Eight weak targets now receive 3-6 distinct links; three priority articles receive 5-7. Mobile/desktop rendering and navigation and targeted axe/keyboard checks passed.
- Prior insurer feature browser certification run 50433557741 and prior advertising preparation run 50438801353 both measured 43 requests on the unrelated cost-sharing article against the existing 41-request budget. First recovery build measured 44; placed the reading module with the existing source-list module and restored 43 locally. All other measured budgets remain unchanged/passing; retain the 41-request guardrail and record the inherited debt rather than alter thresholds.
- Protected Vercel preview smoke workflow redirected to Vercel sign-in without a bypass secret. An authorized Vercel fetch verified all 11 equivalent route/content, canonical, robots, sitemap and header checks; do not change security configuration. Verify unprotected production with the existing smoke command.
