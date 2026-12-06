import { emptyHousehold, estimateMagiHousehold } from "./coverageHousehold";
import { describe, expect, it } from "vitest";
import { medicareInitialEnrollmentWindow, screenNcMagiIncome, screenVaMagiIncome } from "./coverageNavigatorRules";
import { EMPTY_ELIGIBILITY_ANSWERS, evaluateMedicareMedicaidEligibility, screenMedicareSavingsProgramIncome, screenExtraHelp, sumMagiIncome, toMonthlyIncome } from "./medicareMedicaidEligibility";

const asOf = "2026-12-04";
const profile = { ...EMPTY_ELIGIBILITY_ANSWERS, state: "NC", age: 25, alreadyMedicare: "no", pregnancy: "no", household: { ...emptyHousehold, claimedBy: "nobody", files: "yes", spouseCounts: "no", taxDependents: 0 }, incomePeriod: "monthly" } as const;

describe("Coverage Navigator policy boundaries", () => {
  it.each([
    [1835.49, "within"], [1835.50, "within"], [1835.51, "above"],
  ])("uses the NC expansion base of 1769 and conditional disregard of 66.50 for an income of %d", (income, status) => {
    expect(screenNcMagiIncome("expansion", 1, income, asOf)).toMatchObject({ status, base: 1769, limit: 1835.50 });
  });

  it("uses independent NC pregnancy and child program rows", () => {
    expect(screenNcMagiIncome("pregnancy", 2, 3600, asOf)).toMatchObject({ status: "within", base: 3535, limit: 3625.17 });
    expect(screenNcMagiIncome("child", 4, 5940.51, asOf)).toMatchObject({ status: "above", base: 5803, limit: 5940.50 });
  });

  it("distinguishes current and expired schedules and non-comparable inputs", () => {
    expect(screenNcMagiIncome("expansion", 1, 1600, "2026-03-31")).toEqual({ status: "unknown" });
    expect(screenNcMagiIncome("expansion", 1, 1600, "2026-04-01")).toMatchObject({ status: "within" });
    expect(screenNcMagiIncome("expansion", 1, 1600, "2027-04-01")).toEqual({ status: "unknown" });
    expect(screenNcMagiIncome("expansion", 1.5, 1000, asOf)).toEqual({ status: "unknown" });
    expect(screenNcMagiIncome("expansion", 1, null, asOf)).toEqual({ status: "unknown" });
    expect(screenMedicareSavingsProgramIncome(1000, "individual", "2027-01-01").tier).toBe("not-screened");
  });

  it("keeps a non-expansion state on official referral and routes Marketplace help", () => {
    const result = evaluateMedicareMedicaidEligibility({ ...profile, state: "TX", coverage: "job-loss", income: 1500 }, asOf);
    expect(result.medicaid.some(({ id }) => id === "state-referral-only")).toBe(true);
    expect(result.medicaid.every(({ comparison }) => comparison === undefined)).toBe(true);
    expect(result.other[0].id).toBe("marketplace-referral");
  });

  it("keeps estimated annual income and unknown household composition out of NC monthly comparisons", () => {
    const cases = [
      { ...profile, income: 20000, incomePeriod: "annual" as const },
      { ...profile, income: 1500, household: { ...emptyHousehold, claimedBy: "not-sure" as const } },
      { ...profile, income: 1500, incomeNotSure: true },
    ];
    for (const answers of cases) {
      const result = evaluateMedicareMedicaidEligibility(answers, asOf);
      expect(result.medicaid.find(({ id }) => id === "nc-expansion-income")).toMatchObject({ label: "Official review recommended" });
    }
  });

  it("compares the applicant’s own cost-assistance estimate and keeps complex care on official review", () => {
    const result = evaluateMedicareMedicaidEligibility({
      ...profile, age: 70, alreadyMedicare: "yes", longTermCare: "yes", mspApplicationUnit: "married-couple", monthlyMspIncome: 1824, income: 5000,
    }, asOf);
    expect(result.dual.map(({ id }) => id)).toEqual(["dual-msp-federal-screen", "medicare-extra-help"]);
    expect(result.medicaid.some(({ id }) => id === "medicaid-long-term-care")).toBe(true);
    expect(result.officialLinks.some(({ url }) => url.includes("community-alternatives-program"))).toBe(true);
  });

  it("converts steady weekly, biweekly, and semimonthly pay independently", () => {
    expect(toMonthlyIncome(300, "weekly")).toBeCloseTo(1300);
    expect(toMonthlyIncome(600, "biweekly")).toBeCloseTo(1300);
    expect(toMonthlyIncome(600, "semimonthly")).toBe(1200);
    expect(toMonthlyIncome(Number.POSITIVE_INFINITY, "monthly")).toBeNull();
  });

  it("shifts all seven enrollment months for a January 1 birthday", () => {
    expect(medicareInitialEnrollmentWindow("2027-01", "yes")).toEqual({
      starts: "September 2026", eligibilityMonth: "December 2026", ends: "March 2027",
    });
    expect(medicareInitialEnrollmentWindow("2027-01", "no")).toEqual({
      starts: "October 2026", eligibilityMonth: "January 2027", ends: "April 2027",
    });
    expect(medicareInitialEnrollmentWindow("2027-01", "not-sure")).toBeNull();
  });

  it("withholds a date calculation when age conflicts with the month entered", () => {
    const result = evaluateMedicareMedicaidEligibility({ ...profile, age: 65, turning65Month: "2027-01", birthdayFirstDay: "no" }, asOf);
    expect(result.medicare.find(({ id }) => id === "medicare-initial-window")?.title).toBe("Check your initial enrollment window");
  });
});

