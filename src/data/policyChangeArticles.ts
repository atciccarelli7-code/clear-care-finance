import type { Article } from "./articles";
import { SOURCE_PRESETS } from "./sources";

export const JANUARY_2027_MEDICARE_MEDICAID_CHANGES_ARTICLE: Article = {
  slug: "medicare-medicaid-changes-january-2027",
  title: "Medicare and Medicaid Changes Scheduled for January 1, 2027",
  category: "Medicare & Medicaid",
  readTime: "8 min read",
  promise: "What changes in January 2027 for Medicaid eligibility, renewals, and retroactive coverage, plus the new Original Medicare cost amounts.",
  audience: "Patients, caregivers, healthcare workers, case managers, social workers, discharge planners, and families trying to understand the 2027 Medicare and Medicaid policy environment.",
  summary: "January 2027 brings Medicaid community engagement rules for certain adults, six-month renewals for specific expansion coverage groups, and shorter retroactive coverage windows. Original Medicare also has new Part A and Part B costs. Check which Medicaid eligibility group you are in, when your renewal is due, and whether your state is using the optional transition period.",
  updateNote: "Added the CMS transition guidance, clarified the effective dates and coverage groups, and included announced 2027 Original Medicare costs.",
  body: [
    "This article is forward-looking. The rules have not fully taken effect yet, and federal guidance and state implementation details may change before or after January 1, 2027.",
    "The scheduled change is not a broad new Medicare benefit. It is mainly a Medicaid eligibility and verification change. Medicare beneficiaries may still be affected if they also rely on Medicaid for premiums, cost-sharing, long-term care, transportation, or home-based support.",
    "This article focuses on what the rule does, which groups may be affected, what paperwork may be involved, and what practical effects patients, caregivers, and healthcare workers may see."
  ],
  sections: [
    {
      title: "The quick answer",
      definition: "January 1, 2027 is the scheduled start date for a major Medicaid work or community-engagement rollout for certain adults.",
      keyPoints: [
        "For adults subject to the rule, one way to qualify is at least 80 hours per month of work, community service, a work program, or a combination.",
        "Enrollment in an educational program at least half-time is another way to qualify. Ask your state which documentation it needs and whether an exclusion or exception applies.",
        "The rules generally apply to certain adults ages 19 to 64 in Medicaid expansion or equivalent waiver coverage. People entitled to or enrolled in Medicare Part A, or enrolled in Part B, are excluded from this activity requirement.",
        "Starting with renewals scheduled on or after January 1, 2027, states must renew specified Medicaid expansion or equivalent waiver coverage every six months, subject to exceptions. Other eligibility groups retain their own renewal rules.",
        "Medicare is not being broadly redesigned for most current beneficiaries, but Medicaid changes can still affect Medicare patients who are dual eligible."
      ],
      watchOut: "CMS offered states an optional transition period through June 30, 2027, or a shorter period the state chooses. In participating states, people may still be asked to document activity, but the state can use the transition to avoid denials or disenrollments solely for failing to meet the activity requirement. Confirm your state’s dates and keep responding to notices."
    },
    {
      title: "What is changing in Medicaid",
      definition: "Medicaid is adding more frequent verification and activity documentation for some adults.",
      keyPoints: [
        "Some adults may need to show qualifying activity or an exemption.",
        "For applications on or after January 1, 2027, retroactive Medicaid coverage is generally limited to one month before the application month for expansion adults and two months for other eligibility groups, if the person otherwise qualifies for coverage of that care.",
        "A separate Medicaid expansion cost-sharing provision is scheduled for October 1, 2028.",
        "States will need to handle more eligibility, communication, and documentation work."
      ],
      watchOut: "A person may qualify but still need to complete forms, notices, uploads, address updates, or exemption steps on time."
    },
    {
      title: "What is changing in Medicare",
      definition: "Original Medicare premiums, deductibles, and coinsurance change for the 2027 benefit year.",
      keyPoints: [
        "The 2027 standard Part B premium is $209.40 per month, and the annual Part B deductible is $292.",
        "The 2027 Part A inpatient deductible is $1,776 per benefit period.",
        "For covered skilled nursing facility care under Original Medicare, the 2027 daily coinsurance for days 21 through 100 is $222. Coverage requirements still apply.",
        "Dual-eligible patients may feel Medicaid changes even if their Medicare card stays the same.",
        "Hospitals and long-term care providers may see effects through coverage checks, placement planning, and payment workflows."
      ],
      watchOut: "A Medicare card does not solve every cost-sharing or long-term care need. Some Medicare beneficiaries also rely on Medicaid to fill gaps."
    },
    {
      title: "Possible effects for patients and caregivers",
      keyPoints: [
        "More attention to renewal notices, verification letters, and state Medicaid communication.",
        "More need to keep address, phone, email, and household information updated with the state Medicaid agency.",
        "More need to save documents related to work, school, volunteering, caregiving, disability, pregnancy, postpartum status, medical frailty, or other possible exemption status.",
        "Possible delays if Medicaid is needed for discharge planning, long-term care, home care, or transportation.",
        "More confusion for families when a person has both Medicare and Medicaid."
      ]
    },
    {
      title: "Possible effects for healthcare workers",
      keyPoints: [
        "Case management and social work may see more renewal and verification questions.",
        "Bedside workers may hear more patient and family questions about Medicaid notices or coverage status.",
        "Discharge planning may require earlier checks when Medicaid is part of the plan.",
        "Hospitals that care for many Medicaid or uninsured patients may need to monitor coverage gaps and eligibility timing."
      ],
      watchOut: "The practical role is usually to connect patients with case management, social work, the state Medicaid agency, SHIP counselors, or other trusted enrollment help."
    }
  ],
  example: {
    title: "How this could show up in real life",
    body: "A patient has Medicare and Medicaid. Medicare helps with hospital and doctor coverage, but Medicaid helps with long-term care, premiums, transportation, or other support. If Medicaid paperwork is incomplete in 2027, the patient may still have Medicare, but the discharge plan, facility placement, home support, or out-of-pocket cost picture can change."
  },
  relatedCalculator: { label: "Medicare Cost Exposure Tool", href: "/tools/medicare-cost-exposure-tool" },
  commonMistakes: [
    "Thinking the January 1 change is mainly a new Medicare benefit.",
    "Assuming every Medicaid enrollee has the same requirement.",
    "Assuming exemption paperwork is unnecessary because the person seems obviously exempt.",
    "Waiting until discharge day or renewal deadline to ask for help.",
    "Forgetting that Medicaid changes can affect Medicare patients who are dual eligible."
  ],
  takeaway: "The January 1, 2027 change is mainly about Medicaid eligibility, verification, and documentation. For patients and caregivers, the practical step is to keep contact information current, open notices quickly, and save documentation. For healthcare workers, the practical effect may appear in discharge planning, coverage checks, long-term care access, and patient questions.",
  sources: [
    { name: "Medicaid.gov", pageTitle: "Community engagement", url: "https://www.medicaid.gov/resources-for-states/working-families-tax-cut-legislation/community-engagement", note: "Federal activity requirements, interim final rule and implementing guidance." },
    { name: "CMS", pageTitle: "Optional hold harmless period for community engagement implementation", url: "https://www.medicaid.gov/federal-policy-guidance/downloads/smd26006.pdf", note: "November 13, 2026 state Medicaid director letter on the optional transition." },
    { name: "CMS", pageTitle: "Summary of Medicaid and CHIP provisions", url: "https://www.medicaid.gov/medicaid/downloads/wftc-legsltn-overview-slide.pdf", note: "See sections 71107, 71112, 71119 and 71120 for affected groups and effective dates." },
    { name: "CMS", pageTitle: "2027 Medicare Parts A & B premiums and deductibles", url: "https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles", note: "Official 2027 premiums, deductibles and coinsurance for Original Medicare." },
    SOURCE_PRESETS.medicaidEligibility,
    SOURCE_PRESETS.medicaidLtss,
    SOURCE_PRESETS.cmsMedicaidCoordination,
    SOURCE_PRESETS.medicareLongTermCare,
    SOURCE_PRESETS.kffMedicareCoverageSnapshot
  ],
};
