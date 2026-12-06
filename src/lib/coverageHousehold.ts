export type HouseholdAnswer = "" | "yes" | "no" | "not-sure";
type Count = number | null | "not-sure";

export const emptyHousehold = {
  claimedBy: "" as "" | "nobody" | "parent" | "other" | "not-sure",
  parentException: "" as HouseholdAnswer,
  files: "" as HouseholdAnswer,
  spouseCounts: "" as HouseholdAnswer,
  taxDependents: null as Count,
  childrenAtHome: null as Count,
  parentsAndSiblings: null as Count,
  expectedBabies: null as Count,
  otherPregnancy: "" as HouseholdAnswer,
};

export type HouseholdAnswers = typeof emptyHousehold;

export function householdMethod(answers: HouseholdAnswers) {
  if (answers.claimedBy === "other" || answers.claimedBy === "parent" && answers.parentException === "yes") return "family";
  if (answers.claimedBy === "parent" && answers.parentException === "no") return "parent";
  if (answers.claimedBy !== "nobody") return null;
  return answers.files === "yes" ? "tax" : answers.files === "no" ? "family" : null;
}

const countIsKnown = (value: Count): value is number => typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 30;

export function estimateMagiHousehold(
  answers: HouseholdAnswers, age: number | null, pregnancy: HouseholdAnswer, state: string,
  checkOtherPregnancy = true,
) {
  const method = householdMethod(answers);
  if (!method || age === null || !Number.isInteger(age) || age < 0 || age > 120 ||
      (answers.spouseCounts !== "yes" && answers.spouseCounts !== "no")) return null;
  // A claimed applicant's own spouse can overlap with the filer's tax group.
  if (method === "parent" && answers.spouseCounts === "yes") return null;
  const groupCount = method === "family" ? answers.childrenAtHome : answers.taxDependents;
  const homeRelatives = method === "family" && age < 19 ? answers.parentsAndSiblings : 0;
  const expected = pregnancy === "yes" ? answers.expectedBabies : 0;
  if (!countIsKnown(groupCount) || !countIsKnown(homeRelatives) || !countIsKnown(expected) ||
      pregnancy === "not-sure" || (pregnancy === "yes" && expected === 0)) return null;
  const spouse = answers.spouseCounts === "yes" ? 1 : 0;
  const filer = method === "parent" ? 1 : 0;
  const people = 1 + spouse + filer + groupCount + homeRelatives;
  if (checkOtherPregnancy && state === "NC" && people > 1 && answers.otherPregnancy !== "no") return null;
  const reasons = [
    "the person applying",
    ...(filer ? ["the parent who claims them"] : []),
    ...(spouse ? [method === "tax" ? "their spouse" : "their spouse who lives with them"] : []),
    ...(groupCount ? [`${groupCount} ${method === "family" ? "children under 19 at home" : "other people on the tax return"}`] : []),
    ...(homeRelatives ? [`${homeRelatives} parents or siblings at home`] : []),
    ...(expected ? [`${expected} expected ${expected === 1 ? "baby" : "babies"}`] : []),
  ];
  return { size: people + expected, people, reasons };
}
