// January 2026 survey of state Medicaid/CHIP officials (KFF + Georgetown CCF).
// Values are effective screening percentages, already including the applicable
// 5-percentage-point disregard. Child values are age-specific upper limits
// across Medicaid and CHIP (including CHIP-funded Medicaid), not guaranteed
// full Medicaid limits. Pregnancy uses Medicaid or direct pregnancy CHIP,
// excluding the distinct from-conception-to-end-of-pregnancy (FCEP) program.
import type { StateCode } from "./medicareMedicaidEligibilityData";

type Percentages = readonly [underOne: number, ageOneToFive: number, ageSixToEighteen: number, pregnancy: number];
export const stateMagiPercentages = {
  AL: [317,317,317,146], AK: [208,208,208,230], AZ: [230,230,230,161],
  AR: [216,216,216,214], CA: [266,266,266,213], CO: [265,265,265,260],
  CT: [323,323,323,263], DE: [217,217,217,217], DC: [324,324,324,324],
  FL: [215,215,215,196], GA: [252,252,252,225], HI: [313,313,313,196],
  ID: [190,190,190,138], IL: [318,318,318,213], IN: [255,255,255,213],
  IA: [307,307,307,220], KS: [255,255,255,171], KY: [218,218,218,218],
  LA: [255,255,255,138], ME: [305,305,305,214], MD: [322,322,322,264],
  MA: [305,305,305,205], MI: [217,217,217,200], MN: [288,280,280,283],
  MS: [214,214,214,199], MO: [305,305,305,305], MT: [266,266,266,162],
  NE: [218,218,218,199], NV: [205,205,205,205], NH: [323,323,323,201],
  NJ: [355,355,355,205], NM: [305,305,245,255], NY: [405,405,405,223],
  NC: [216,216,216,201], ND: [205,205,205,175], OH: [211,211,211,205],
  OK: [210,210,210,210], OR: [305,305,305,190], PA: [319,319,319,220],
  RI: [266,266,266,258], SC: [213,213,213,199], SD: [209,209,209,138],
  TN: [255,255,255,255], TX: [206,206,206,203], UT: [205,205,205,144],
  VT: [317,317,317,213], VA: [205,205,205,205], WA: [317,317,317,215],
  WV: [305,305,305,305], WI: [306,306,306,306], WY: [205,205,205,159],
} as const satisfies Record<StateCode, Percentages>;

// Parent/caretaker values in non-expansion states are survey approximations
// for a family of three ONLY; many actual thresholds are fixed dollar amounts.
export const caretakerFamilyOfThree = {
  AL:18, FL:26, KS:38, MS:21, SC:67, TN:105, TX:15, WY:43,
} as const;

export const nationalMagiWindow = {
  from: "2026-04-01", reviewBefore: "2027-01-01", surveyDate: "January 2026",
  lastReviewed: "2026-12-16",
} as const;

export const nationalScreenSources = {
  poverty: "https://www.medicaid.gov/federal-policy-guidance/downloads/cib01232026.pdf",
  children: "https://www.kff.org/affordable-care-act/state-indicator/medicaid-and-chip-income-eligibility-limits-for-children-as-a-percent-of-the-federal-poverty-level/",
  pregnancy: "https://www.kff.org/affordable-care-act/state-indicator/medicaid-and-chip-income-eligibility-limits-for-pregnant-women-as-a-percent-of-the-federal-poverty-level/",
  adults: "https://www.kff.org/affordable-care-act/state-indicator/medicaid-income-eligibility-limits-for-adults-as-a-percent-of-the-federal-poverty-level/",
  georgia: "https://pathways.georgia.gov/about-pathways/faqs",
  wisconsin: "https://www.dhs.wisconsin.gov/badgercareplus/fpl.htm",
  communityEngagement: "https://www.medicaid.gov/resources-for-states/working-families-tax-cut-legislation/community-engagement",
  basicHealth: "https://www.medicaid.gov/basic-health-program",
  extraHelp: "https://www.medicare.gov/publications/11109-your-guide-to-medicare-prescription-drug-coverage.pdf",
} as const;

// HHS 2026 annual poverty guidelines; additional family members are linear.
export function povertyGuideline2026(state: StateCode, size: number) {
  const [first, additional] = state === "AK" ? [19950,7100] : state === "HI" ? [18360,6530] : [15960,5680];
  return first + (size - 1) * additional;
}

export function adultScreenPercent(state: StateCode): number | null {
  if (state === "GA" || state === "WI") return 100;
  if (state in caretakerFamilyOfThree) return null;
  return 138;
}
