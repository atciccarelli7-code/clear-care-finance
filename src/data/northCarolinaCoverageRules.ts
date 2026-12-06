// NC Medicaid MA-3321, effective April 1, 2026. The 5% disregard is published separately.
export const ncMagiRules = {
  version: "NC-MA-3321-2026-04",
  effectiveFrom: "2026-04-01",
  reviewBefore: "2027-04-01",
  source: "https://policies.ncdhhs.gov/wp-content/uploads/MA-3321-MAGI-Income-3.pdf",
  methodology: "https://policies.ncdhhs.gov/wp-content/uploads/MA-3306-MAGI-1.pdf",
  rows: {
    expansion: [1769, 2399, 3028, 3658, 4288, 4917, 5547, 6176, 6806, 7435],
    pregnancy: [2607, 3535, 4463, 5390, 6318, 7246, 8174, 9101, 10029, 10957],
    child: [2807, 3806, 4804, 5803, 6802, 7800, 8799, 9798, 10797, 11795],
  },
  monthlyPayFactors: { weekly: 4.3, biweekly: 2.15, semimonthly: 2, monthly: 1 },
  disregardCents: [6650, 9017, 11383, 13750, 16117, 18483, 20850, 23217, 25583, 27950],
} as const;

export const ncWorkPolicyUrl = "https://medicaid.ncdhhs.gov/beneficiaries/impact-hr-1-and-federal-changes-medicaid/work-and-community-engagement-requirement";
export const ncApplicationUrl = "https://medicaid.ncdhhs.gov/apply";
export const ncHomeCareUrl = "https://medicaid.ncdhhs.gov/beneficiaries/long-term-services-and-supports/community-alternatives-program-disabled-adults";
