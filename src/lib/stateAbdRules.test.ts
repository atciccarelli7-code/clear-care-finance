import { describe, it, expect } from "vitest";
import { getAbdRule, screenStateAbd } from "@/data/stateAbdRules";
import { EMPTY_ELIGIBILITY_ANSWERS, evaluateMedicareMedicaidEligibility, canCompareStateAbd } from "./medicareMedicaidEligibility";

const date = "2026-12-16";
const adult = { ...EMPTY_ELIGIBILITY_ANSWERS, state: "NC", age: 70, alreadyMedicare: "yes", longTermCare: "no", abdUnit: "individual", abdMonthlyIncome: 1200, abdResources: 1500 } as const;

describe("State ABD primary-policy layer", () => {
  it.each([ ["NC", 1330, 1804, 2000, 3000], ["SC", 1330, 1804, 9950, 14910], ["VA", 1084, 1463, 2000, 3000] ] as const)("uses %s state-specific income and resource boundaries", (state, single, couple, sr, cr) => {
    expect(screenStateAbd(state,"individual",single,sr,date)).toMatchObject({incomeStatus:"within",resourceStatus:"within",monthlyLimit:single,resourceLimit:sr});
    expect(screenStateAbd(state,"couple",couple,cr,date)).toMatchObject({incomeStatus:"within",resourceStatus:"within",monthlyLimit:couple,resourceLimit:cr});
    expect(screenStateAbd(state,"individual",single + .01,sr + .01,date)).toMatchObject({incomeStatus:"above",resourceStatus:"above"});
  });
  it("fails closed on missing, unknown, stale, invalid and unsupported inputs", () => {
    expect(screenStateAbd("NC","individual",null,-1,date)).toMatchObject({incomeStatus:"unknown",resourceStatus:"unknown"});
    expect(screenStateAbd("SC","individual",100,100,"2027-01-01")).toBeNull();
    expect(screenStateAbd("VA","individual",100,100,"2026-01-12")).toBeNull();
    expect(screenStateAbd("NC","not-sure",100,100,date)).toBeNull();
    expect(screenStateAbd("TX","individual",100,100,date)).toBeNull();
    expect(getAbdRule("toString")).toBeUndefined();
  });
  it("shows state comparisons with sources and never treats income or assets as a denial", () => {
    for (const state of ["NC", "SC", "VA"] as const) {
      const result = evaluateMedicareMedicaidEligibility({...adult,state,abdMonthlyIncome:5000,abdResources:20000},date);
      const card = result.medicaid.find(c=>c.id===`${state.toLowerCase()}-abd-policy`)!;
      expect(card.label).toBe("State financial review recommended");
      expect(card.verify.join(" ")).toContain("Apply even if");
      expect(card.sourceIds.every(id=>result.sources.some(s=>s.id===id))).toBe(true);
      expect(result.medicaid.some(c=>c.id==="state-referral-only")).toBe(false);
    }
  });
  it("does not apply community thresholds to LTC, SSI, children or unknown age", () => {
    for (const change of [{longTermCare:"yes"},{longTermCare:"not-sure"},{ssi:"yes"},{age:17},{ageNotSure:true}] as const)
      expect(canCompareStateAbd({...adult,...change})).toBe(false);
    const result = evaluateMedicareMedicaidEligibility({...adult,longTermCare:"yes",careSetting:"facility"},date);
    expect(result.medicaid.some(c=>c.id==="nc-abd-policy")).toBe(false);
    expect(result.medicaid.find(c=>c.id==="nc-ltss-policy")?.why.join(" ")).toContain("$70");
    expect(evaluateMedicareMedicaidEligibility({...adult,longTermCare:"yes"},"2027-01-01").medicaid.find(c=>c.id==="nc-ltss-policy")?.why.join(" ")).not.toContain("$70");
    expect(evaluateMedicareMedicaidEligibility({...adult,ssi:"yes"},date).medicaid.some(c=>c.id==="nc-ssi-policy")).toBe(true);
  });
  it("withholds stale figures and identifies unknown estimates", () => {
    expect(evaluateMedicareMedicaidEligibility(adult,"2027-01-01").medicaid.find(c=>c.id==="nc-abd-policy")?.why.join(" ")).toContain("withheld comparisons");
    expect(evaluateMedicareMedicaidEligibility({...adult,abdResources:null},date).medicaid.find(c=>c.id==="nc-abd-policy")?.label).not.toContain("Both estimates");
  });
});
