import type { Article } from "./articles";

type FromBedsideArticle = Article & {
  specialTag?: string;
};

export const FROM_BEDSIDE_ARTICLES: FromBedsideArticle[] = [
  {
    slug: "from-the-bedside-medicare-prescription-cost",
    title: "Why Is My Prescription So Expensive If I Have Medicare?",
    category: "Medicare",
    specialTag: "From the Bedside",
    readTime: "6 min read",
    lastReviewedAt: "2026-12-16",
    rulesEffectiveAt: "2027-01-01",
    nextReviewAt: "2027-10-01",
    timeSensitive: true,
    reviewScope: "CMS final 2027 Part D deductible and out-of-pocket threshold; covered drug stages, examples, and Medicare Prescription Payment Plan.",
    updateNote: "Updated December 2026 with the finalized 2027 limits, the 2026 comparison, and examples of reaching the annual drug cap early.",
    promise: "Understand Medicare Part D’s 2027 deductible and $2,400 drug spending cap, and why one or two expensive fills could mean $0 for covered prescriptions later in the year.",
    audience: "Patients, caregivers, and healthcare workers helping someone understand Medicare drug costs.",
    summary: "Beginning January 1, 2027, Medicare Part D’s maximum annual deductible is $700 and its annual out-of-pocket limit for covered Part D drugs is $2,400, up from $615 and $2,100 in 2026. Once qualifying drug expenses reach that limit, you owe no additional copays or coinsurance for covered Part D prescriptions through December 31. A person taking expensive medication could reach the limit in just one or two pharmacy visits.",
    body: [
      "A patient was ready to leave the hospital, but the discharge conversation kept coming back to one medication: Xifaxan, also known by its generic name, rifaximin.",
      "The medical plan made sense clinically, but the patient and their significant other were focused on the pharmacy counter. The prescription had been costing hundreds of dollars per fill even though the patient had Medicare drug coverage through a managed Medicare plan.",
      "That is the part patients struggle with. They hear \"covered,\" but then they see a bill that still feels impossible. From the bedside, that gap between \"covered\" and \"affordable today\" is where a lot of fear, frustration, and medication nonadherence begins.",
      "Medicare drug coverage can still leave someone with a large pharmacy bill when the drug is expensive and the plan uses coinsurance instead of a flat copay. A copay is a fixed amount. Coinsurance is a percentage. If a medication has a high plan cost and the patient owes a percentage of that cost, the patient responsibility can land in the hundreds of dollars.",
      "That does not automatically mean the bill is wrong. It also does not mean the patient has no options. It means the patient needs to understand whether the drug is actually covered by the plan, whether it is subject to a deductible, copay, or coinsurance, how much has already counted toward the Part D out-of-pocket limit, and whether lower-cost alternatives, assistance programs, exceptions, or payment options are available.",
      "Beginning January 1, 2027, the most a Medicare Part D plan can require as an annual drug deductible is $700, compared with $615 in 2026. A plan may have a smaller deductible or none at all. The annual covered-drug out-of-pocket cap increases from $2,100 in 2026 to $2,400 in 2027. The deductible is included in that cap; it is not an additional $700 on top of it.",
      "Think of the drug benefit in three stages. First, you satisfy any deductible that applies to the medication. Next, under the standard benefit, you pay 25% of the covered drug’s negotiated cost; individual plans may instead use different copays or coinsurance. Finally, once qualifying expenses accumulate to $2,400 in 2027, you enter catastrophic coverage. No additional cost sharing is due on covered Part D drugs during the rest of that calendar year. Certain payments on your behalf, such as Extra Help, may also count.",
      "The distinction between the price of a medication and the portion you actually owe is important. A $4,000 prescription does not automatically meet a $2,400 out-of-pocket maximum. It is the qualifying patient cost sharing (and certain other qualifying payments), not the full price your pharmacy charges the plan, that determines when you reach the limit.",
      "Consider a hypothetical patient with a $700 deductible, 25% coinsurance after the deductible, no prior drug spending, and a covered specialty medication with a negotiated cost of $4,000 per monthly fill. In January they owe $700 plus 25% of the remaining $3,300, or $825, for a total of $1,525. By February they have only $875 left before hitting the annual cap. Although normal coinsurance would be $1,000, they owe only $875 on that refill. From then through December, their cost sharing for every covered Part D prescription is $0.",
      "In fact, under the same assumptions, a single covered prescription priced at $7,500 could reach the entire annual limit: $700 plus 25% of $6,800 equals $2,400. These are illustrations, not quotes for any specific drug or plan. Insulin, certain adult vaccines, assistance programs, and actual plan benefits may follow different cost-sharing rules.",
      "What matters is the total cost over the year, not just the first pharmacy receipt. A steep bill in January may be followed by months of much lower or zero medication cost sharing. That matters when a family is deciding whether it can afford a necessary prescription at discharge. It does not make the initial bill affordable, and it is not a reason to buy more medication than prescribed. The deductible and spending accumulator generally reset each January 1.",
      "The limit covers eligible Part D prescription costs only. It does not include monthly plan premiums, drugs that are not covered by Part D, or Part A and Part B medical expenses, including drugs billed under Part B. A cash purchase or discount-card transaction outside your Medicare drug benefit generally does not count automatically; confirm with the plan before deciding how to pay. The Medicare Advantage medical out-of-pocket maximum is separate from the Part D drug cap.",
      "The Medicare Prescription Payment Plan is a payment option available through Medicare drug plans and Medicare Advantage plans with drug coverage. It lets eligible out-of-pocket costs for covered drugs be spread across the calendar year instead of being paid all at once at the pharmacy.",
      "This is important, but it needs to be explained carefully: the Medicare Prescription Payment Plan does not make the drug cheaper. It helps manage timing. That can still matter when the problem is not the total annual amount, but the immediate shock of paying hundreds of dollars at once.",
      "For someone who expects to reach the 2027 cap in January, the Prescription Payment Plan could distribute that $2,400 liability into roughly $200 per month over the full year, assuming enrollment is active before the first fill and the entire cap is reached in January. The pharmacy would collect no cost sharing at pickup while the plan sends monthly bills. This is not forgiveness: payments already owed remain due even after catastrophic coverage begins. Actual monthly bills depend on enrollment timing and prescription claims.",
      "Before stopping or skipping a medication because of price, ask the pharmacist whether the claim was processed through the Medicare drug plan. Ask the plan how much qualifying spending has accumulated, whether a coverage exception or lower-cost alternative could help, and whether you qualify for Extra Help. Check your monthly prescription Explanation of Benefits to see the amount counted toward the cap. Medication decisions belong with the patient, prescriber, pharmacist, and drug plan — not with panic at the pharmacy counter."
    ],
    comparisonTable: {
      headers: [
        "Part D cost",
        "2026",
        "2027 (from Jan. 1)"
      ],
      rows: [
        [
          "Maximum annual deductible",
          "$615",
          "$700"
        ],
        [
          "Annual covered-drug out-of-pocket cap",
          "$2,100",
          "$2,400"
        ],
        [
          "Covered Part D cost sharing after cap",
          "$0 through Dec. 31, 2026",
          "$0 through Dec. 31, 2027"
        ]
      ]
    },
    example: {
      title: "Two expensive fills, then $0 for covered prescriptions",
      body: "In the hypothetical $4,000-per-fill example, the patient pays $1,525 in January and $875 in February. Total qualifying spending: $2,400. March through December: $0 for covered Part D drugs (premiums still apply). This is why it matters to check your year-to-date spending, rather than multiplying January’s bill by 12."
    },
    commonMistakes: [
      "Assuming covered means cheap.",
      "Assuming the deductible is in addition to the annual drug cap.",
      "Confusing the drug’s full price with the portion that counts toward your out-of-pocket maximum.",
      "Assuming Part D’s limit also covers hospital bills, doctor visits, or noncovered prescriptions.",
      "Paying cash or using a discount card without asking whether that spending counts toward your Medicare drug plan.",
      "Stopping or skipping a medication without talking to the prescriber."
    ],
    questionsHeading: "Questions to ask before paying for an expensive prescription",
    questionsToAsk: [
      "Is this medication covered by my Part D plan, and was the claim processed through that plan?",
      "How much have I accumulated toward my annual drug out-of-pocket cap?",
      "Does my deductible apply to this drug, and what copay or coinsurance do I owe?",
      "Could Extra Help, a coverage exception, a clinically appropriate alternative, or the Medicare Prescription Payment Plan help?"
    ],
    takeaway: "In 2027, the maximum Part D deductible is $700, included within the $2,400 annual covered-drug spending cap. Reaching the cap early can eliminate additional cost sharing for covered prescriptions through December. If the first fill is unaffordable, ask your plan about payment arrangements or assistance before skipping medication.",
    sources: [
      {
        name: "Centers for Medicare & Medicaid Services",
        pageTitle: "Final CY 2027 Medicare Advantage and Part D Rate Announcement, Attachment V, Tables V-2 and V-6",
        url: "https://www.cms.gov/files/document/2027-announcement.pdf",
        note: "Final 2026 and 2027 Part D standard benefit amounts and standard 25% initial coverage cost sharing."
      },
      {
        name: "Medicare.gov",
        pageTitle: "How much does Medicare drug coverage cost?",
        url: "https://www.medicare.gov/health-drug-plans/part-d/basics/costs",
        note: "Official explanation of 2026 and 2027 deductibles, drug caps, covered-drug stages, premiums, and explanation of benefits."
      },
      {
        name: "Medicare.gov",
        pageTitle: "Medicare & You 2027, Section 6",
        url: "https://www.medicare.gov/publications/10050-medicare-and-you.pdf",
        note: "2027 covered drug costs, Part D annual cap, and prescription payment plan."
      },
      {
        name: "Medicare.gov",
        pageTitle: "What’s the Medicare Prescription Payment Plan?",
        url: "https://www.medicare.gov/prescription-payment-plan",
        note: "Optional monthly billing arrangement for covered drug costs, not a cost reduction."
      },
      {
        name: "Medicare.gov",
        pageTitle: "Help with drug costs",
        url: "https://www.medicare.gov/basics/costs/help/drug-costs",
        note: "Extra Help and other assistance options."
      }
    ]
  },
  {
    slug: "from-the-bedside-long-term-care-medicaid-hospital-delay",
    title: "From the Bedside: Long-Term Care Medicaid Should Not Wait Until a Crisis",
    category: "Medicaid",
    specialTag: "From the Bedside",
    readTime: "7 min read",
    promise: "A bedside look at why older adults can get stuck in the hospital while families scramble for long-term care Medicaid, nursing home placement, and a plan to preserve function.",
    audience: "Older adults, caregivers, adult children, discharge planners, and healthcare workers trying to understand long-term care planning before a hospital crisis.",
    summary:
      "In one recent week at the bedside, I saw multiple older adults who no longer had a safe discharge plan. Their families could not provide the level of care they needed at home, short-term rehab was hesitant because there was no realistic plan after rehab, and everyone was waiting on long-term care Medicaid so the patient could be placed safely. The painful lesson is simple: Medicare is not long-term custodial care coverage. Medicaid may help pay for long-term services and supports for people who qualify under state rules, but waiting until the hospital discharge crisis can leave patients stuck in the wrong place while their mobility and independence may also worsen.",
    body: [
      "In one recent week at the bedside, I saw the same problem more than once: an older adult was medically past the acute emergency, but still could not safely leave the hospital.",
      "The reason was not that nobody cared. The family cared. The care team cared. Case management cared. The problem was that the patient needed more help than the family could safely provide, and there was no funded long-term care plan ready when the crisis arrived.",
      "That is where families can get trapped. A patient may be old enough for Medicare and still not have coverage for the kind of ongoing custodial care they actually need. Medicare.gov is blunt about this: Medicare does not pay for long-term care. Long-term care includes help with everyday tasks like dressing, bathing, using the bathroom, meals, transportation, and other support over time.",
      "Skilled nursing facility care is different. Medicare Part A can cover skilled nursing facility care only for a limited time when the patient meets specific rules, including a qualifying inpatient hospital stay, need for daily skilled care, and admission to a Medicare-certified skilled nursing facility. That is rehab-level coverage, not open-ended nursing home coverage.",
      "This matters because short-term rehab needs a discharge plan too. If a patient needs therapy but has no safe plan after rehab, a facility may worry that the patient will have nowhere to go when the rehab stay ends. That can delay acceptance, create placement barriers, and leave the patient waiting in the hospital even after the hospital is no longer the right setting.",
      "From the bedside, this is one of the saddest financial planning failures because it does not look like a spreadsheet problem. It looks like a patient losing time, privacy, normal sleep, mobility, and dignity while everyone waits for paperwork and placement.",
      "The waiting period can also change the discharge problem itself. Older adults are at risk for hospital-associated functional decline, and longer stays, immobility, frailty, and delirium are recognized risk factors. A person who needed limited help at admission may become much harder for a family or receiving facility to support if safe mobility, self-care, therapy, and caregiver training are not actively protected while placement is pending.",
      "That means an insurance or placement barrier should not remain only in a case-management note. Once the team knows a patient may wait, the daily plan should document baseline function, current function, safe mobility goals, therapy needs, and the exact support a caregiver would have to provide. Early identification can change what the team prioritizes today, even when the Medicaid or facility timeline cannot be accelerated.",
      "Medicaid is often the program families eventually discover in this situation. Medicaid.gov describes Medicaid as the primary payer across the nation for long-term care services, including services provided across institutional and community-based settings. But Medicaid is not automatic just because someone is older or sick. Eligibility depends on state rules, income, resources, medical need, and the specific long-term care program involved.",
      "That is why families should ask about long-term care Medicaid before the crisis, not after. If an older adult is declining, needing more hands-on help, falling frequently, needing supervision, or requiring care that family members can no longer safely provide, the conversation should start early with the state Medicaid agency, a hospital or community social worker, an elder law attorney, or a local aging-services organization.",
      "The goal is not to force someone into a nursing home. The goal is to know the options before a hospital stay becomes the application office, the waiting room, and the holding pattern all at once.",
      "Nobody deserves to be stuck in a hospital because the financing plan for long-term care started too late. Hospitals are built for acute illness. They are not homes. They are not long-term care facilities. And they are not where an older adult should have to wait while a family learns, under pressure, that Medicare and Medicaid solve very different problems."
    ],
    sections: [
      {
        title: "The bedside problem",
        definition: "A patient may be medically stable enough to leave the hospital, but still unsafe to go home without long-term support.",
        keyPoints: [
          "Families can reach a point where they cannot safely provide bathing, toileting, transfers, supervision, meals, transportation, or medication support anymore.",
          "Short-term rehab may hesitate if there is no realistic discharge plan after the rehab stay.",
          "The patient can end up waiting in the hospital while long-term care Medicaid and placement are sorted out."
        ],
        watchOut: "This can happen even when the family is trying hard and the patient already has Medicare. Medicare and long-term custodial care coverage are not the same thing."
      },
      {
        title: "Medicare vs. long-term care Medicaid",
        definition: "Medicare is mainly health insurance for acute and skilled medical needs. Medicaid can help pay for long-term services and supports for people who meet state eligibility rules.",
        keyPoints: [
          "Medicare.gov says Medicare does not pay for long-term care, also called custodial care or long-term services and supports.",
          "Medicare Part A may cover skilled nursing facility care only for a limited time when strict conditions are met.",
          "Medicaid.gov describes Medicaid as the primary payer across the nation for long-term care services."
        ],
        watchOut: "Do not assume being 65+, having Medicare, or having a hospital stay means long-term nursing home care will be covered."
      },
      {
        title: "Protect function while the paperwork catches up",
        definition: "A delayed destination should trigger a plan to preserve mobility and independence, not passive waiting.",
        keyPoints: [
          "Ask the team to record the person's baseline function and what has changed during the stay.",
          "Ask what the patient can safely do every day for mobility, transfers, self-care, breathing, nutrition, and recovery.",
          "Ask whether physical therapy, occupational therapy, nursing mobility, and caregiver training need to be adjusted while placement remains unresolved."
        ],
        watchOut: "Medical stability does not guarantee functional stability. A patient can become harder to discharge safely while everyone waits for funding or placement."
      },
      {
        title: "When to start asking questions",
        definition: "Start before the family is in discharge crisis mode.",
        keyPoints: [
          "Ask early if the person needs hands-on help with daily activities or supervision.",
          "Ask if the person has repeated falls, unsafe mobility, worsening confusion, caregiver burnout, or no realistic home support.",
          "Ask the state Medicaid agency, local aging-services office, social worker, or elder law attorney what documents and eligibility rules apply."
        ],
        watchOut: "Rules vary by state, and financial transfers or missing records can complicate eligibility. Get state-specific guidance before making major financial moves."
      }
    ],
    example: {
      title: "Why a hospital stay can turn into a waiting room for long-term care",
      body:
        "Imagine an older adult who is no longer safe at home. The family cannot provide 24-hour support, but there is no long-term care payer in place. The patient may need rehab, but the rehab facility wants to know where the person can safely go after therapy ends. If long-term care Medicaid has not been applied for or approved, the discharge plan can stall. While everyone waits, the family should also be asking what daily mobility and therapy plan is protecting the patient's current level of independence."
    },
    commonMistakes: [
      "Assuming Medicare pays for long-term nursing home care.",
      "Waiting until the hospital discharge crisis to ask about long-term care Medicaid.",
      "Assuming short-term rehab will accept a patient without a realistic plan after rehab.",
      "Assuming a medically stable patient will remain functionally stable while waiting in the hospital.",
      "Thinking Medicaid eligibility is based only on age instead of state-specific income, resource, and care-need rules.",
      "Moving money, changing ownership, or giving assets away without qualified state-specific guidance.",
      "Treating caregiver burnout as a private family failure instead of a warning sign that a formal care plan may be needed."
    ],
    takeaway:
      "If an older adult may need long-term custodial care, start the Medicaid and care-planning conversation before the hospital crisis. Medicare may cover limited skilled rehab when strict rules are met, but it generally does not pay for long-term custodial care. Medicaid may help people who qualify under state rules. If placement is delayed, ask the care team to protect mobility and document baseline function, current needs, daily goals, and the exact support required at the next setting.",
    sources: [
      {
        name: "Medicare.gov",
        pageTitle: "Long-term care",
        url: "https://www.medicare.gov/coverage/long-term-care",
        note: "Official Medicare explanation that Medicare does not pay for long-term care and that long-term care includes custodial support with everyday activities."
      },
      {
        name: "Medicare.gov",
        pageTitle: "Skilled nursing facility care",
        url: "https://www.medicare.gov/coverage/skilled-nursing-facility-care",
        note: "Official Medicare explanation that skilled nursing facility care is covered by Part A only for a limited time when eligibility requirements are met."
      },
      {
        name: "Medicaid.gov",
        pageTitle: "Long Term Services & Supports",
        url: "https://www.medicaid.gov/medicaid/long-term-services-supports",
        note: "Official Medicaid explanation that Medicaid is the primary payer across the nation for long-term care services across institutional and community-based settings."
      },
      {
        name: "JAMA Internal Medicine / PubMed Central",
        pageTitle: "Effect of Exercise Intervention on Functional Decline in Very Elderly Patients During Acute Hospitalization",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6583412/",
        note: "Randomized clinical trial showing that an individualized in-hospital exercise program improved functional outcomes compared with usual care in very old hospitalized adults."
      }
    ]
  }
];
