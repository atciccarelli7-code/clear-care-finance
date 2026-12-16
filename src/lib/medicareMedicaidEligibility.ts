import { adultScreenPercent, caretakerFamilyOfThree, nationalMagiWindow, povertyGuideline2026 } from "@/data/nationwideMagiRules";
import { screenNationalMagiIncome } from "@/lib/nationwideMagiScreen";
import { getAbdRule, screenStateAbd, type AbdUnit } from "@/data/stateAbdRules";
import { ncMagiRules } from "@/data/northCarolinaCoverageRules";
import { emptyHousehold, estimateMagiHousehold, type HouseholdAnswers } from "@/lib/coverageHousehold";
import {
  federalMspWindow, localPolicyDate, medicareInitialEnrollmentWindow, screenNcMagiIncome, screenVaMagiIncome, vaMagiRules,
  type IncomeComparison, type NcMagiPath,
} from "@/lib/coverageNavigatorRules";
import {
  FEDERAL_ELIGIBILITY_RULES,
  OFFICIAL_ELIGIBILITY_SOURCES,
  getStateMedicaidLink,
  NON_EXPANSION_STATES,
  type OfficialSource,
  type StateCode,
} from "@/data/medicareMedicaidEligibilityData";

export type YesNoNotSure = "yes" | "no" | "not-sure";
export type MedicareCondition = "als" | "esrd" | "neither" | "not-sure";
export type IncomePeriod = "weekly" | "biweekly" | "semimonthly" | "monthly" | "annual";
export type MspApplicationUnit = "individual" | "married-couple" | "not-sure";

export const magiIncomeSources = {
  wages: "Wages or salary before tax withholding",
  selfEmployment: "Self-employment profit after business expenses",
  retirement: "Social Security retirement",
  ssdi: "Social Security Disability Insurance (SSDI)",
  pension: "Taxable pensions and retirement withdrawals",
  unemployment: "Unemployment payments",
  investments: "Investment income, including tax-exempt interest",
  other: "Other income the agency counts",
  ssi: "Supplemental Security Income (SSI)",
} as const;

type MagiIncomeSource = keyof typeof magiIncomeSources;

export function sumMagiIncome(items: NonNullable<EligibilityAnswers["incomeItems"]>) {
  const amounts = Object.entries(items);
  if (!amounts.length || amounts.some(([, value]) => !isKnownAmount(value))) return null;
  const total = amounts.reduce((sum, [source, amount]) => source === "ssi" ? sum : sum + amount, 0);
  return isKnownAmount(total) ? total : null;
}

export type EligibilityAnswers = {
  abdUnit: AbdUnit;
  abdMonthlyIncome: number | null;
  abdResources: number | null;
  state: StateCode | "";
  coverage: "uninsured" | "job-loss" | "active-work" | "other" | "not-sure" | "";
  turning65Month: string;
  birthdayFirstDay: YesNoNotSure | "";
  monthlyMspIncome: number | null;
  mspResources: number | null;
  extraHelpAnnualIncome: number | null;
  extraHelpResources: number | null;
  workRecord: YesNoNotSure | "";
  ssi: YesNoNotSure | "";
  qdwi: YesNoNotSure | "";
  careSetting: "home" | "facility" | "not-sure" | "";
  household: HouseholdAnswers;
  age: number | null;
  ageNotSure: boolean;
  alreadyMedicare: YesNoNotSure | "";
  ssdi: YesNoNotSure | "";
  ssdiMonths: number | null;
  ssdiMonthsNotSure: boolean;
  condition: MedicareCondition | "";
  income: number | null;
  incomeItems: Partial<Record<MagiIncomeSource, number>> | null;
  incomeNotSure: boolean;
  incomePeriod: IncomePeriod | "";
  pregnancy: YesNoNotSure | "";
  childrenInHousehold: YesNoNotSure | "";
  disability: YesNoNotSure | "";
  longTermCare: YesNoNotSure | "";
  dualHelp: YesNoNotSure | "";
  mspApplicationUnit: MspApplicationUnit | "";
};

export const EMPTY_ELIGIBILITY_ANSWERS: EligibilityAnswers = {
  abdUnit: "",
  abdMonthlyIncome: null,
  abdResources: null,
  state: "",
  coverage: "",
  turning65Month: "",
  birthdayFirstDay: "",
  monthlyMspIncome: null,
  mspResources: null,
  extraHelpAnnualIncome: null,
  extraHelpResources: null,
  workRecord: "",
  ssi: "",
  qdwi: "",
  careSetting: "",
  household: emptyHousehold,
  age: null,
  ageNotSure: false,
  alreadyMedicare: "",
  ssdi: "",
  ssdiMonths: null,
  ssdiMonthsNotSure: false,
  condition: "",
  income: null,
  incomeItems: null,
  incomeNotSure: false,
  incomePeriod: "",
  pregnancy: "",
  childrenInHousehold: "",
  disability: "",
  longTermCare: "",
  dualHelp: "",
  mspApplicationUnit: "",
};

export type PathwayCard = {
  id: string;
  label: string;
  title: string;
  why: string[];
  verify: string[];
  benefit?: string;
  sourceIds: string[];
  comparison?: Exclude<IncomeComparison, { status: "unknown" }>;
  emphasis?: "standard" | "caution" | "long-term-care";
};

const medicalCoverageBenefit = "Doctor visits, hospital care, lab tests and X-rays. Ask the state about prescriptions and other benefits for the program you qualify for.";
const pregnancyCoverageBenefit = "Health care during pregnancy, including prenatal visits and delivery. Ask how long coverage continues after birth.";
const childCoverageBenefit = "Checkups, vaccines, and care when the child is sick or injured. Ask about the child's dental and vision coverage.";
const longTermCareBenefit = "Help with daily tasks such as bathing or dressing at home, or care in a nursing facility. The state checks care needs, and available services depend on the program.";

const magiBenefit: Record<NcMagiPath, string> = {
  expansion: "Doctor visits, hospital care, prescriptions and mental health care. Ask the plan for details about specific services.",
  pregnancy: pregnancyCoverageBenefit,
  child: childCoverageBenefit,
};

export type OfficialLink = {
  label: string;
  url: string;
  description: string;
};

export type MspIncomeScreen = {
  tier: "qmb" | "slmb" | "qi" | "above-federal-screen" | "not-screened";
  monthlyIncome: number | null;
  monthlyLimit: number | null;
  applicationUnit: Exclude<MspApplicationUnit, "not-sure"> | null;
};

export type EligibilityScreeningResult = {
  medicare: PathwayCard[];
  medicaid: PathwayCard[];
  dual: PathwayCard[];
  other: PathwayCard[];
  whatCouldChange: string[];
  documents: string[];
  nextSteps: string[];
  officialLinks: OfficialLink[];
  sources: OfficialSource[];
  stateName?: string;
  incomplete: boolean;
};

