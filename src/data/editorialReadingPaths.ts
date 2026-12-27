import { ADDITIONAL_DIAGNOSIS_GUIDES } from "./conditionGuideCatalog";

type ReadingLink = { href: string; label: string };
type ReadingPath = { heading?: string; links: readonly ReadingLink[] };
const article = (slug: string, label: string): ReadingLink => ({ href: "/articles/" + slug, label });
const diagnosis = (slug: string, label: string): ReadingLink => ({
  href: "/patients-families/diagnosis-explained/" + slug, label,
});
const insurer = article("illusion-of-pricing-power-health-insurers", "The illusion of pricing power: health insurer economics");
const hospitalSide = article("what-medicare-advantage-looks-like-from-hospital-side", "Medicare Advantage from the hospital side");
const rehab = article("does-medicare-cover-rehab-after-hospital-stay", "Does Medicare cover rehab after a hospital stay?");
const careCoverage = article("does-medicare-cover-long-term-care", "Does Medicare cover long-term care?");
const careChecklist = article("long-term-care-and-custodial-care", "Skilled care vs. custodial care: make a care-needs checklist");
const safeDischarge = article("safe-hospital-discharge-first-72-hours", "Preparing for the first 72 hours after discharge");
const affordability = article("check-hospital-financial-assistance-before-paying", "Check hospital financial assistance before paying");
const providence = { href: "/hospital-financial-assistance/providence-oregon", label: "Providence Oregon: an example of a hospital assistance policy" };
const careers = { href: "/healthcare-workers/career-decisions", label: "Healthcare career decisions and job-offer resources" };
const bloodThinner = article("blood-thinner-safety-before-going-home", "Blood thinner safety before going home");
const afib = diagnosis("atrial-fibrillation", "Atrial fibrillation, explained");
const gi = diagnosis("gastrointestinal-bleeding", "Gastrointestinal bleeding, explained");
const hypertension = diagnosis("hypertension", "High blood pressure, explained");
const cholesterol = diagnosis("dyslipidemia", "High cholesterol, explained");
const aki = diagnosis("acute-kidney-injury", "Acute kidney injury, explained");
const kidney = diagnosis("kidney-failure", "Kidney failure, explained");
const heart = diagnosis("heart-failure", "Heart failure, explained");

// Curated reading paths; never imply that reading one diagnosis establishes another.
export const EDITORIAL_READING_PATHS: Readonly<Record<string, ReadingPath>> = {
  "/articles/medicare-negotiated-drug-prices-2027": {links:[article("medicare-medicaid-changes-january-2027", "What else changes for Medicare in January 2027?"), article("from-the-bedside-medicare-prescription-cost", "Why medication affordability matters after discharge")]},
  "/articles/health-insurance-medical-loss-ratio-profit-margin": {links:[insurer, hospitalSide, article("prior-authorization-explained", "How prior authorization works")]},
  "/articles/illusion-of-pricing-power-health-insurers": {links:[article("health-insurance-medical-loss-ratio-profit-margin", "Latest company medical-cost ratio comparison"), hospitalSide]},
  "/articles/medicare-medicaid-changes-january-2027": {links:[article("medicare-negotiated-drug-prices-2027", "Compare all 15 Medicare negotiated drug prices for 2027")]},
  "/articles/from-the-bedside-medicare-prescription-cost": {links:[article("medicare-negotiated-drug-prices-2027", "Check the 2027 negotiated drug prices")]},
  "/articles/diagnosis-explained": {
    heading: "Find a guide for a diagnosis your care team discussed",
    links: [heart, diagnosis("copd", "COPD, explained"), ...ADDITIONAL_DIAGNOSIS_GUIDES.map(g => ({ href: g.route, label: g.diagnosis }))],
  },
  "/articles/why-am-i-getting-a-blood-thinner-in-the-hospital": {
    heading: "If your care team discussed a related diagnosis", links: [afib, gi],
  },
  "/articles/blood-thinner-safety-before-going-home": {
    heading: "If your care team discussed a related diagnosis", links: [afib, gi],
  },
  "/articles/heart-failure-plan-after-discharge": {
    heading: "If your care team discussed another diagnosis", links: [heart, hypertension, kidney],
  },
  "/patients-families/diagnosis-explained/acute-kidney-injury": {
    heading: "If kidney failure or another diagnosis has also been discussed", links: [kidney, hypertension],
  },
  "/patients-families/diagnosis-explained/kidney-failure": {
    heading: "Understanding related diagnoses", links: [aki, hypertension],
  },
  "/patients-families/diagnosis-explained/hypertension": {
    heading: "If your care team discussed another diagnosis", links: [cholesterol, kidney, heart],
  },
  "/patients-families/diagnosis-explained/dyslipidemia": {
    heading: "If your care team discussed high blood pressure", links: [hypertension],
  },
  "/patients-families/diagnosis-explained/atrial-fibrillation": {
    heading: "Related medication education", links: [bloodThinner, gi],
  },
  "/patients-families/diagnosis-explained/gastrointestinal-bleeding": {
    heading: "If your care team discussed blood thinners or atrial fibrillation", links: [bloodThinner, afib],
  },
  "/articles/what-medicare-advantage-looks-like-from-hospital-side": { links: [insurer, rehab] },
  "/articles/what-happens-while-hospital-is-waiting-on-insurance": { links: [hospitalSide, safeDischarge] },
  "/articles/why-hospitals-care-about-length-of-stay": { links: [hospitalSide, insurer] },
  "/articles/why-just-send-them-to-rehab-is-not-simple": { links: [rehab, hospitalSide] },
  "/articles/does-medicare-cover-rehab-after-hospital-stay": { links: [hospitalSide, careCoverage] },
  "/articles/home-with-family-is-not-a-free-care-plan": { links: [careChecklist, safeDischarge] },
  "/articles/medically-ready-is-not-the-same-as-ready-for-home": { links: [safeDischarge, careChecklist] },
  "/articles/long-term-care-and-custodial-care": { heading: "Next: check coverage and caregiver capacity", links: [careCoverage, article("home-with-family-is-not-a-free-care-plan", "Why home with family is not a free care plan")] },
  "/articles/does-medicare-cover-long-term-care": { links: [careChecklist] },
  "/articles/20-dollar-tylenol-hospital-prices": { links: [affordability] },
  "/articles/check-hospital-financial-assistance-before-paying": { heading: "See a real policy example", links: [providence] },
  "/articles/what-nonprofit-hospital-actually-means": { heading: "Financial assistance in practice", links: [affordability, providence] },
  "/articles/how-healthcare-workers-should-compare-job-offers": { links: [careers, { href: "/healthcare-workers/paycheck-tools", label: "Compare your base pay and paycheck deductions" }] },
  "/articles/savings-rate-that-actually-changes-your-life": { heading: "Put your savings rate in context", links: [{ href: "/healthcare-workers/paycheck-tools", label: "Work through your healthcare paycheck" }] },
  "/articles/earn-more-without-burning-out-bedside": { links: [careers] },
  "/articles/plain-english-glossary": { heading: "Look up a specific term", links: [{ href: "/glossary", label: "Browse the healthcare finance glossary" }] },
};
