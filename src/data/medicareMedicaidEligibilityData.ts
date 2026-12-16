import { nationalScreenSources } from "./nationwideMagiRules";
import { vaMagiRules } from "@/lib/coverageNavigatorRules";
import { ncApplicationUrl, ncHomeCareUrl, ncMagiRules, ncWorkPolicyUrl } from "./northCarolinaCoverageRules";

export const ELIGIBILITY_LAST_REVIEWED = "2026-07-10";

export type OfficialSource = {
  id: string;
  title: string;
  url: string;
  effectiveDate: string;
  lastReviewed: string;
};

export const OFFICIAL_ELIGIBILITY_SOURCES = {
  medicareBefore65: {
    id: "medicare-before-65",
    title: "Medicare.gov: Getting Social Security benefits before 65",
    url: "https://www.medicare.gov/basics/get-started-with-medicare/before-65",
    effectiveDate: "Current federal guidance",
    lastReviewed: ELIGIBILITY_LAST_REVIEWED,
  },
  medicareEnrollmentTiming: {
    id: "medicare-enrollment-timing",
    title: "Medicare.gov: When can I sign up for Medicare?",
    url: "https://www.medicare.gov/basics/get-started-with-medicare/sign-up/when-can-i-sign-up-for-medicare",
    effectiveDate: "Current federal guidance",
    lastReviewed: ELIGIBILITY_LAST_REVIEWED,
  },
  medicareEsrd: {
    id: "medicare-esrd",
    title: "Medicare.gov: End-Stage Renal Disease coverage",
    url: "https://www.medicare.gov/basics/end-stage-renal-disease",
    effectiveDate: "Current federal guidance",
    lastReviewed: ELIGIBILITY_LAST_REVIEWED,
  },
  ssaDisabilityMedicare: {
    id: "ssa-disability-medicare",
    title: "SSA.gov: Medicare information for disability beneficiaries",
    url: "https://www.ssa.gov/disabilityresearch/wi/medicare.htm",
    effectiveDate: "Current federal guidance",
    lastReviewed: ELIGIBILITY_LAST_REVIEWED,
  },
  medicaidEligibility: {
    id: "medicaid-eligibility",
    title: "Medicaid.gov: Eligibility policy",
    url: "https://www.medicaid.gov/medicaid/eligibility-policy",
    effectiveDate: "Current federal and state framework",
    lastReviewed: ELIGIBILITY_LAST_REVIEWED,
  },
  medicaidBenefits: {
    id: "medicaid-benefits",
    title: "Medicaid.gov: Benefits states cover",
    url: "https://www.medicaid.gov/medicaid/benefits/mandatory-optional-medicaid-benefits",
    effectiveDate: "Federal coverage framework",
    lastReviewed: "2026-12-07",
  },
  ncExpansionBenefits: {
    id: "nc-expansion-benefits",
    title: "NC Medicaid: Expansion coverage and benefits",
    url: "https://medicaid.ncdhhs.gov/north-carolina-expands-medicaid",
    effectiveDate: "Current state guidance",
    lastReviewed: "2026-12-07",
  },
  medicaidStateContacts: {
    id: "medicaid-state-contacts",
    title: "Medicaid.gov: Official state Medicaid and CHIP contacts",
    url: "https://www.medicaid.gov/about-us/where-can-people-get-help-medicaid-chip",
    effectiveDate: "Current state contact directory",
    lastReviewed: ELIGIBILITY_LAST_REVIEWED,
  },
  medicareSavingsPrograms: {
    id: "medicare-savings-programs",
    title: "Medicare.gov: Medicare Savings Programs",
    url: "https://www.medicare.gov/basics/costs/help/medicare-savings-programs",
    effectiveDate: "2026 federal limits",
    lastReviewed: "2026-12-06",
  },
  medicaidLongTermCare: {
    id: "medicaid-long-term-care",
    title: "Medicaid.gov: Long-term services and supports",
    url: "https://www.medicaid.gov/medicaid/long-term-services-supports",
    effectiveDate: "Current federal and state framework",
    lastReviewed: ELIGIBILITY_LAST_REVIEWED,
  },
  ncAbdLimits: { id: "ncAbdLimits", title: "NC Medicaid: MA-2252 non-MAGI income and resource limits", url: "https://policies.ncdhhs.gov/wp-content/uploads/MA-2252-Non-MAGI-Income.pdf", effectiveDate: "April 1, 2026", lastReviewed: "2026-12-16" },
  ncAbdPolicy: { id: "ncAbdPolicy", title: "NC Medicaid: Basic eligibility requirements", url: "https://policies.ncdhhs.gov/document/2026-basic-medicaid-eligibility-requirements/", effectiveDate: "April 2026", lastReviewed: "2026-12-16" },
  scEligibility: { id: "scEligibility", title: "SC Healthy Connections: Program eligibility and income limits", url: "https://scdhhs.gov/members/program-eligibility-and-income-limits", effectiveDate: "2026 program schedules", lastReviewed: "2026-12-16" },
  vaAbd: { id: "vaAbd", title: "CoverVA: Aged, blind or disabled Medicaid", url: "https://coverva.dmas.virginia.gov/learn/coverage-for-adults/medicaid-for-persons-who-are-aged-blind-or-disabled-abd/", effectiveDate: "January 13, 2026", lastReviewed: "2026-12-16" },
  vaAbdFlyer: { id: "vaAbdFlyer", title: "CoverVA: 2026 ABD income and resource flyer", url: "https://coverva.dmas.virginia.gov/media/u0ueqohz/abd-flyer-2026-en-final.pdf", effectiveDate: "2026 schedule", lastReviewed: "2026-12-16" },
  vaEligibilityManual: { id: "vaEligibilityManual", title: "Virginia DMAS eligibility manual (M08, M11, M13, M14)", url: "https://dmas.virginia.gov/for-applicants/eligibility-guidance/eligibility-manual/", effectiveDate: "Current policy manual", lastReviewed: "2026-12-16" },
  ncMagi: {
    id: "ncMagi",
    title: "NC Medicaid: MA-3321 income limits",
    url: ncMagiRules.source,
    effectiveDate: "April 1, 2026 schedule",
    lastReviewed: "2026-12-04",
  },
  ncMagiMethod: {
    id: "ncMagiMethod",
    title: "NC Medicaid: MA-3306 household and income methodology",
    url: ncMagiRules.methodology,
    effectiveDate: "Current state manual",
    lastReviewed: "2026-12-04",
  },
  ncWork: {
    id: "ncWork",
    title: "NC Medicaid: Work and community engagement",
    url: ncWorkPolicyUrl,
    effectiveDate: "2027 transition guidance",
    lastReviewed: "2026-12-04",
  },
  ncApply: {
    id: "ncApply",
    title: "NC Medicaid: How to apply",
    url: ncApplicationUrl,
    effectiveDate: "Current state instructions",
    lastReviewed: "2026-12-04",
  },
  ncHomeCare: {
    id: "ncHomeCare",
    title: "NC Medicaid: CAP/DA home and community-based services",
    url: ncHomeCareUrl,
    effectiveDate: "Current state instructions",
    lastReviewed: "2026-12-04",
  },
  medicareCosts: {
    id: "medicareCosts", title: "Medicare.gov: Part A and Part B costs", url: "https://www.medicare.gov/basics/get-started-with-medicare/medicare-basics/what-does-medicare-cost",
    effectiveDate: "Current federal guidance", lastReviewed: "2026-12-06",
  },
  medicarePenalties: {
    id: "medicarePenalties", title: "Medicare.gov: Late enrollment penalties", url: "https://www.medicare.gov/basics/costs/medicare-costs/avoid-penalties",
    effectiveDate: "Current federal guidance", lastReviewed: "2026-12-06",
  },
  ssaEnroll: {
    id: "ssaEnroll", title: "SSA: Medicare sign-up and eligibility", url: "https://www.ssa.gov/medicare/sign-up",
    effectiveDate: "Current federal guidance", lastReviewed: "2026-12-06",
  },
  medicaidImmigration: {
    id: "medicaidImmigration", title: "CMS: Medicaid and CHIP immigration changes", url: "https://www.medicaid.gov/federal-policy-guidance/downloads/sho26001.pdf",
    effectiveDate: "October 1, 2026 Medicaid and CHIP changes", lastReviewed: "2026-12-06",
  },
  retroactive: {
    id: "retroactive", title: "CMS: Medicaid and CHIP enrollment and retroactive eligibility", url: "https://www.medicaid.gov/federal-policy-guidance/downloads/cib111826.pdf",
    effectiveDate: "January 1, 2027 retroactive eligibility changes", lastReviewed: "2026-12-06",
  },
  spouseProtection: {
    id: "spouseProtection", title: "Medicaid.gov: Spousal protections", url: "https://www.medicaid.gov/medicaid/eligibility-policy/spousal-impoverishment",
    effectiveDate: "Federal protections", lastReviewed: "2026-12-06",
  },
  estateRecovery: {
    id: "estateRecovery", title: "Medicaid.gov: Estate recovery", url: "https://www.medicaid.gov/medicaid/eligibility-policy/estate-recovery",
    effectiveDate: "Federal framework", lastReviewed: "2026-12-06",
  },
  magiIncome: {
    id: "magiIncome", title: "HealthCare.gov: Types of income to report", url: "https://www.healthcare.gov/income-and-household-information/income/",
    effectiveDate: "Federal income definitions", lastReviewed: "2026-12-06",
  },
  vaAdult: {
    id: "vaAdult", title: "CoverVA: Adult Medicaid age 19–64", url: vaMagiRules.source,
    effectiveDate: vaMagiRules.effectiveFrom, lastReviewed: vaMagiRules.lastVerified,
  },
  vaChild: {
    id: "vaChild", title: "CoverVA: Medicaid for children and FAMIS", url: vaMagiRules.childSource,
    effectiveDate: vaMagiRules.effectiveFrom, lastReviewed: vaMagiRules.lastVerified,
  },
  vaPregnancy: {
    id: "vaPregnancy", title: "CoverVA: Pregnancy and postpartum coverage", url: vaMagiRules.pregnancySource,
    effectiveDate: vaMagiRules.effectiveFrom, lastReviewed: vaMagiRules.lastVerified,
  },
  stateExpansion: {
    id: "stateExpansion", title: "CMS: Medicaid expansion status by state",
    url: "https://www.medicaid.gov/medicaid/map-element-medicaid-and-chip-enrollment",
    effectiveDate: "August 2026 status, published November 30, 2026", lastReviewed: "2026-12-06",
  },
  texasCaretaker: {
    id: "texasCaretaker", title: "Texas HHS: Medicaid for parents and caretakers",
    url: "https://www.hhs.texas.gov/services/health/medicaid-chip/medicaid-chip-programs-services/programs-children-adults-disabilities/programs-children-families/medicaid-parents-caretakers",
    effectiveDate: "Current application guidance", lastReviewed: "2026-12-06",
  },
  vaMagi: {
    id: "vaMagi", title: "Virginia DMAS MAGI eligibility manual", url: vaMagiRules.methodology,
    effectiveDate: "January 2026 edition", lastReviewed: vaMagiRules.lastVerified,
  },
  extraHelp: {
    id: "extraHelp",
    title: "Medicare.gov: Extra Help with drug costs",
    url: "https://www.medicare.gov/basics/costs/help/drug-costs",
    effectiveDate: "Current federal guidance",
    lastReviewed: "2026-12-04",
  },
  coverageStart: {
    id: "coverageStart",
    title: "Medicare.gov: When does coverage start?",
    url: "https://www.medicare.gov/basics/get-started-with-medicare/sign-up/when-does-medicare-coverage-start",
    effectiveDate: "Current federal guidance",
    lastReviewed: "2026-12-04",
  },
  marketplace: {
    id: "marketplace",
    title: "HealthCare.gov: Marketplace coverage when unemployed",
    url: "https://www.healthcare.gov/unemployed/marketplace-options/",
    effectiveDate: "Current federal guidance",
    lastReviewed: "2026-12-04",
  },
  nationalPoverty: { id: "nationalPoverty", title: "CMS: 2026 federal poverty guidelines and Medicare Savings Program standards", url: nationalScreenSources.poverty, effectiveDate: "2026", lastReviewed: "2026-12-16" },
  nationalChildren: { id: "nationalChildren", title: "KFF and Georgetown CCF: state officials’ child Medicaid and CHIP survey", url: nationalScreenSources.children, effectiveDate: "January 2026 survey", lastReviewed: "2026-12-16" },
  nationalPregnancy: { id: "nationalPregnancy", title: "KFF and Georgetown CCF: state officials’ pregnancy Medicaid and CHIP survey", url: nationalScreenSources.pregnancy, effectiveDate: "January 2026 survey", lastReviewed: "2026-12-16" },
  nationalAdults: { id: "nationalAdults", title: "KFF and Georgetown CCF: state officials’ adult Medicaid survey", url: nationalScreenSources.adults, effectiveDate: "January 2026 survey", lastReviewed: "2026-12-16" },
  georgiaPathways: { id: "georgiaPathways", title: "Georgia: Pathways eligibility FAQ", url: nationalScreenSources.georgia, effectiveDate: "2026", lastReviewed: "2026-12-16" },
  wisconsinBadgerCare: { id: "wisconsinBadgerCare", title: "Wisconsin: BadgerCare Plus income guidelines", url: nationalScreenSources.wisconsin, effectiveDate: "February 2026", lastReviewed: "2026-12-16" },
  communityEngagement: { id: "communityEngagement", title: "CMS: Community engagement rules", url: nationalScreenSources.communityEngagement, effectiveDate: "2027 transition", lastReviewed: "2026-12-16" },
  basicHealth: { id: "basicHealth", title: "CMS: Basic Health Program", url: nationalScreenSources.basicHealth, effectiveDate: "Current federal guidance", lastReviewed: "2026-12-16" },
  regionalExtraHelp: { id: "regionalExtraHelp", title: "Medicare: 2026 regional Extra Help amounts", url: nationalScreenSources.extraHelp, effectiveDate: "2026", lastReviewed: "2026-12-16" },
} satisfies Record<string, OfficialSource>;

