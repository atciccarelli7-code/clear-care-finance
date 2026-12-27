import type { PublisherArticleReview } from "./publisherArticleReviews";

const REVIEWED_AT = "2026-07-31";
const STANDARD_NEXT_REVIEW = "2027-01-31";
const SENSITIVE_NEXT_REVIEW = "2026-10-31";

type ReviewTiming = {
  reviewedAt?: string;
  nextReviewAt?: string;
};

const eligible = (
  slug: string,
  contentTier: "flagship" | "substantial" = "substantial",
  timing: ReviewTiming = {},
): PublisherArticleReview => ({
  slug,
  route: `/articles/${slug}`,
  disposition: "ad-eligible",
  contentTier,
  reviewedAt: timing.reviewedAt ?? REVIEWED_AT,
  nextReviewAt: timing.nextReviewAt ?? STANDARD_NEXT_REVIEW,
  reviewScope:
    "Publisher-value review covering authoritative sources, original explanatory depth, practical decision support, distinct search intent, and suitability for light advertising outside sensitive or interactive contexts.",
  reason:
    "Affirmatively reviewed publisher article with authoritative sources, original explanatory depth, practical decision support, and no interactive or sensitive workflow context.",
});

const sensitive = (slug: string, timing: ReviewTiming = {}): PublisherArticleReview => ({
  slug,
  route: `/articles/${slug}`,
  disposition: "ad-free-sensitive",
  contentTier: "standard",
  reviewedAt: timing.reviewedAt ?? REVIEWED_AT,
  nextReviewAt: timing.nextReviewAt ?? SENSITIVE_NEXT_REVIEW,
  reviewScope:
    "Publisher-suitability review covering patient sensitivity, Medicare or Medicaid context, medication and discharge safety, coverage denials, financial assistance, and risk of advertising near consequential healthcare decisions.",
  reason:
    "Affirmatively reviewed but kept ad-free because the article addresses a sensitive patient, medication, discharge, Medicare, Medicaid, denial, or financial-assistance decision.",
});

const editorial = (slug: string, reason: string): PublisherArticleReview => ({
  slug,
  route: `/articles/${slug}`,
  disposition: "ad-free-editorial",
  contentTier: "standard",
  reviewedAt: REVIEWED_AT,
  nextReviewAt: SENSITIVE_NEXT_REVIEW,
  reviewScope:
    "Publisher-suitability review covering standalone explanatory value, duplication, navigation dependence, freshness burden, and commercial-presentation risk.",
  reason,
});

const legacy = (slug: string, reason: string): PublisherArticleReview => ({
  ...editorial(slug, reason),
  nextReviewAt: STANDARD_NEXT_REVIEW,
  includeArticleReviewMetadata: true,
});

