import { ncMagiRules } from "@/data/northCarolinaCoverageRules";

export const vaMagiRules = {
  jurisdiction: "VA",
  source: "https://coverva.dmas.virginia.gov/learn/coverage-for-adults/adults-19-64-years-old",
  methodology: "https://www.dmas.virginia.gov/media/0aynyhxk/m04-1-1-26a.pdf",
  childSource: "https://coverva.dmas.virginia.gov/learn/coverage-for-children/medicaid-for-children-and-famis/",
  pregnancySource: "https://coverva.dmas.virginia.gov/learn/coverage-for-pregnant-individuals/cardinal-care-pregnancy-and-postpartum-coverage/",
  effectiveFrom: "2026-01-13",
  reviewBefore: "2027-01-01",
  lastVerified: "2026-12-06",
  rows: {
    expansion: [1836, 2489, 3142, 3795, 4449, 5102, 5755, 6408],
    child: [2727, 3697, 4668, 5638, 6608, 7579, 8549, 9519],
    pregnancy: [2727, 3697, 4668, 5638, 6608, 7579, 8549, 9519],
  },
  childAndPregnancyMedicaid: [1969, 2669, 3370, 4070, 4771, 5472, 6172, 6873],
} as const;

export type NcMagiPath = keyof typeof ncMagiRules.rows;
export type IncomeComparison = { status: "within" | "above"; income: number; limit: number; base: number; householdSize: number; estimated?: boolean } | { status: "unknown" };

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

export function screenVaMagiIncome(path: NcMagiPath, householdSize: number | null, monthlyIncome: number | null, asOf: string): IncomeComparison {
  if (asOf < vaMagiRules.effectiveFrom || asOf >= vaMagiRules.reviewBefore ||
      householdSize === null || !Number.isInteger(householdSize) || householdSize < 1 || householdSize > vaMagiRules.rows[path].length ||
      monthlyIncome === null || !Number.isFinite(monthlyIncome) || monthlyIncome < 0) return { status: "unknown" };
  const limit = vaMagiRules.rows[path][householdSize - 1];
  return { status: monthlyIncome <= limit ? "within" : "above", income: monthlyIncome, limit, base: limit, householdSize };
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