export const FEDERAL_ELIGIBILITY_RULES = {
  medicareAge: {
    value: 65,
    unit: "years",
    effectiveDate: "Current federal rule",
    sourceUrl: OFFICIAL_ELIGIBILITY_SOURCES.medicareEnrollmentTiming.url,
    lastReviewed: ELIGIBILITY_LAST_REVIEWED,
  },
  disabilityMedicareWait: {
    value: 24,
    unit: "months of Social Security disability benefit entitlement",
    effectiveDate: "Current federal rule",
    sourceUrl: OFFICIAL_ELIGIBILITY_SOURCES.ssaDisabilityMedicare.url,
    lastReviewed: ELIGIBILITY_LAST_REVIEWED,
  },
  extraHelp2026: {
    effectiveFrom: "2026-01-01", reviewBefore: "2027-01-01",
    sourceUrl: OFFICIAL_ELIGIBILITY_SOURCES.extraHelp.url,
    individual: { income: 23940, resources: 18090 },
    marriedCouple: { income: 32460, resources: 36100 },
  },
  medicareSavingsPrograms2026: {
    effectiveDate: "2026",
    sourceUrl: OFFICIAL_ELIGIBILITY_SOURCES.medicareSavingsPrograms.url,
    lastReviewed: ELIGIBILITY_LAST_REVIEWED,
    individual: {
      qmbMonthlyIncome: 1350,
      slmbMonthlyIncome: 1616,
      qiMonthlyIncome: 1816,
      standardResourceLimit: 9950,
    },
    marriedCouple: {
      qmbMonthlyIncome: 1824,
      slmbMonthlyIncome: 2184,
      qiMonthlyIncome: 2455,
      standardResourceLimit: 14910,
    },
  },
} as const;