export const PUBLISHER_ARTICLE_REVIEWS: PublisherArticleReview[] = [
  sensitive("medicare-negotiated-drug-prices-2027", { reviewedAt: "2026-12-27", nextReviewAt: "2027-03-01" }),
  { ...editorial("health-insurance-medical-loss-ratio-profit-margin", "Company financial explanation with embedded educational model; deliberately ad-free."), reviewedAt: "2026-12-27", nextReviewAt: "2027-03-01", includeArticleReviewMetadata: true },
  { ...editorial("illusion-of-pricing-power-health-insurers", "Independent equity opinion and dated financial analysis; deliberately ad-free."), reviewedAt: "2026-12-18", nextReviewAt: "2027-02-28", includeArticleReviewMetadata: true },
  sensitive("what-medicare-advantage-looks-like-from-hospital-side", { reviewedAt: "2026-09-29", nextReviewAt: "2027-01-15" }),
  sensitive("patient-in-the-bed-and-patient-in-the-chart", { reviewedAt: "2026-09-08", nextReviewAt: "2027-03-08" }),
  sensitive("what-happens-while-hospital-is-waiting-on-insurance", { reviewedAt: "2026-09-08", nextReviewAt: "2027-01-15" }),
  sensitive("medically-ready-is-not-the-same-as-ready-for-home", { reviewedAt: "2026-09-08", nextReviewAt: "2027-03-08" }),
  eligible("why-hospitals-become-the-systems-shock-absorber", "flagship", { reviewedAt: "2026-08-30", nextReviewAt: "2027-02-28" }),
  sensitive("home-with-family-is-not-a-free-care-plan", { reviewedAt: "2026-08-30", nextReviewAt: "2026-11-30" }),
  eligible("20-dollar-tylenol-hospital-prices", "flagship", { reviewedAt: "2026-08-29", nextReviewAt: "2027-02-28" }),
  eligible("what-nonprofit-hospital-actually-means", "substantial", { reviewedAt: "2026-12-13", nextReviewAt: "2027-02-28" }),
  sensitive("why-hospitals-care-about-length-of-stay", { reviewedAt: "2026-08-29", nextReviewAt: "2027-02-28" }),
  sensitive("why-just-send-them-to-rehab-is-not-simple", { reviewedAt: "2026-08-29", nextReviewAt: "2026-11-30" }),
  eligible("what-employer-benefit-changes-should-i-compare"),
  eligible("how-much-should-a-nurse-put-in-403b-per-paycheck"),
  eligible("how-hospital-403b-matching-works"),
  eligible("how-to-pick-retirement-investments-at-work"),
  eligible("healthcare-worker-money-map"),
  legacy("how-healthcare-workers-can-invest-without-picking-stocks", "Legacy investing guide with a broad index-fund focus."),
  legacy("savings-rate-that-actually-changes-your-life", "Legacy savings-rate guide with broad personal-finance intent."),
  eligible("roth-vs-traditional-403b-healthcare-workers"),
  legacy("can-healthcare-workers-reach-financial-independence", "Legacy financial-independence guide with broad personal-finance intent."),
  legacy("cash-vs-investing-when-you-feel-behind", "Legacy cash-versus-investing guide with broad personal-finance intent."),
  legacy("can-you-live-off-dividends-passive-income-guide", "Legacy dividend-income guide with broad investing intent and a shift-income example."),
  eligible("money-stress-after-hard-shift"),
  eligible("earn-more-without-burning-out-bedside"),
  legacy("managing-money-has-never-been-easier-or-harder", "Legacy personal-finance essay covering broad digital spending and saving habits."),
  legacy("use-credit-cards-without-credit-card-debt", "Legacy credit-card habits guide with broad personal-finance intent."),
  eligible("open-enrollment-mistakes-healthcare-workers"),
  eligible("premium-deductible-out-of-pocket-open-enrollment"),
  eligible("spouse-family-health-insurance-open-enrollment"),
  eligible("prescription-coverage-open-enrollment-checklist"),
  eligible("network-checklist-open-enrollment"),
  eligible("disability-insurance-healthcare-workers-open-enrollment"),
  eligible("employer-life-insurance-open-enrollment"),
  eligible("accident-critical-illness-hospital-indemnity-open-enrollment"),
  eligible("dental-vision-insurance-open-enrollment"),
  eligible("health-fsa-vs-dependent-care-fsa"),
  eligible("open-enrollment-paycheck-impact"),
  eligible("beneficiaries-open-enrollment-checklist"),
  eligible("how-healthcare-workers-should-compare-job-offers"),
  eligible("why-one-hospital-visit-can-create-multiple-bills"),
  eligible("facility-fee-vs-professional-fee"),
  eligible("in-network-hospital-out-of-network-bills"),
  eligible("allowed-amount-medical-bills"),
  eligible("hsa-vs-fsa-healthcare-workers"),
  eligible("backup-care-plans-for-busy-healthcare-workers"),
  eligible("deductible-copay-coinsurance-out-of-pocket-max", "flagship"),
  eligible("how-to-read-an-eob", "flagship"),
  eligible("why-er-visit-is-expensive"),
  eligible("hospital-cafe-habit"),
  eligible("burnout-overspending-overeating"),
  sensitive("does-medicare-cover-long-term-care"),
  sensitive("does-medicare-cover-rehab-after-hospital-stay"),
  sensitive("medicare-vs-medicaid-what-is-the-difference"),
  sensitive("what-does-medicare-not-cover"),
  sensitive("why-do-i-still-owe-money-with-medicare"),
  sensitive("from-the-bedside-medicare-prescription-cost"),
  sensitive("from-the-bedside-long-term-care-medicaid-hospital-delay"),
  sensitive("why-am-i-getting-a-blood-thinner-in-the-hospital"),
  sensitive("why-did-the-hospital-stop-or-change-my-home-medications"),
  sensitive("safe-hospital-discharge-first-72-hours"),
  sensitive("blood-thinner-safety-before-going-home"),
  sensitive("copd-recovery-after-hospital"),
  sensitive("heart-failure-plan-after-discharge"),
  sensitive("new-home-oxygen-nebulizer-guide"),
  sensitive("observation-vs-inpatient-status", { reviewedAt: "2026-12-27", nextReviewAt: "2027-03-01" }),
  sensitive("prior-authorization-explained"),
  sensitive("check-hospital-financial-assistance-before-paying"),
  sensitive("insurance-is-future-planning"),
  sensitive("medicare-advantage-vs-original-medicare-2026"),
  sensitive("medicare-medicaid-changes-january-2027"),
  sensitive("medicare-options-explained"),
  sensitive("discharge-coverage-guide"),
  sensitive("short-term-rehab-after-hospital"),
  sensitive("home-health-after-discharge"),
  sensitive("durable-medical-equipment-after-discharge"),
  sensitive("long-term-care-and-custodial-care"),
  sensitive("medicaid-dual-eligibility-ltss", { reviewedAt: "2026-11-24", nextReviewAt: "2027-01-01" }),
  editorial(
    "diagnosis-explained",
    "Reviewed and kept ad-free because it explains the publication system rather than serving as a standalone decision-support article.",
  ),
  editorial(
    "obbb-overtime-tax-deduction-healthcare-workers",
    "Reviewed and kept ad-free pending a dedicated current-law tax review before any publisher monetization.",
  ),
  editorial(
    "workplace-benefits-definitions",
    "Reviewed and kept ad-free because the current page is definition-led reference content rather than sufficiently layered publisher inventory.",
  ),
  editorial(
    "plain-english-glossary",
    "Reviewed and kept ad-free because it duplicates glossary-style reference intent and is not standalone publisher inventory.",
  ),
  editorial(
    "healthcare-worker-discounts",
    "Reviewed and kept ad-free because the directory-like discount intent creates navigation and commercial-presentation risk.",
  ),
];
