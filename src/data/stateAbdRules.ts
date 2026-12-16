// Primary state eligibility schedules; never substitute MAGI or Medicare Savings
// Program limits for ordinary aged, blind or disabled Medicaid. All amounts are
// published screening standards, not a determination of countable finances.
export const stateAbdRules = {
  NC: {
    effectiveFrom: "2026-04-01", reviewBefore: "2027-01-01",
    monthly: [1330, 1804], resources: [2000, 3000],
    sourceIds: ["ncAbdLimits", "ncAbdPolicy"],
    context: "NC uses the 100% poverty standard for ordinary aged, blind or disabled Medicaid. A separate one-third-reduced standard can apply depending on living arrangements.",
    alternative: "Ask about medically needy Medicaid and a medical deductible, protected eligibility categories, or Health Coverage for Workers with Disabilities if the person works.",
  },
  SC: {
    effectiveFrom: "2026-03-01", reviewBefore: "2027-01-01",
    monthly: [1330, 1804], resources: [9950, 14910],
    sourceIds: ["scEligibility"],
    context: "South Carolina publishes a 100% poverty income standard and its own resource limits for ordinary aged, blind or disabled Medicaid.",
    alternative: "Ask Healthy Connections to check all disability, Medicare assistance and other coverage categories, even above these amounts.",
  },
  VA: {
    effectiveFrom: "2026-01-13", reviewBefore: "2027-01-01",
    monthly: [1084, 1463], resources: [2000, 3000],
    sourceIds: ["vaAbd", "vaAbdFlyer", "vaEligibilityManual"],
    context: "Virginia publishes an 80% poverty standard including a $20 standard unearned-income disregard. It is not a second deduction.",
    alternative: "Ask about medically needy spenddown or Medicaid Works if the person is blind or disabled and working.",
  },
} as const;

export type AbdState = keyof typeof stateAbdRules;
export type AbdUnit = "" | "individual" | "couple" | "not-sure";

export function getAbdRule(state: string) {
  return Object.prototype.hasOwnProperty.call(stateAbdRules, state) ? stateAbdRules[state as AbdState] : undefined;
}

export function screenStateAbd(state: string, unit: AbdUnit, monthly: number | null, resources: number | null, date: string) {
  const rule = getAbdRule(state);
  if (!rule || date < rule.effectiveFrom || date >= rule.reviewBefore || (unit !== "individual" && unit !== "couple")) return null;
  const index = unit === "individual" ? 0 : 1;
  const monthlyLimit = rule.monthly[index];
  const resourceLimit = rule.resources[index];
  const compare = (amount: number | null, limit: number) => amount === null || !Number.isFinite(amount) || amount < 0
    ? "unknown" as const : Math.round(amount * 100) <= Math.round(limit * 100) ? "within" as const : "above" as const;
  return { monthlyLimit, resourceLimit, incomeStatus: compare(monthly, monthlyLimit), resourceStatus: compare(resources, resourceLimit) };
}
