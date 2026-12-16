import { describe, expect, it } from "vitest";
import { STATE_MEDICAID_LINKS, NON_EXPANSION_STATES } from "@/data/medicareMedicaidEligibilityData";
import { adultScreenPercent, stateMagiPercentages, povertyGuideline2026 } from "@/data/nationwideMagiRules";
import { screenNationalMagiIncome } from "./nationwideMagiScreen";
import { EMPTY_ELIGIBILITY_ANSWERS, evaluateMedicareMedicaidEligibility, screenMedicareSavingsProgramIncome, screenExtraHelp } from "./medicareMedicaidEligibility";
import { emptyHousehold } from "./coverageHousehold";

const date = "2026-12-16";
const profile = { ...EMPTY_ELIGIBILITY_ANSWERS, age: 30, alreadyMedicare: "no", pregnancy: "no",
  household: { ...emptyHousehold, claimedBy: "nobody", files: "yes", spouseCounts: "no", taxDependents: 0 },
  income: 1000, incomePeriod: "monthly" } as const;

describe("Nationwide Medicaid screening", () => {
  it("has a complete 51 jurisdiction registry and distinguishes expansion from waiver coverage", () => {
    expect(Object.keys(stateMagiPercentages).sort()).toEqual(STATE_MEDICAID_LINKS.map(s => s.code).sort());
    expect(STATE_MEDICAID_LINKS.filter(s => adultScreenPercent(s.code) === 138)).toHaveLength(41);
    expect(NON_EXPANSION_STATES).toHaveLength(10);
    expect(adultScreenPercent("GA")).toBe(100);
    expect(adultScreenPercent("WI")).toBe(100);
    expect(adultScreenPercent("TX")).toBeNull();
  });
  it.each(STATE_MEDICAID_LINKS)("routes adult, child, pregnancy and complex cases in $name", ({ code, officialUrl }) => {
    const adult = evaluateMedicareMedicaidEligibility({ ...profile, state: code }, date);
    expect(adult.officialLinks.some(l => l.url === officialUrl)).toBe(true);
    if (adultScreenPercent(code) !== null) {
      expect(adult.medicaid.find(c => c.id === code.toLowerCase() + "-expansion-income")?.comparison?.status).toBe("within");
    } else {
      expect(adult.medicaid.some(c => c.id === "medicaid-adult")).toBe(true);
      expect(adult.medicaid.every(c => !c.comparison)).toBe(true);
      expect(evaluateMedicareMedicaidEligibility({ ...profile, state: code, childrenInHousehold: "yes" }, date).medicaid.some(c => c.id === "state-parent-caretaker")).toBe(true);
    }
    const child = evaluateMedicareMedicaidEligibility({ ...profile, state: code, age: 8 }, date);
    expect(child.medicaid.find(c => c.id === code.toLowerCase() + "-child-income")?.comparison?.status).toBe("within");
    const pregnant = evaluateMedicareMedicaidEligibility({ ...profile, state: code, pregnancy: "yes", household: { ...profile.household, expectedBabies: 1 } }, date);
    expect(pregnant.medicaid.find(c => c.id === code.toLowerCase() + "-pregnancy-income")?.comparison?.status).toBe("within");
    const complex = evaluateMedicareMedicaidEligibility({ ...profile, state: code, age: 70, alreadyMedicare: "yes", longTermCare: "yes", mspApplicationUnit: "individual", monthlyMspIncome: 1000 }, date);
    expect(complex.medicaid.some(c => c.id === "medicaid-long-term-care")).toBe(true);
    expect(complex.dual.some(c => c.id === "dual-msp-federal-screen")).toBe(true);
    expect(complex.medicaid.every(c => !c.comparison)).toBe(true);
  });
  it("handles geographic poverty rates and boundary cents without double disregard", () => {
    expect(povertyGuideline2026("AK", 4)).toBe(41250);
    expect(povertyGuideline2026("HI", 4)).toBe(37950);
    expect(screenNationalMagiIncome("CA", "expansion", 30, 1, 1835.4, date)).toMatchObject({status: "within", limit: 1835.4});
    expect(screenNationalMagiIncome("CA", "expansion", 30, 1, 1835.41, date)).toMatchObject({status: "above"});
    expect(screenNationalMagiIncome("AK", "expansion", 30, 1, 2294.25, date)).toMatchObject({status: "within", limit: 2294.25});
    expect(screenNationalMagiIncome("HI", "expansion", 30, 1, 2111.4, date)).toMatchObject({status: "within", limit: 2111.4});
  });
  it("uses the child's age-dependent upper coverage guideline", () => {
    expect(screenNationalMagiIncome("NM", "child", 5, 1, 3500, date)).toMatchObject({status: "within", limit: 4056.5});
    expect(screenNationalMagiIncome("NM", "child", 6, 1, 3500, date)).toMatchObject({status: "above", limit: 3258.5});
    expect(screenNationalMagiIncome("MN", "child", 0, 1, 3800, date)).toMatchObject({status: "within"});
    expect(screenNationalMagiIncome("MN", "child", 1, 1, 3800, date)).toMatchObject({status: "above"});
  });
  it("does not calculate stale, unknown, invalid or unsupported estimates", () => {
    for (const [size, income, asOf] of [[1, 1000, "2027-01-01"], [null, 1000, date], [1, null, date], [1.5, 1000, date], [1, -1, date]] as const)
      expect(screenNationalMagiIncome("CA", "expansion", 30, size, income, asOf)).toEqual({status: "unknown"});
    expect(screenNationalMagiIncome("TX", "expansion", 30, 1, 0, date)).toEqual({status: "unknown"});
    const uncertain = evaluateMedicareMedicaidEligibility({...profile, state: "CA", household: {...profile.household, taxDependents: 1, otherPregnancy: "not-sure"}}, date);
    expect(uncertain.medicaid[0].comparison).toBeUndefined();
  });
  it("uses published CMS Alaska and Hawaii MSP and Extra Help amounts", () => {
    expect(screenMedicareSavingsProgramIncome(1683,"individual",date,"AK").tier).toBe("qmb");
    expect(screenMedicareSavingsProgramIncome(1684,"individual",date,"AK").tier).toBe("slmb");
    expect(screenMedicareSavingsProgramIncome(2821,"married-couple",date,"HI").tier).toBe("qi");
    expect(screenExtraHelp({...profile,state:"HI",mspApplicationUnit:"individual",extraHelpAnnualIncome:27540,extraHelpResources:18090},date)).toBe("within");
  });
});