export type StateCode =
  | "AL" | "AK" | "AZ" | "AR" | "CA" | "CO" | "CT" | "DE" | "DC" | "FL"
  | "GA" | "HI" | "ID" | "IL" | "IN" | "IA" | "KS" | "KY" | "LA" | "ME"
  | "MD" | "MA" | "MI" | "MN" | "MS" | "MO" | "MT" | "NE" | "NV" | "NH"
  | "NJ" | "NM" | "NY" | "NC" | "ND" | "OH" | "OK" | "OR" | "PA" | "RI"
  | "SC" | "SD" | "TN" | "TX" | "UT" | "VT" | "VA" | "WA" | "WV" | "WI"
  | "WY";

export type StateMedicaidLink = {
  code: StateCode;
  name: string;
  agencyName: string;
  officialUrl: string;
  directorySourceUrl: string;
  lastReviewed: string;
};

const STATE_DIRECTORY_SOURCE = OFFICIAL_ELIGIBILITY_SOURCES.medicaidStateContacts.url;

export const STATE_MEDICAID_LINKS: StateMedicaidLink[] = [
  { code: "AL", name: "Alabama", agencyName: "Alabama Medicaid", officialUrl: "https://medicaid.alabama.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "AK", name: "Alaska", agencyName: "Alaska Medicaid", officialUrl: "https://health.alaska.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "AZ", name: "Arizona", agencyName: "Arizona Health Care Cost Containment System", officialUrl: "https://www.azahcccs.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "AR", name: "Arkansas", agencyName: "Arkansas Medicaid", officialUrl: "https://humanservices.arkansas.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "CA", name: "California", agencyName: "California Department of Health Care Services", officialUrl: "https://www.dhcs.ca.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "CO", name: "Colorado", agencyName: "Health First Colorado", officialUrl: "https://www.healthfirstcolorado.com/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "CT", name: "Connecticut", agencyName: "Connecticut Medicaid / HUSKY Health", officialUrl: "https://portal.ct.gov/husky", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: "2026-12-06" },
  { code: "DE", name: "Delaware", agencyName: "Delaware Medicaid & Medical Assistance", officialUrl: "https://dhss.delaware.gov/dss/division-of-social-services/medical-assistance-programs/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: "2026-12-06" },
  { code: "DC", name: "District of Columbia", agencyName: "DC Medicaid", officialUrl: "https://districtdirect.dc.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "FL", name: "Florida", agencyName: "Florida Medicaid", officialUrl: "https://ahca.myflorida.com/medicaid", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "GA", name: "Georgia", agencyName: "Georgia Medicaid", officialUrl: "https://medicaid.georgia.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "HI", name: "Hawaii", agencyName: "Hawaii Med-QUEST Division", officialUrl: "https://medquest.hawaii.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "ID", name: "Idaho", agencyName: "Idaho Department of Health & Welfare", officialUrl: "https://healthandwelfare.idaho.gov/services-programs/medicaid-health", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "IL", name: "Illinois", agencyName: "Illinois Department of Healthcare and Family Services", officialUrl: "https://hfs.illinois.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "IN", name: "Indiana", agencyName: "Indiana Medicaid", officialUrl: "https://www.in.gov/medicaid/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "IA", name: "Iowa", agencyName: "Iowa Medicaid", officialUrl: "https://hhs.iowa.gov/programs/welcome-iowa-medicaid", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "KS", name: "Kansas", agencyName: "KanCare", officialUrl: "https://www.kancare.ks.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "KY", name: "Kentucky", agencyName: "Kentucky Medicaid", officialUrl: "https://www.chfs.ky.gov/agencies/dms/Pages/default.aspx", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "LA", name: "Louisiana", agencyName: "Healthy Louisiana", officialUrl: "https://ldh.la.gov/medicaid", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "ME", name: "Maine", agencyName: "MaineCare", officialUrl: "https://www.maine.gov/dhhs/oms", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "MD", name: "Maryland", agencyName: "Maryland Medicaid", officialUrl: "https://health.maryland.gov/mmcp/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "MA", name: "Massachusetts", agencyName: "MassHealth", officialUrl: "https://www.mass.gov/masshealth", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "MI", name: "Michigan", agencyName: "Michigan Medicaid", officialUrl: "https://www.michigan.gov/mdhhs/assistance-programs/medicaid", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "MN", name: "Minnesota", agencyName: "Minnesota Department of Human Services", officialUrl: "https://mn.gov/dhs/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "MS", name: "Mississippi", agencyName: "Mississippi Division of Medicaid", officialUrl: "https://medicaid.ms.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "MO", name: "Missouri", agencyName: "MO HealthNet", officialUrl: "https://mydss.mo.gov/healthcare", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "MT", name: "Montana", agencyName: "Montana Medicaid", officialUrl: "https://dphhs.mt.gov/healthcare/apply", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: "2026-12-06" },
  { code: "NE", name: "Nebraska", agencyName: "Nebraska Medicaid and Long-Term Care", officialUrl: "https://dhhs.ne.gov/Pages/Medicaid-and-Long-Term-Care.aspx", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "NV", name: "Nevada", agencyName: "Nevada Medicaid", officialUrl: "https://www.dss.nv.gov/programs/Medicaid/apply-for-assistance/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: "2026-12-06" },
  { code: "NH", name: "New Hampshire", agencyName: "New Hampshire Medicaid", officialUrl: "https://www.dhhs.nh.gov/programs-services/medicaid", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "NJ", name: "New Jersey", agencyName: "NJ FamilyCare", officialUrl: "https://www.njfamilycare.org/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "NM", name: "New Mexico", agencyName: "New Mexico Health Care Authority", officialUrl: "https://yes.nm.gov/nmhr/s/yesnm-how-to-apply?language=en_US", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: "2026-12-16" },
  { code: "NY", name: "New York", agencyName: "New York State Medicaid", officialUrl: "https://www.health.ny.gov/health_care/medicaid/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "NC", name: "North Carolina", agencyName: "NC Medicaid", officialUrl: "https://medicaid.ncdhhs.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "ND", name: "North Dakota", agencyName: "North Dakota Medicaid", officialUrl: "https://www.hhs.nd.gov/healthcare/medicaid", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "OH", name: "Ohio", agencyName: "Ohio Department of Medicaid", officialUrl: "https://medicaid.ohio.gov/families-and-individuals/coverage/01-how-to-apply", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: "2026-12-06" },
  { code: "OK", name: "Oklahoma", agencyName: "Oklahoma Health Care Authority", officialUrl: "https://oklahoma.gov/ohca.html", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "OR", name: "Oregon", agencyName: "Oregon Health Plan", officialUrl: "https://www.oregon.gov/oha/hsd/ohp/pages/index.aspx", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "PA", name: "Pennsylvania", agencyName: "Pennsylvania Medical Assistance", officialUrl: "https://www.dhs.pa.gov/Services/Assistance/Pages/Medical-Assistance.aspx", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "RI", name: "Rhode Island", agencyName: "Rhode Island Medicaid", officialUrl: "https://staycovered.ri.gov/apply-medicaid", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: "2026-12-06" },
  { code: "SC", name: "South Carolina", agencyName: "South Carolina Healthy Connections Medicaid", officialUrl: "https://www.scdhhs.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "SD", name: "South Dakota", agencyName: "South Dakota Medicaid", officialUrl: "https://dss.sd.gov/medicaid/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "TN", name: "Tennessee", agencyName: "TennCare", officialUrl: "https://www.tn.gov/tenncare.html", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "TX", name: "Texas", agencyName: "Texas Medicaid and CHIP", officialUrl: "https://www.hhs.texas.gov/services/health/medicaid-chip", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "UT", name: "Utah", agencyName: "Utah Medicaid", officialUrl: "https://medicaid.utah.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "VT", name: "Vermont", agencyName: "Vermont Medicaid", officialUrl: "https://dvha.vermont.gov/members/medicaid", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "VA", name: "Virginia", agencyName: "Virginia Department of Medical Assistance Services", officialUrl: "https://www.dmas.virginia.gov/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "WA", name: "Washington", agencyName: "Washington Apple Health", officialUrl: "https://www.hca.wa.gov/free-or-low-cost-health-care/apple-health-medicaid-coverage", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "WV", name: "West Virginia", agencyName: "West Virginia Medicaid", officialUrl: "https://bms.wv.gov/members/applying-healthcare", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: "2026-12-06" },
  { code: "WI", name: "Wisconsin", agencyName: "Wisconsin Medicaid", officialUrl: "https://www.dhs.wisconsin.gov/medicaid/index.htm", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
  { code: "WY", name: "Wyoming", agencyName: "Wyoming Medicaid", officialUrl: "https://health.wyo.gov/healthcarefin/medicaid/", directorySourceUrl: STATE_DIRECTORY_SOURCE, lastReviewed: ELIGIBILITY_LAST_REVIEWED },
];

export const getStateMedicaidLink = (code: StateCode | "") =>
  STATE_MEDICAID_LINKS.find((state) => state.code === code);

export const NON_EXPANSION_STATES: readonly StateCode[] = [
  "AL", "FL", "GA", "KS", "MS", "SC", "TN", "TX", "WI", "WY",
];
