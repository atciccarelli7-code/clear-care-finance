import { ncMagiRules } from "@/data/northCarolinaCoverageRules";

export type NcMagiPath = keyof typeof ncMagiRules.rows;
export type IncomeComparison = { status: "within" | "above"; income: number; limit: number; base: number; householdSize: number } | { status: "unknown" };

export function screenNcMagiIncome(path: NcMagiPath, householdSize: number | null, monthlyIncome: number | null, asOf: string): IncomeComparison {
  if (asOf < ncMagiRules.effectiveFrom || asOf >= ncMagiRules.reviewBefore ||
      householdSize === null || !Number.isInteger(householdSize) || householdSize < 1 || householdSize > 10 ||
      monthlyIncome === null || !Number.isFinite(monthlyIncome) || monthlyIncome < 0) {
    return { status: "unknown" };
  }

  const base = ncMagiRules.rows[path][householdSize - 1];
  const limitCents = base * 100 + ncMagiRules.disregardCents[householdSize - 1];
  return {
    status: Math.round(monthlyIncome * 100) <= limitCents ? "within" : "above",
    income: monthlyIncome,
    limit: limitCents / 100,
    base,
    householdSize,
  };
}

const monthLabel = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "long", year: "numeric" });

export function medicareInitialEnrollmentWindow(turning65Month: string, firstDay: "yes" | "no" | "not-sure" | "") {
  if (!/^20\d{2}-(0[1-9]|1[0-2])$/.test(turning65Month) || (firstDay !== "yes" && firstDay !== "no")) return null;
  const [year, month] = turning65Month.split("-").map(Number);
  const anchor = month - 1 - (firstDay === "yes" ? 1 : 0);
  const display = (offset: number) => monthLabel.format(new Date(Date.UTC(year, anchor + offset, 1)));
  return { starts: display(-3), eligibilityMonth: display(0), ends: display(3) };
}

export function localPolicyDate(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

export const federalMspWindow = { from: "2026-01-01", reviewBefore: "2027-01-01" } as const;
