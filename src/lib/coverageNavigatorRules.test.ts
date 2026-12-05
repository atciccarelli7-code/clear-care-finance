import { describe, expect, it } from "vitest";
import { medicareInitialEnrollmentWindow, screenNcMagiIncome } from "./coverageNavigatorRules";
import { EMPTY_ELIGIBILITY_ANSWERS, evaluateMedicareMedicaidEligibility, screenMedicareSavingsProgramIncome, toMonthlyIncome } from "./medicareMedicaidEligibility";

const asOf = "2026-12-04";
const profile = { ...EMPTY_ELIGIBILITY_ANSWERS, state: "NC", age: 25, alreadyMedicare: "no", pregnancy: "no", incomeHouseholdConfirmed: "yes", householdSize: 1, incomePeriod: "monthly" } as const;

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
      { ...profile, income: 1500, incomeHouseholdConfirmed: "not-sure" as const },
      { ...profile, income: 1500, incomeNotSure: true },
    ];
    for (const answers of cases) {
      const result = evaluateMedicareMedicaidEligibility(answers, asOf);
      expect(result.medicaid.find(({ id }) => id === "nc-expansion-income")).toMatchObject({ label: "Income screen needs more information" });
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