describe("Household interview", () => {
  const filer = profile.household;
  it("does not count a roommate and does count a married couple and two dependents", () => {
    expect(estimateMagiHousehold(filer, 25, "no", "NC")?.size).toBe(1);
    expect(estimateMagiHousehold({ ...filer, spouseCounts: "yes", taxDependents: 2, otherPregnancy: "no" }, 35, "no", "NC")?.size).toBe(4);
  });
  it("counts a non-filer's children at home but leaves an unresolved additional pregnancy for the state", () => {
    const family = { ...emptyHousehold, claimedBy: "nobody", files: "no", spouseCounts: "no", childrenAtHome: 2 } as const;
    expect(estimateMagiHousehold({ ...family, otherPregnancy: "no" }, 29, "no", "NC")?.size).toBe(3);
    expect(estimateMagiHousehold({ ...family, otherPregnancy: "yes" }, 29, "no", "NC")).toBeNull();
  });
  it("branches between a parent's tax return and live-in relatives after a custody exception", () => {
    const child = { ...emptyHousehold, claimedBy: "parent", parentException: "no", spouseCounts: "no", taxDependents: 2, otherPregnancy: "no" } as const;
    expect(estimateMagiHousehold(child, 7, "no", "NC")?.size).toBe(4);
    expect(estimateMagiHousehold({ ...child, parentException: "yes", childrenAtHome: 0, parentsAndSiblings: 1 }, 7, "no", "NC")?.size).toBe(2);
    expect(estimateMagiHousehold({ ...child, parentException: "not-sure" }, 7, "no", "NC")).toBeNull();
  });
  it("counts the expected babies for the pregnant applicant and withholds a guess when the count is unknown", () => {
    expect(estimateMagiHousehold({ ...filer, expectedBabies: 2 }, 29, "yes", "NC")?.size).toBe(3);
    expect(estimateMagiHousehold(filer, 29, "yes", "NC")).toBeNull();
  });
  it("budgets North Carolina weekly wages using the state handbook factor of 4.3", () => {
    const result = evaluateMedicareMedicaidEligibility({ ...profile, income: 425, incomePeriod: "weekly" }, asOf);
    expect(result.medicaid.find(({ id }) => id === "nc-expansion-income")?.comparison).toMatchObject({ income: 1827.5, status: "within" });
  });
  it.each([[1835.99, "within"], [1836, "within"], [1836.01, "above"]] as const)("compares Virginia's published $1,836 amount against %f", (income, status) => {
    expect(screenVaMagiIncome("expansion", 1, income, asOf)).toMatchObject({ status, limit: 1836 });
    expect(screenVaMagiIncome("expansion", 1, income, "2027-01-01")).toEqual({ status: "unknown" });
  });
  it("routes Virginia adult and child pathways", () => {
    expect(evaluateMedicareMedicaidEligibility({ ...profile, state: "VA", income: 1836 }, asOf).medicaid[0]).toMatchObject({ id: "va-expansion-income", comparison: { status: "within" } });
    expect(evaluateMedicareMedicaidEligibility({ ...profile, state: "VA", age: 7, income: 1836 }, asOf).medicaid[0].id).toBe("va-child-income");
  });
});

describe("Medicare follow-ups", () => {
  it.each([[18090, "within"], [18090.01, "above"], [null, "unknown"]] as const)("compares Extra Help with $%s in assets", (resources, expected) => {
    const inputs = { ...profile, mspApplicationUnit: "individual", extraHelpAnnualIncome: 23940, extraHelpResources: resources } as const;
    expect(screenExtraHelp(inputs, asOf)).toBe(expected);
    expect(screenExtraHelp({ ...inputs, state: "AK" }, asOf)).toBe("unknown");
    expect(screenExtraHelp(inputs, "2027-01-01")).toBe("unknown");
  });
  it("shows QDWI as a referral when disability benefits and Part A were lost after return to work", () => {
    const result = evaluateMedicareMedicaidEligibility({ ...profile, disability: "yes", qdwi: "yes" }, asOf);
    expect(result.dual.some(({ id }) => id === "medicare-qdwi")).toBe(true);
  });
  it("shows separate Part A and Part B guidance for someone near Medicare age and their current job coverage", () => {
    const result = evaluateMedicareMedicaidEligibility({ ...profile, age: 65, coverage: "active-work", workRecord: "yes" }, asOf);
    const card = result.medicare.find(({ id }) => id === "medicare-parts-a-b");
    expect(card?.why.join(" ")).toMatch(/without a monthly premium.*Special Enrollment Period/);
  });
});

it("adds the benefit and earnings sources counted for the MAGI estimate and leaves out SSI", () => {
  expect(sumMagiIncome({ wages: 1000, selfEmployment: 50, ssi: 800, ssdi: 450, unemployment: 100 })).toBe(1600);
  expect(sumMagiIncome({ ssi: 800 })).toBe(0);
  expect(sumMagiIncome({})).toBeNull();
  expect(sumMagiIncome({ wages: -50 })).toBeNull();
});

it("compares Virginia's child and pregnancy FAMIS rows independently of adult expansion", () => {
  expect(screenVaMagiIncome("child", 3, 4668, asOf)).toMatchObject({ status: "within", limit: 4668 });
  expect(screenVaMagiIncome("pregnancy", 3, 4668.01, asOf)).toMatchObject({ status: "above", limit: 4668 });
});