const unique = <T,>(items: T[]) => Array.from(new Set(items));

export const toMonthlyIncome = (income: number | null, period: IncomePeriod | "") => {
  if (income === null || !Number.isFinite(income) || income < 0 || !period) return null;
  const payPeriodsPerYear = { weekly: 52, biweekly: 26, semimonthly: 24, monthly: 12, annual: 1 };
  return income * (payPeriodsPerYear[period] / 12);
};

export const screenMedicareSavingsProgramIncome = (
  monthlyIncome: number | null,
  applicationUnit: MspApplicationUnit | "",
  asOf = localPolicyDate(),
  state?: StateCode,
): MspIncomeScreen => {
  if (asOf < federalMspWindow.from || asOf >= federalMspWindow.reviewBefore ||
      monthlyIncome === null || !Number.isFinite(monthlyIncome) || monthlyIncome < 0 || applicationUnit === "" || applicationUnit === "not-sure") {
    return { tier: "not-screened", monthlyIncome, monthlyLimit: null, applicationUnit: null };
  }

  const individual = applicationUnit === "individual";
  const limits = state === "AK" ? { qmbMonthlyIncome: individual ? 1683 : 2275, slmbMonthlyIncome: individual ? 2015 : 2725, qiMonthlyIncome: individual ? 2265 : 3064 }
    : state === "HI" ? { qmbMonthlyIncome: individual ? 1550 : 2095, slmbMonthlyIncome: individual ? 1856 : 2509, qiMonthlyIncome: individual ? 2086 : 2821 }
    : individual ? FEDERAL_ELIGIBILITY_RULES.medicareSavingsPrograms2026.individual : FEDERAL_ELIGIBILITY_RULES.medicareSavingsPrograms2026.marriedCouple;

  if (monthlyIncome <= limits.qmbMonthlyIncome) {
    return { tier: "qmb", monthlyIncome, monthlyLimit: limits.qmbMonthlyIncome, applicationUnit };
  }
  if (monthlyIncome <= limits.slmbMonthlyIncome) {
    return { tier: "slmb", monthlyIncome, monthlyLimit: limits.slmbMonthlyIncome, applicationUnit };
  }
  if (monthlyIncome <= limits.qiMonthlyIncome) {
    return { tier: "qi", monthlyIncome, monthlyLimit: limits.qiMonthlyIncome, applicationUnit };
  }

  return { tier: "above-federal-screen", monthlyIncome, monthlyLimit: limits.qiMonthlyIncome, applicationUnit };
};

export function canCompareStateAbd(answers: EligibilityAnswers) {
  return Boolean(getAbdRule(answers.state)) && !answers.ageNotSure && answers.age !== null && answers.age >= 19 &&
    (answers.age >= 65 || answers.disability === "yes" || answers.ssdi === "yes") &&
    answers.longTermCare === "no" && answers.ssi !== "yes";
}

export function canCompareMagi(answers: EligibilityAnswers) {
  const { age, alreadyMedicare, pregnancy, state } = answers;
  const adult = age !== null && age >= 19 && age < 65 && alreadyMedicare === "no" && pregnancy !== "yes";
  return Boolean(state) && !answers.ageNotSure && (pregnancy === "yes" || (adult && state !== "" && adultScreenPercent(state) !== null) || (age !== null && age < 19));
}

function magiMonthlyIncome(answers: EligibilityAnswers) {
  const { income, incomeItems, incomeNotSure, incomePeriod, state } = answers;
  if (incomeItems !== null) return incomeNotSure ? null : sumMagiIncome(incomeItems);
  if (incomeNotSure || income === null || !Number.isFinite(income) || income < 0) return null;
  if (incomePeriod === "monthly") return income;
  if (state !== "NC" || !incomePeriod || incomePeriod === "annual") return null;
  return income * ncMagiRules.monthlyPayFactors[incomePeriod];
}

function isKnownAmount(value: number | null): value is number {
  return value !== null && Number.isFinite(value) && value >= 0;
}

export function screenExtraHelp(answers: EligibilityAnswers, asOf: string) {
  const rule = FEDERAL_ELIGIBILITY_RULES.extraHelp2026;
  if (!answers.state || asOf < rule.effectiveFrom || asOf >= rule.reviewBefore ||
    (answers.mspApplicationUnit !== "individual" && answers.mspApplicationUnit !== "married-couple") ||
    !isKnownAmount(answers.extraHelpAnnualIncome) || !isKnownAmount(answers.extraHelpResources)) return "unknown";
  const limits = answers.mspApplicationUnit === "married-couple" ? rule.marriedCouple : rule.individual;
  const incomeLimit = answers.state === "AK" ? (answers.mspApplicationUnit === "married-couple" ? 40575 : 29925)
    : answers.state === "HI" ? (answers.mspApplicationUnit === "married-couple" ? 37335 : 27540) : limits.income;
  return answers.extraHelpAnnualIncome <= incomeLimit && answers.extraHelpResources <= limits.resources ? "within" : "above";
}

const medicarePathIsCurrentOrPotential = (card: PathwayCard) =>
  ["medicare-current", "medicare-age", "medicare-disability", "medicare-als", "medicare-esrd"].includes(card.id);

