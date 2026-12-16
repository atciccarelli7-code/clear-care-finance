import { adultScreenPercent, nationalMagiWindow, povertyGuideline2026, stateMagiPercentages } from "@/data/nationwideMagiRules";
import type { StateCode } from "@/data/medicareMedicaidEligibilityData";
import type { IncomeComparison, NcMagiPath } from "./coverageNavigatorRules";

export function screenNationalMagiIncome(
  state: StateCode, path: NcMagiPath, age: number | null, size: number | null, income: number | null, date: string,
): IncomeComparison {
  if (date < nationalMagiWindow.from || date >= nationalMagiWindow.reviewBefore ||
      size === null || !Number.isInteger(size) || size < 1 || size > 30 ||
      income === null || !Number.isFinite(income) || income < 0) return { status: "unknown" };
  const row = stateMagiPercentages[state];
  if (!row) return { status: "unknown" };
  const percentage = path === "expansion" ? adultScreenPercent(state) :
    path === "pregnancy" ? row[3] :
    age !== null && age >= 0 && age < 19 ? row[age < 1 ? 0 : age < 6 ? 1 : 2] : null;
  if (percentage === null) return { status: "unknown" };
  // Compare rounded cents; never add another five-point disregard.
  const limit = Math.round(povertyGuideline2026(state, size) * percentage / 12) / 100;
  return { status: Math.round(income * 100) <= Math.round(limit * 100) ? "within" : "above",
    income, limit, base: limit, householdSize: size, estimated: true };
}