export const evaluateMedicareMedicaidEligibility = (
  answers: EligibilityAnswers,
  asOf = localPolicyDate(),
): EligibilityScreeningResult => {
  const medicare: PathwayCard[] = [];
  const medicaid: PathwayCard[] = [];
  const dual: PathwayCard[] = [];
  const other: PathwayCard[] = [];
  const sourceIds = new Set<string>();
  const state = getStateMedicaidLink(answers.state);
  const age = answers.ageNotSure ? null : answers.age;

  if (answers.alreadyMedicare === "yes") {
    medicare.push({
      id: "medicare-current",
      label: "Medicare status reported",
      title: "You reported that Medicare is already active",
      why: ["Current enrollment can create Medicaid, Medicare Savings Program, and dual-eligibility paths worth checking."],
      verify: ["Confirm whether Part A, Part B, or both are active and the coverage effective date.", "Use the Medicare card or SSA record rather than relying only on a plan card."],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicareEnrollmentTiming.id],
    });
    sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicareEnrollmentTiming.id);
  }

  if (age !== null && age >= FEDERAL_ELIGIBILITY_RULES.medicareAge.value) {
    medicare.push({
      id: "medicare-age",
      label: "A Medicare eligibility path may apply",
      title: "You appear to meet the basic age screen",
      why: [`The age entered is ${age}, and Medicare eligibility commonly begins at age 65.`],
      verify: ["Confirm citizenship or qualifying lawful-residency rules, work history, current coverage, and the correct enrollment period.", "Premium-free Part A and eligibility to enroll are related but not identical questions."],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicareEnrollmentTiming.id],
    });
    sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicareEnrollmentTiming.id);
  }

  if (age !== null && age >= 64 && answers.alreadyMedicare !== "yes") {
    medicare.push({
      id: "medicare-parts-a-b",
      label: "Check costs and when to sign up",
      title: "Hospital coverage (Part A) and medical coverage (Part B)",
      why: [
        answers.workRecord === "yes" ? "The work history you reported may qualify for Part A without a monthly premium."
          : "Social Security can check whether your own or a qualifying family work record gives you Part A without a monthly premium. Some people can buy Part A and must also enroll in Part B.",
        answers.coverage === "active-work" ? "Insurance from a current job may allow a Special Enrollment Period. Ask your employer which plan pays first."
          : answers.coverage === "job-loss" ? "If current job coverage recently ended, check a Part B Special Enrollment Period promptly. The deadline generally runs from the end of employment or coverage, whichever comes first."
          : "If you missed your first sign-up window, check whether a Special Enrollment Period applies. The annual General Enrollment Period runs January through March.",
      ],
      verify: ["Ask Social Security to verify work credits, citizenship or immigration and residence rules, enrollment dates, and any penalties.", "Ask about a late penalty for Part B or paid Part A before delaying coverage. COBRA and retiree coverage do not count as coverage based on current work for this sign-up rule."],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicareCosts.id, OFFICIAL_ELIGIBILITY_SOURCES.medicareEnrollmentTiming.id, OFFICIAL_ELIGIBILITY_SOURCES.medicarePenalties.id, OFFICIAL_ELIGIBILITY_SOURCES.ssaEnroll.id],
    });
  }

  if (age !== null && (age === 64 || age === 65) && answers.alreadyMedicare !== "yes") {
    const currentMonth = asOf.slice(0, 7);
    const monthIndex = (ym: string) => Number(ym.slice(0, 4)) * 12 + Number(ym.slice(5, 7));
    const distance = monthIndex(answers.turning65Month) - monthIndex(currentMonth);
    const consistentMonth = age === 64 ? distance >= 0 && distance <= 12 : distance <= 0 && distance >= -12;
    const timeline = consistentMonth ? medicareInitialEnrollmentWindow(answers.turning65Month, answers.birthdayFirstDay) : null;
    medicare.push({
      id: "medicare-initial-window",
      label: "Plan Medicare enrollment",
      title: timeline ? "Your estimated initial enrollment window" : "Check your initial enrollment window",
      why: timeline
        ? [`The ordinary initial enrollment period runs from ${timeline.starts} through ${timeline.ends}. The age-based eligibility month is ${timeline.eligibilityMonth}.`]
        : ["The ordinary window spans seven months. The month you turn 65 and whether your birthday is on the first affect the timing."],
      verify: [
        "Confirm the actual coverage start date and automatic enrollment with Social Security.",
        ...(answers.coverage === "active-work" ? ["Ask the employer benefits office and Medicare which coverage pays first and whether an active-employment Special Enrollment Period applies."] : []),
        "Check a Special Enrollment Period before waiting for the General Enrollment Period. COBRA and retiree coverage do not extend the active-employment Part B window.",
      ],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.coverageStart.id, OFFICIAL_ELIGIBILITY_SOURCES.medicareEnrollmentTiming.id],
    });
  }

  if (answers.ssdi === "yes" && answers.condition !== "als") {
    if (!answers.ssdiMonthsNotSure && answers.ssdiMonths !== null && answers.ssdiMonths >= FEDERAL_ELIGIBILITY_RULES.disabilityMedicareWait.value) {
      medicare.push({
        id: "medicare-disability",
        label: "A Medicare eligibility path may apply",
        title: "The disability-based Medicare timing screen may be met",
        why: [`You reported at least ${FEDERAL_ELIGIBILITY_RULES.disabilityMedicareWait.value} months of Social Security disability benefit entitlement.`],
        verify: ["Confirm the entitlement month count with Social Security.", "Confirm whether Medicare enrollment is automatic and the exact effective date."],
        sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.ssaDisabilityMedicare.id, OFFICIAL_ELIGIBILITY_SOURCES.medicareBefore65.id],
      });
    } else {
      medicare.push({
        id: "medicare-disability-timing",
        label: "A disability-based Medicare path is worth checking",
        title: "The exact SSDI entitlement month count matters",
        why: [answers.ssdiMonthsNotSure || answers.ssdiMonths === null
          ? "You reported SSDI but were not sure how many entitlement months have counted."
          : `You reported ${answers.ssdiMonths} months; most SSDI-based Medicare paths use a 24-month qualifying period.`],
        verify: ["Ask Social Security which month was month one of disability benefit entitlement.", "Prior periods of disability can sometimes count under federal rules."],
        sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.ssaDisabilityMedicare.id],
        emphasis: "caution",
      });
    }
    sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.ssaDisabilityMedicare.id);
    sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicareBefore65.id);
  }

  if (answers.condition === "als") {
    medicare.push({
      id: "medicare-als",
      label: "A Medicare eligibility path may apply",
      title: "ALS has a separate Medicare timing path",
      why: ["Medicare.gov states that people with ALS generally get Medicare when Social Security disability benefits begin, without the ordinary 24-month Medicare wait."],
      verify: ["Confirm the Social Security disability benefit start date and Medicare effective date with SSA.", "Confirm that the diagnosis and benefit record are coded correctly."],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicareBefore65.id],
    });
    sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicareBefore65.id);
  }

  if (answers.condition === "esrd") {
    medicare.push({
      id: "medicare-esrd",
      label: "A Medicare eligibility path may apply",
      title: "End-stage renal disease has a separate Medicare path",
      why: ["ESRD can create Medicare eligibility at any age when federal medical and work-history conditions are met."],
      verify: ["Confirm dialysis or transplant timing, work-history requirements, family-member work record if relevant, and the coverage start date.", "ESRD timing rules differ from the ordinary SSDI 24-month path."],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicareEsrd.id, OFFICIAL_ELIGIBILITY_SOURCES.ssaDisabilityMedicare.id],
    });
    sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicareEsrd.id);
    sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.ssaDisabilityMedicare.id);
  }

  if ((answers.ageNotSure || answers.alreadyMedicare === "not-sure" || answers.ssdi === "not-sure" || answers.condition === "not-sure") && medicare.length === 0) {
    medicare.push({
      id: "medicare-uncertain",
      label: "A Medicare eligibility path may apply",
      title: "More information is needed to identify the Medicare path",
      why: ["One or more Medicare screening answers were marked not sure."],
      verify: ["Confirm age, current Medicare status, SSDI entitlement history, and whether ALS or ESRD applies.", "Use Medicare.gov or SSA.gov for the official timing determination."],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicareEnrollmentTiming.id, OFFICIAL_ELIGIBILITY_SOURCES.ssaDisabilityMedicare.id],
      emphasis: "caution",
    });
    sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicareEnrollmentTiming.id);
    sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.ssaDisabilityMedicare.id);
  }

  if (state) {
    sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicaidEligibility.id);
    sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicaidStateContacts.id);

    if (!canCompareMagi(answers) && state.code !== "NC" && age !== null && age >= 19 && age < 65 && answers.alreadyMedicare !== "yes") {
      const nonExpansion = NON_EXPANSION_STATES.includes(state.code);
      medicaid.push({
        id: "medicaid-adult",
        label: "Official review recommended",
        title: nonExpansion ? "Ask about your state's adult coverage options" : "Ask about adult Medicaid expansion",
        benefit: medicalCoverageBenefit,
        why: [nonExpansion
          ? state.name + " has not adopted the Affordable Care Act's full adult Medicaid expansion. It may offer other ways to qualify."
          : state.name + " has adopted adult Medicaid expansion. Its agency can check the current rules for you."],
        verify: [
          "Ask the state to screen every applicable group, including pregnancy, parent or family caregiver, and disability coverage.",
          ...(state.code === "TX" ? ["In Texas, ask whether the parent or caretaker program applies if you care for a child who receives Medicaid. The state checks your relationship and income."] : []),
        ],
        sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.stateExpansion.id, OFFICIAL_ELIGIBILITY_SOURCES.medicaidStateContacts.id,
          ...(state.code === "TX" ? [OFFICIAL_ELIGIBILITY_SOURCES.texasCaretaker.id] : [])],
      });
    }

    if (answers.pregnancy === "yes" || answers.childrenInHousehold === "yes" || age !== null && age < 19) {
      medicaid.push({
        id: "medicaid-family",
        label: "A Medicaid or CHIP pathway is worth checking",
        title: answers.pregnancy === "yes" ? "Pregnancy-related coverage may apply" : "Child-related Medicaid or CHIP may apply",
        benefit: answers.pregnancy === "yes" ? pregnancyCoverageBenefit : childCoverageBenefit,
        why: [
          answers.pregnancy === "yes" ? "Pregnancy can use a separate Medicaid eligibility category and income standard." : "Children can use Medicaid or CHIP rules that differ from adult rules.",
          answers.childrenInHousehold === "yes" || age !== null && age < 19 ? "Check coverage separately for each child who needs insurance." : "Pregnancy status was reported.",
        ],
        verify: ["Ask the state to screen pregnancy, child Medicaid, and CHIP pathways separately.", "Confirm household composition, expected delivery information when requested, and each childâ€™s age and coverage status."],
        sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicaidEligibility.id, OFFICIAL_ELIGIBILITY_SOURCES.medicaidStateContacts.id],
      });
    } else if (answers.pregnancy === "not-sure" || answers.childrenInHousehold === "not-sure") {
      medicaid.push({
        id: "medicaid-family-uncertain",
        label: "A family coverage pathway may be worth checking",
        title: "Pregnancy or child-related rules could change the result",
        why: ["A pregnancy or children-in-household answer was marked not sure."],
        verify: ["Ask the state whether pregnancy Medicaid, child Medicaid, or CHIP screening is appropriate."],
        sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicaidEligibility.id],
        emphasis: "caution",
      });
    }

    if (answers.ssi === "yes" || answers.disability === "yes" || answers.ssdi === "yes") {
      medicaid.push({
        id: "medicaid-disability",
        label: "A Medicaid pathway is worth checking",
        title: "A disability-related Medicaid category may apply",
        benefit: medicalCoverageBenefit,
        why: [
          answers.ssi === "yes" ? "SSI can open a Medicaid path. Some states require a separate application or use different rules. SSI by itself does not make someone eligible for Medicare."
            : "Disability-related Medicaid may use different income and savings rules from the adult coverage screen.",
        ],
        verify: ["If you receive SSI, ask whether you already have Medicaid or need to apply. If you work and have a disability, ask about a Medicaid buy-in. If bills are high, ask about a spend-down, which can count certain medical expenses toward eligibility.", "Confirm which income and property count for that specific program."],
        sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicaidEligibility.id, OFFICIAL_ELIGIBILITY_SOURCES.ssaEnroll.id],
      });
    }

    if (age !== null && age >= 65 || answers.alreadyMedicare === "yes") {
      medicaid.push({
        id: "medicaid-aged-medicare",
        label: "A Medicaid pathway is worth checking",
        title: "An aged, Medicare-related, or cost-sharing assistance category may apply",
        benefit: "Full Medicaid can help pay for health care. A Medicare Savings Program can help with Medicare premiums and, in some cases, deductibles and copays.",
        why: ["Age 65 or current Medicare enrollment can lead to Medicaid and Medicare Savings Program screening that is separate from ordinary adult Medicaid."],
        verify: ["Ask the state to screen full Medicaid, Medicare Savings Programs, and any medically needy pathway.", "Confirm income and resource rules for the exact program."],
        sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicaidEligibility.id, OFFICIAL_ELIGIBILITY_SOURCES.medicareSavingsPrograms.id],
      });
      sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicareSavingsPrograms.id);
    }

    if (answers.longTermCare === "yes") {
      medicaid.push({
        id: "medicaid-long-term-care",
        label: "A long-term-care Medicaid path is worth checking",
        title: "Long-term-care Medicaid needs a separate review",
        benefit: longTermCareBenefit,
        why: [
          answers.careSetting === "home" ? "You are looking for help at home. Ask about home- and community-based Medicaid services and local availability."
            : answers.careSetting === "facility" ? "You are looking for nursing-home care. Ask which facilities accept Medicaid and whether they have an opening."
            : "Ask the care team whether help at home or care in a nursing facility meets the person's needs.",
          "The state checks care needs and finances separately. Qualifying does not guarantee a nursing-home bed, home-care worker, or waiver slot.",
        ],
        verify: [
          "Ask for a long-term services and supports or nursing-facility Medicaid screening. Tell the assessor what help the person needs with bathing, dressing, moving around, or using the bathroom.",
          "Ask how the state treats savings, retirement accounts, a home and a car. If married, ask what income and savings a spouse living at home can keep. If income is high, ask whether a spend-down or a qualified income trust is available for the particular program.",
          "Have the state or a qualified benefits counselor explain which past transfers it reviews, how much of the person's monthly income would go toward care, and whether the state can recover costs from their estate. Get state-specific advice before giving away property or moving money.",
        ],
        sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicaidLongTermCare.id, OFFICIAL_ELIGIBILITY_SOURCES.medicaidStateContacts.id, OFFICIAL_ELIGIBILITY_SOURCES.spouseProtection.id, OFFICIAL_ELIGIBILITY_SOURCES.estateRecovery.id],
        emphasis: "long-term-care",
      });
      sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicaidLongTermCare.id);
    } else if (answers.longTermCare === "not-sure") {
      medicaid.push({
        id: "medicaid-long-term-care-uncertain",
        label: "A long-term-care Medicaid path may be worth checking",
        title: "Clarify whether the need is medical care, skilled care, or ongoing daily-living help",
        why: ["Long-term-care need was marked not sure, and that distinction can change the Medicaid pathway."],
        verify: ["Ask the care team to document functional needs and expected duration of assistance.", "Ask the state or facility whether an LTSS financial and clinical assessment is needed."],
        sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicaidLongTermCare.id],
        emphasis: "long-term-care",
      });
      sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicaidLongTermCare.id);
    }

    if (medicaid.length === 0 && !canCompareMagi(answers)) {
      medicaid.push({
        id: "medicaid-no-obvious-category",
        label: "Official state screening is still the deciding step",
        title: "The information entered does not identify an obvious path, but only the official agency can determine eligibility",
        why: ["Medicaid is state-administered and category-specific, and this screener intentionally avoids a universal income cutoff."],
        verify: [`Ask ${state.agencyName} to screen all categories that may apply.`, "Ask whether a medically needy, spend-down, waiver, or other state-specific pathway exists."],
        sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicaidEligibility.id, OFFICIAL_ELIGIBILITY_SOURCES.medicaidStateContacts.id],
        emphasis: "caution",
      });
    }
  }

  if (state && canCompareMagi(answers)) {
    const household = estimateMagiHousehold(answers.household, age, answers.pregnancy, state.code);
    const amount = magiMonthlyIncome(answers);
    const isNc = state.code === "NC";
    const isVa = state.code === "VA";
    const place = isNc ? "NC" : state.name;
    const paths: [NcMagiPath, string, boolean][] = [
      ["expansion", state.code === "WI" ? "Wisconsin BadgerCare Plus adult coverage" : state.code === "GA" ? "Georgia Pathways to Coverage" : place + " adult Medicaid expansion", age !== null && age >= 19 && age < 65 && answers.alreadyMedicare === "no" && answers.pregnancy !== "yes" && adultScreenPercent(state.code) !== null],
      ["pregnancy", isNc ? "NC pregnancy Medicaid" : isVa ? "Virginia pregnancy Medicaid or FAMIS" : place + " pregnancy Medicaid or CHIP", answers.pregnancy === "yes"],
      ["child", isNc ? "NC child Medicaid or CHIP" : isVa ? "Virginia child Medicaid or FAMIS" : place + " child Medicaid or CHIP", age !== null && age < 19],
    ];

    for (const [path, program, applies] of paths) {
      if (!applies) continue;
      const comparison = isNc
        ? screenNcMagiIncome(path, household?.size ?? null, amount, asOf)
        : isVa ? screenVaMagiIncome(path, household?.size ?? null, amount, asOf)
        : screenNationalMagiIncome(state.code, path, age, household?.size ?? null, amount, asOf);
      medicaid.unshift({
        id: `${state.code.toLowerCase()}-${path}-income`,
        label: comparison.status === "within" ? (isNc || isVa ? "Within the published income screen" : "Within the estimated income guideline") : comparison.status === "above" ? "Above this income screen" : "Official review recommended",
        title: program,
        benefit: path === "expansion" && isNc
          ? "Doctor visits, hospital care, prescriptions, mental health care and dental care. Ask the plan about specific services."
          : magiBenefit[path],
        comparison: comparison.status === "unknown" ? undefined : comparison,
        why: [
          household ? `Estimated count: ${household.size}. We included ${household.reasons.join(", ")}. Use Back to change the answers.`
            : "We could not reliably work out who the state would count from these answers.",
          comparison.status === "unknown"
            ? "We cannot use an outdated schedule, uncertain household count or missing income. Ask the state for its current rules."
            : isNc ? "The comparison uses the state manual's monthly standard and conditional five-percentage-point income allowance."
              : isVa ? "The comparison uses CoverVA's published monthly amounts, which already include the five-percentage-point income allowance."
              : "This is an approximate monthly guideline using 2026 federal poverty levels and the January 2026 state Medicaid/CHIP survey. It includes any applicable five-point income allowance; state rounding and later policy changes may differ.",
        ],
        verify: [
          "Ask the state to confirm who counts, what income counts, residency and other requirements. Apply for a decision even if your estimate is above this amount.",
          ...(path === "expansion" ? ["For 2027 coverage, ask about the state’s work or community activity rules, exemptions, and start date. This income comparison does not check those rules."] : []),
          ...(path === "child" && isNc ? ["The comparison uses the upper child coverage amount. The state may use a lower Medicaid limit for the child's age and check CHIP separately."] : []),
          ...(isVa && path !== "expansion" && comparison.status !== "unknown" ? [
            comparison.income <= vaMagiRules.childAndPregnancyMedicaid[comparison.householdSize - 1]
              ? "The estimate is also within the lower Medicaid income amount."
              : "The estimate is above the lower Medicaid amount. Ask CoverVA about FAMIS, which has a separate, higher amount and its own requirements.",
          ] : []),
          ...(path === "pregnancy" ? ["Tell the state how many babies the applicant is expecting so it can confirm the count. Ask about other pregnancy and postpartum coverage, including state-specific CHIP pregnancy options."] : []),
          ...(!isNc && !isVa && path === "child" ? ["This is the upper guideline for the child’s age across Medicaid and CHIP. CHIP-funded coverage can require the child to be uninsured; the state checks which program applies."] : []),
          ...(state.code === "GA" && path === "expansion" ? ["Georgia has not adopted full ACA expansion. Pathways has additional conditions, including qualifying activities. Ask about current rules and other Medicaid categories."] : []),
          ...(state.code === "WI" && path === "expansion" ? ["BadgerCare Plus is Wisconsin’s adult coverage pathway; Wisconsin has not adopted full ACA expansion."] : []),
          ...(["DC", "MN", "NY", "OR"].includes(state.code) && path === "expansion" ? ["Ask the state about its Basic Health Program if you are above the Medicaid income guideline."] : []),
        ],
        sourceIds: isNc ? [OFFICIAL_ELIGIBILITY_SOURCES.ncMagi.id, OFFICIAL_ELIGIBILITY_SOURCES.ncMagiMethod.id, OFFICIAL_ELIGIBILITY_SOURCES.magiIncome.id, ...(path === "expansion" ? [OFFICIAL_ELIGIBILITY_SOURCES.ncWork.id, OFFICIAL_ELIGIBILITY_SOURCES.ncExpansionBenefits.id] : [])]
          : isVa ? [OFFICIAL_ELIGIBILITY_SOURCES[path === "expansion" ? "vaAdult" : path === "child" ? "vaChild" : "vaPregnancy"].id, OFFICIAL_ELIGIBILITY_SOURCES.vaMagi.id, OFFICIAL_ELIGIBILITY_SOURCES.magiIncome.id]
          : ["nationalPoverty", path === "expansion" ? "nationalAdults" : path === "child" ? "nationalChildren" : "nationalPregnancy", "magiIncome", ...(path === "expansion" ? ["stateExpansion", "communityEngagement"] : []), ...(state.code === "GA" ? ["georgiaPathways"] : []), ...(state.code === "WI" ? ["wisconsinBadgerCare"] : []), ...(["DC", "MN", "NY", "OR"].includes(state.code) ? ["basicHealth"] : [])],
      });
    }
  } else if (state && state.code !== "NC" && !canCompareStateAbd(answers)) {
    medicaid.unshift({
      id: "state-referral-only",
      label: "Official review recommended",
      title: `${state.name} Medicaid rules need state review`,
      why: ["This tool has no numerical income comparison for this coverage category. Other Medicaid pathways may still apply."],
      verify: ["Ask the official state agency about every category that applies, including children's coverage and disability-related Medicaid."],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicaidStateContacts.id],
    });
  }

  if (state && age !== null && age >= 19 && age < 65 && answers.alreadyMedicare === "no" &&
      answers.childrenInHousehold === "yes" && state.code in caretakerFamilyOfThree) {
    const percent = caretakerFamilyOfThree[state.code as keyof typeof caretakerFamilyOfThree];
    const current = asOf >= nationalMagiWindow.from && asOf < nationalMagiWindow.reviewBefore;
    medicaid.push({
      id: "state-parent-caretaker",
      title: state.name + " parent or caretaker Medicaid",
      label: "Ask about a family caregiver pathway",
      benefit: medicalCoverageBenefit,
      why: [current && state.code === "SC" ? "SC's March 2026 state schedule lists monthly base amounts of $1,118.06 for two, $1,411.53 for three and $1,705 for four. The state checks the household and applicable income allowance." : current ? `For context only, the January 2026 survey reported a family-of-three benchmark of about ${percent}% of the poverty guideline (roughly $${Math.round(povertyGuideline2026(state.code, 3) * percent / 1200).toLocaleString()} per month). This is not a personalized cutoff.`
        : "A parent or caretaker may qualify under a separate category."],
      verify: [state.code === "SC" ? "Ask the state whether the applicant is a qualifying parent or caretaker relative of a dependent child in the home and how it applies household and income rules." : "Ask the state whether the applicant is a qualifying parent or caretaker relative and which dollar income standard applies to their household. The survey benchmark cannot be extrapolated to different household sizes."],
      sourceIds: state.code === "SC" ? ["scEligibility", "medicaidStateContacts"] : ["nationalAdults", "nationalPoverty", "medicaidStateContacts"],
    });
  }

  if (state && canCompareStateAbd(answers)) {
    const rule = getAbdRule(state.code)!;
    const current = asOf >= rule.effectiveFrom && asOf < rule.reviewBefore;
    const comparison = screenStateAbd(state.code, answers.abdUnit, answers.abdMonthlyIncome, answers.abdResources, asOf);
    const dollars = (amount: number) => `$${amount.toLocaleString("en-US")}`;
    medicaid.unshift({
      id: `${state.code.toLowerCase()}-abd-policy`,
      title: `${state.name} aged, blind or disabled Medicaid`,
      label: comparison?.incomeStatus === "within" && comparison.resourceStatus === "within" ? "Both estimates are within the standard limits" : "State financial review recommended",
      benefit: medicalCoverageBenefit,
      why: [rule.context,
        ...(current ? [comparison ? `Published monthly income standard: ${dollars(comparison.monthlyLimit)}; countable resource standard: ${dollars(comparison.resourceLimit)}.` : `Published monthly income standards: ${dollars(rule.monthly[0])} for one, ${dollars(rule.monthly[1])} for a couple; countable resource standards: ${dollars(rule.resources[0])} and ${dollars(rule.resources[1])}.`,
          ...(comparison ? [`Income estimate: ${comparison.incomeStatus === "within" ? "within the published standard" : comparison.incomeStatus === "above" ? "above the standard before all exclusions are assessed" : "not provided"}. Resource estimate: ${comparison.resourceStatus === "within" ? "within the published standard" : comparison.resourceStatus === "above" ? "above the standard before exemptions are assessed" : "not provided"}.`] : [])] : ["The dated state schedule needs review. We have withheld comparisons."]),
        "The state must determine which income, assets, spouse or living-arrangement rules, and disability criteria apply. This is a basic comparison, not a decision."],
      verify: [rule.alternative, "Ask the state to check income exclusions and resource exemptions. Apply even if your estimates exceed these amounts."],
      sourceIds: [...rule.sourceIds],
    });
  }

  if (state?.code === "NC" && answers.ssi === "yes") {
    medicaid.push({ id: "nc-ssi-policy", title: "North Carolina SSI-linked Medicaid", label: "Check existing coverage", benefit: medicalCoverageBenefit,
      why: ["North Carolina's state eligibility guidance links SSI receipt to Medicaid. SSI is different from SSDI."],
      verify: ["Ask county DSS whether coverage is active and how to confirm the effective date. Nursing-facility coverage still requires its own review."], sourceIds: ["ncAbdPolicy"] });
  }
  if (state && answers.longTermCare === "yes" && (state.code === "NC" || state.code === "SC" || state.code === "VA")) {
    const current = asOf >= "2026-04-01" && asOf < "2027-01-01";
    medicaid.push({ id: `${state.code.toLowerCase()}-ltss-policy`, title: `${state.name} long-term-care policy`, label: "Separate financial and care assessment",
      why: state.code === "NC" ? ["NC nursing-facility Medicaid generally does not require a community medically needy deductible. The resident may owe part of their income toward care, after allowed deductions.", ...(current ? ["The state chart lists a $70 monthly personal-needs allowance for nursing-facility residents; individual exceptions and other deductions may apply."] : [])] : state.code === "SC" ? ["Healthy Connections checks nursing-facility level of care, the required period of care, and separate financial rules for nursing facilities and qualifying home/community waivers.", ...(current ? ["The published 2026 individual income standard is $2,982 per month; this is not an automatic approval or denial."] : [])] : ["Virginia DMAS uses a distinct long-term-care policy in Chapter M14, separate from ordinary aged or disabled Medicaid."],
      verify: ["Ask about the applicable income and resource methodology, spousal protection, home-equity rules, transfer review, care-level determination, available services and any patient liability. Do not give away assets based on an estimate."],
      sourceIds: state.code === "NC" ? ["ncAbdPolicy"] : state.code === "SC" ? ["scEligibility"] : ["vaEligibilityManual"], emphasis: "long-term-care" });
  }

  if (state) {
    medicaid.push({
      id: "medicaid-application-review",
      label: "Official application help",
      title: "Ask about other coverage and past bills",
      why: ["For an emergency medical condition, the state may cover qualifying care if the person meets other Medicaid rules but does not meet the immigration requirement for full coverage."],
      verify: ["Ask the state about Emergency Medicaid, any state-funded coverage, and whether it can cover eligible services before the application month. Federal rules for past bills change for applications starting January 1, 2027. A hospital financial counselor can also check its financial assistance policy."],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicaidImmigration.id, OFFICIAL_ELIGIBILITY_SOURCES.retroactive.id],
    });
  }

  const hasMedicareSignal = medicare.some(medicarePathIsCurrentOrPotential);
  const dualRequested = answers.dualHelp === "yes" || answers.dualHelp === "not-sure";

  if (state && (hasMedicareSignal || (dualRequested && answers.alreadyMedicare === "not-sure")) && (dualRequested || answers.alreadyMedicare === "yes")) {
    const mspScreen = screenMedicareSavingsProgramIncome(answers.monthlyMspIncome, answers.mspApplicationUnit, asOf, state.code);
    sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicareSavingsPrograms.id);

    if (["qmb", "slmb", "qi"].includes(mspScreen.tier)) {
      const tierName = mspScreen.tier.toUpperCase();
      const limits = mspScreen.applicationUnit === "married-couple" ? FEDERAL_ELIGIBILITY_RULES.medicareSavingsPrograms2026.marriedCouple : FEDERAL_ELIGIBILITY_RULES.medicareSavingsPrograms2026.individual;
      const benefit = mspScreen.tier === "qmb"
        ? "QMB can help pay Part B premiums, Part A premiums when owed, and Medicare deductibles and copays."
        : mspScreen.tier === "slmb" ? "SLMB helps pay the Part B premium."
          : "QI helps pay the Part B premium and requires a new application each year. People who qualify for other Medicaid benefits cannot receive QI.";
      dual.push({
        id: "dual-msp-federal-screen",
        benefit,
        label: "Within a published income comparison",
        title: `Income is within the 2026 federal ${tierName} screening amount entered for this application unit`,
        why: [
          `The estimated monthly income is about $${Math.round(mspScreen.monthlyIncome ?? 0).toLocaleString()}.`,
          `The 2026 federal ${tierName} monthly income screen used here is $${mspScreen.monthlyLimit?.toLocaleString()}. A state may use more generous rules.`,
          ...(isKnownAmount(answers.mspResources) ? [
            answers.mspResources <= limits.standardResourceLimit
              ? "The savings estimate is within the published federal resource amount. The state decides what it counts."
              : "The savings estimate is above the published federal resource amount. State exclusions or more generous rules may still help.",
          ] : []),
        ],
        verify: ["Apply through the state; the state decides the program and must also review resources and other rules.", "Ask about full Medicaid, QMB, SLMB, QI, Extra Help, and dual-eligible coverage options."],
        sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicareSavingsPrograms.id, OFFICIAL_ELIGIBILITY_SOURCES.medicaidStateContacts.id, "nationalPoverty"],
      });
    } else {
      dual.push({
        id: "dual-msp-state-screen",
        label: "A dual-eligibility or Medicare Savings Program path may still be worth checking",
        title: "The state must perform the final cost-assistance screen",
        why: [
          mspScreen.tier === "above-federal-screen"
            ? "The estimate exceeds the published federal QI comparison. State income exclusions, regional rules and other programs can change the result."
            : "The tool could not apply a federal MSP income screen because a current published comparison, regional limit, or required information was unavailable.",
          "Full Medicaid may cover added services. A Medicare Savings Program can help with Medicare costs even without full Medicaid.",
        ],
        verify: ["Ask the state to screen QMB, SLMB, QI, full Medicaid, and any state-specific medically needy pathway. If Part A ended after returning to work while disabled, also ask about QDWI.", "Confirm resource limits and which income exclusions apply."],
        sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicareSavingsPrograms.id, OFFICIAL_ELIGIBILITY_SOURCES.medicaidStateContacts.id, "nationalPoverty"],
        emphasis: "caution",
      });
    }
  }

  if (state && answers.disability === "yes" && answers.alreadyMedicare !== "yes" && (answers.qdwi === "yes" || answers.qdwi === "not-sure")) {
    dual.push({
      id: "medicare-qdwi",
      label: "Ask the state to check",
      title: "Help with Part A premiums after returning to work",
      why: ["QDWI may help if the person has a disability, is working, and lost Social Security disability benefits and premium-free Part A after going back to work."],
      verify: ["Ask Social Security whether and why Part A and disability benefits stopped. Ask the state to apply QDWI income and resource rules."],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.medicareSavingsPrograms.id],
    });
  }

  if (hasMedicareSignal || dualRequested && answers.alreadyMedicare === "not-sure") {
    const extraHelp = screenExtraHelp(answers, asOf);
    dual.push({
      id: "medicare-extra-help",
      label: "Prescription cost assistance",
      title: "Check Medicare Part D Extra Help",
      benefit: "Lower Medicare drug plan premiums, deductibles and prescription copays.",
      why: [
        "People with full Medicaid, a Medicare Savings Program that pays Part B premiums, or SSI may get it automatically.",
        ...(extraHelp === "within" ? ["Both estimates are within the published 2026 income and savings amounts. Social Security makes the decision."]
          : extraHelp === "above" ? ["One or both estimates are above the published 2026 amounts. Exclusions and special rules can change what counts. You can still apply."] : []),
      ],
      verify: ["Use Social Securityâ€™s Extra Help application if you do not receive it automatically. Social Security applies its own income and resource rules."],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.extraHelp.id, "regionalExtraHelp"],
    });
  }

  if (answers.coverage === "job-loss" || (answers.coverage === "uninsured" && !hasMedicareSignal)) {
    other.push({
      id: "marketplace-referral",
      label: "Official enrollment referral",
      title: "Check Marketplace plans and financial help",
      why: [answers.coverage === "job-loss"
        ? "Losing job-based health insurance may open a Special Enrollment Period. Check with the Marketplace promptly."
        : "The Marketplace can check plans, premium tax credits and other savings based on projected annual tax-household income."],
      verify: ["Use the official Marketplace to check deadlines, employer coverage and savings. If you have Medicare or may be eligible soon, confirm how the programs interact before choosing coverage."],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.marketplace.id],
    });
  }

  if (medicare.length === 0) {
    medicare.push({
      id: "medicare-no-route", label: "Check your options", title: "No Medicare path identified from these answers",
      why: ["Medicare before 65 usually requires a qualifying disability or condition and an entitlement decision from Social Security."],
      verify: ["Ask Social Security about Medicare if you have a disability, ALS or permanent kidney failure. Check Medicaid or the Marketplace if you need coverage now."],
      sourceIds: [OFFICIAL_ELIGIBILITY_SOURCES.ssaEnroll.id],
    });
  }

  const incomplete = !answers.state || (answers.age === null && !answers.ageNotSure) || !answers.alreadyMedicare;

  const documents = unique([
    "Government-issued identification and Social Security number, if requested by the official agency",
    "Proof of state residence and current address",
    "Recent pay stubs, benefit letters, pension statements, and other household income records",
    "Medicare card and Social Security notices, if Medicare or SSDI is involved",
    ...(answers.coverage === "active-work" || answers.coverage === "job-loss" ? ["Dates of work and job-based insurance, and employer proof of coverage if requested"] : []),
    ...(answers.condition === "als" || answers.condition === "esrd" ? ["Relevant diagnosis, dialysis, transplant, or specialist documentation"] : []),
    ...(answers.pregnancy === "yes" ? ["Pregnancy verification or expected delivery information if the state requests it"] : []),
    ...(answers.childrenInHousehold === "yes" || age !== null && age < 19 ? ["Birth dates, identity, relationship, and current coverage information for children"] : []),
    ...(answers.disability === "yes" ? ["Disability award letters and medical documentation requested by the state"] : []),
    ...(answers.longTermCare === "yes" ? ["Bank, retirement, property, transfer, insurance, and facility records requested for long-term-care Medicaid", "Care assessments describing help needed with daily activities"] : []),
    ...(dual.length > 0 ? ["Bank and resource statements requested for Medicare Savings Program screening"] : []),
  ]);

  const whatCouldChange = unique([
    "The state of residence and the Medicaid program category being reviewed",
    "The exact age and Medicare enrollment effective date",
    "The first month of SSDI entitlement and whether prior disability months count",
    "Whether ALS or end-stage renal disease rules apply",
    "Household composition, tax relationships, pregnancy, and the ages of children",
    "How the state counts income, deductions, assets, resources, and medical expenses",
    "Disability findings, functional-care needs, and whether long-term services and supports are requested",
    "Citizenship, qualified immigration status, residency, work history, and enrollment timing",
    "Annual rule changes and state policy changes after the last-reviewed date",
  ]);

  const nextSteps = unique([
    state ? `Open ${state.agencyName} and request a complete eligibility screening.` : "Select a state, then use the official state Medicaid agency directory.",
    "Use Medicare.gov for Medicare timing and coverage questions.",
    ...(answers.ssdi === "yes" || answers.condition === "als" || answers.condition === "esrd" ? ["Use SSA.gov to verify disability benefit entitlement and Medicare effective dates."] : []),
    ...(answers.longTermCare === "yes" ? ["Request a separate long-term services and supports or nursing-facility Medicaid assessment."] : []),
    ...(dual.length > 0 ? ["Ask the state to screen Medicare Savings Programs and full Medicaid separately."] : []),
    "Save the confirmation number, date, documents submitted, and name of any representative who helps you.",
  ]);

  const officialLinks: OfficialLink[] = [
    { label: "Medicare.gov", url: "https://www.medicare.gov/", description: "Official Medicare eligibility, enrollment, coverage, and contact information." },
    { label: "Sign up for Medicare through Social Security", url: "https://www.ssa.gov/medicare/sign-up", description: "Official Social Security Medicare enrollment and disability-benefit information." },
    { label: "Find a state Medicaid or CHIP office", url: OFFICIAL_ELIGIBILITY_SOURCES.medicaidStateContacts.url, description: "CMS lists state assistance, contact numbers, and application options." },
    ...(state?.code === "VA" ? [{ label: "Apply for Medicaid through CoverVA", url: "https://coverva.dmas.virginia.gov/apply", description: "Official Virginia application and assistance options." }] : []),
    ...(state?.code === "NC" ? [
      { label: "Apply for NC Medicaid through ePASS or county DSS", url: OFFICIAL_ELIGIBILITY_SOURCES.ncApply.url, description: "Official NC application instructions. For assistance, call 1-888-245-0179 or contact your county DSS." },
      ...(answers.longTermCare === "yes" ? [{ label: "Ask about NC home-based long-term care", url: OFFICIAL_ELIGIBILITY_SOURCES.ncHomeCare.url, description: "Official CAP/DA information, including referral and level-of-care assessment." }] : []),
    ] : []),
    ...(dual.length ? [
      { label: "Apply for Extra Help through Social Security", url: "https://www.ssa.gov/medicare/part-d-extra-help", description: "Official application for help with Medicare prescription drug costs." },
      { label: "Find a SHIP counselor", url: "https://www.shiphelp.org/", description: "Free, independent Medicare counseling and application assistance." },
    ] : []),
    ...(other.length ? [
      { label: "Find your official Health Insurance Marketplace", url: "https://www.healthcare.gov/marketplace-in-your-state/", description: "Official federal or state Marketplace application and enrollment information." },
      { label: "Find a community health center", url: "https://findahealthcenter.hrsa.gov/", description: "Official HRSA directory. Ask the health center about sliding fees if you need care while checking coverage." },
    ] : []),
    ...(state ? [{ label: state.agencyName, url: state.officialUrl, description: `Official ${state.name} Medicaid agency or program website.` }] : []),
  ];

  if (medicaid.some((card) => card.benefit)) sourceIds.add(OFFICIAL_ELIGIBILITY_SOURCES.medicaidBenefits.id);

  for (const card of [...medicare, ...medicaid, ...dual, ...other]) {
    for (const source of card.sourceIds) sourceIds.add(source);
  }

  const sourceById = Object.values(OFFICIAL_ELIGIBILITY_SOURCES).reduce<Record<string, OfficialSource>>((map, source) => {
    map[source.id] = source;
    return map;
  }, {});

  return {
    medicare,
    medicaid,
    dual,
    other,
    whatCouldChange,
    documents,
    nextSteps,
    officialLinks,
    sources: Array.from(sourceIds).map((id) => sourceById[id]).filter(Boolean),
    stateName: state?.name,
    incomplete,
  };
};

export const flattenScreeningResultText = (result: EligibilityScreeningResult) => [
  ...result.medicare.flatMap((card) => [card.label, card.title, ...card.why, ...card.verify]),
  ...result.medicaid.flatMap((card) => [card.label, card.title, ...card.why, ...card.verify]),
  ...result.dual.flatMap((card) => [card.label, card.title, ...card.why, ...card.verify]),
  ...result.other.flatMap((card) => [card.label, card.title, ...card.why, ...card.verify]),
  ...result.whatCouldChange,
  ...result.documents,
  ...result.nextSteps,
].join("\n");
