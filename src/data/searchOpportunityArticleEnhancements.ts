import type { Article, ArticleSection } from "./articles";

const REVIEW_DATE = "2026-07-15";

const directAnswerSection = (definition: string, keyPoints: string[], watchOut?: string): ArticleSection => ({
  title: "The direct answer",
  definition,
  keyPoints,
  ...(watchOut ? { watchOut } : {}),
});

const prependSection = (article: Article, section: ArticleSection) => [section, ...(article.sections ?? [])];

const reviewMetadata = (scope: string, timeSensitive = false) => ({
  lastReviewedAt: REVIEW_DATE,
  nextReviewAt: timeSensitive ? "2026-10-15" : "2027-01-15",
  timeSensitive: articleTimeSensitive(timeSensitive),
  reviewScope: scope,
  updateNote: "Expanded after reviewing Google Search Console impressions, ranking position, and query intent for Community Acquired Finance.",
});

const articleTimeSensitive = (value: boolean) => value;

const enhanceArticle = (article: Article): Article => {
  switch (article.slug) {
    case "cash-vs-investing-when-you-feel-behind":
      return {
        ...article,
        ...reviewMetadata("Cash reserves, emergency funds, near-term spending, debt costs, retirement matching, investment time horizon, and staged investing decisions."),
        title: "Should You Keep Cash or Invest It? A Practical Decision Framework",
        promise: "Decide which dollars should stay liquid, which should pay down expensive debt, and which can be invested for long-term growth.",
        description: "Use a practical cash-versus-investing framework based on emergency reserves, near-term expenses, debt, employer matching, and time horizon.",
        summary: "Keep money in cash when it protects the emergency fund, covers a known expense within roughly the next few years, or prevents high-interest debt. Invest money that can remain untouched through market declines and is intended for long-term goals. Before choosing either extreme, capture any available employer retirement match, maintain a realistic cash buffer, and use a staged plan when the timing feels uncertain.",
        sections: prependSection(
          article,
          directAnswerSection(
            "Cash and investing solve different problems: cash protects near-term stability, while investing is designed for long-term growth.",
            [
              "Keep an emergency reserve and money for known near-term expenses in a stable, accessible account.",
              "Prioritize expensive debt and any available employer retirement match before adding taxable investments.",
              "Invest only money that can remain invested through a major market decline without forcing a sale.",
              "A staged contribution plan can reduce decision paralysis without abandoning long-term compounding.",
            ],
            "Do not invest money needed for rent, a move, a wedding, taxes, medical costs, or another foreseeable expense simply because cash feels unproductive.",
          ),
        ),
        comparisonTable: {
          headers: ["Dollar purpose", "Usually belongs in", "Reason"],
          rows: [
            ["Emergency reserve", "Cash or cash equivalent", "Must be available without market-loss risk"],
            ["Known expense in the next few years", "Cash or short-duration savings", "The spending date matters more than maximum return"],
            ["High-interest debt payoff", "Debt reduction", "The avoided interest is a predictable benefit"],
            ["Retirement or a goal many years away", "Diversified investments", "Long time horizon can absorb normal market volatility"],
          ],
        },
        numberedSteps: [
          "Set a minimum emergency-fund target based on essential monthly expenses and job stability.",
          "List every known expense expected within the next few years and keep that money outside volatile investments.",
          "Capture the full employer retirement match when the budget can support it.",
          "Compare remaining debt interest rates with the role and risk of additional investing.",
          "Choose a diversified investment allocation for money with a long time horizon.",
          "Automate a staged monthly contribution when an all-at-once decision would cause inaction.",
        ],
        questionsToAsk: [
          "How many months of essential expenses are already protected?",
          "Which large expenses are likely before this money has time to recover from a market decline?",
          "Am I missing an employer retirement match?",
          "Would investing this money force me to use a credit card or sell during a downturn?",
          "Is this goal measured in months, a few years, or decades?",
          "Would a staged contribution plan help me act consistently?",
        ],
      };

    case "hospital-cafe-habit":
      return {
        ...article,
        ...reviewMetadata("Hospital cafeteria spending, shift-based convenience purchases, annualized cost, meal planning, payroll leakage, and realistic behavior-change strategies."),
        title: "How Much Do Hospital Cafeteria Meals and Coffee Cost Nurses Each Year?",
        promise: "Annualize the cost of cafeteria meals, coffee, and convenience purchases without pretending every shift meal can be eliminated.",
        description: "Calculate recurring shift food and coffee spending for a realistic nursing schedule, subtract replacement costs, and decide what is worth keeping.",
        summary: "A purchase that feels small during one shift becomes meaningful when multiplied across weekly shifts and an entire year. The useful calculation is average spending per shift multiplied by shifts per week and working weeks per year. The goal is not necessarily zero cafeteria spending; it is deciding which purchases are worth the convenience and replacing the rest with a repeatable meal, snack, and coffee plan.",
        sections: prependSection(
          article,
          directAnswerSection(
            "Annual hospital cafeteria spending equals average spending per shift multiplied by shifts worked per week and working weeks per year.",
            [
              "A $12 purchase across three shifts per week for 48 working weeks is about $1,728 per year.",
              "Coffee, vending, delivery, and late-shift snacks should be included when they are part of the same pattern.",
              "Convenience has real value during healthcare shifts, so the best target may be fewer unplanned purchases rather than none.",
              "Calculate the cost of the replacement first. If an illustrative cafeteria lunch costs $13 and a packed lunch costs $5, the difference is $8 — not $13. At three shifts a week for 48 weeks, replacing that lunch each shift could reduce spending by $1,152 before other costs.",
              "A dedicated per-shift allowance may be easier to sustain than relying on willpower after a difficult shift.",
            ],
            "Do not treat food spending as a moral failure. The useful question is whether the convenience is intentional and worth the annual cost.",
          ),
        ),
        comparisonTable: {
          headers: ["Average spend per shift", "Three shifts weekly for 48 weeks", "Approximate annual cost"],
          rows: [
            ["$5", "144 shifts", "$720"],
            ["$10", "144 shifts", "$1,440"],
            ["$15", "144 shifts", "$2,160"],
            ["$20", "144 shifts", "$2,880"],
          ],
        },
        numberedSteps: [
          "Review two to four weeks of cafeteria, coffee, vending, and delivery purchases made during work.",
          "Calculate the average cost per shift rather than focusing on the most expensive day.",
          "Multiply the average by expected weekly shifts and working weeks per year.",
          "Choose which purchases provide enough convenience or enjoyment to keep intentionally.",
          "Prepare one reliable meal, snack, and drink backup for the purchases you want to replace.",
          "Set a per-shift allowance and reassess after one month instead of imposing a permanent ban.",
        ],
        questionsToAsk: [
          "What is my true average spending per shift?",
          "Which purchases happen because I am hungry, exhausted, unprepared, or seeking relief?",
          "Which cafeteria purchase genuinely improves a difficult shift?",
          "What backup meal or snack can survive a long workday?",
          "Would a fixed weekly work-food allowance be easier than tracking every item?",
          "What would I prefer this annual amount to fund instead?",
        ],
      };

    case "long-term-care-and-custodial-care":
      return {
        ...article,
        ...reviewMetadata("Skilled care, custodial care, activities of daily living, caregiver capacity and care planning.", true),
        title: "Skilled Care vs. Custodial Care: Make a Care-Needs Checklist",
        promise: "Make a list of the help someone actually needs after rehabilitation or discharge, then use it to ask the right coverage and caregiver questions.",
        description: "Build a practical skilled-versus-custodial care checklist, including clinical services, daily activities, supervision and caregiver capacity.",
        summary: "The first step in planning care is describing the person's actual needs, not choosing a facility. List the clinical services the care team says are needed, the activities the person cannot manage independently, and the help available at home. Separate these questions from the insurance coverage decision.",
        body: [
          "A person may finish an episode of skilled treatment and still need significant daily help. The label on a facility or service does not tell a family what someone can safely manage on their own.",
          "Use the checklist below in a conversation with the care team. It is not a clinical assessment or a determination of insurance eligibility.",
        ],
        sections: [
          {
            title: "1. List clinical care needs",
            definition: "Ask the team to name each skilled nursing, therapy or other clinical service the person needs.",
            keyPoints: ["Write down the service, who needs to provide it, how often it is needed, and the next reassessment.", "Ask what training, equipment and follow-up are needed at home.", "Ask who to contact if the plan changes."],
          },
          {
            title: "2. List daily living and supervision needs",
            definition: "Identify the activities the person needs help with, even when there is no ongoing skilled treatment.",
            keyPoints: ["Bathing, dressing, toileting, eating and transfers.", "Meal preparation, transportation, medication reminders and supervision.", "Note the times of day when the person needs help and what happens if no caregiver is available."],
          },
          {
            title: "3. Make the handoff realistic",
            keyPoints: ["Ask the team which needs can be managed safely at home, and which require additional support.", "Confirm the caregiver's availability, training, transport and backup plan.", "Use CAF's separate Medicare long-term-care coverage explainer to explore payment rules, Medicaid referrals and other options."],
            watchOut: "Do not assume that completing rehab means someone no longer needs help or that a family member can provide every required service.",
          },
        ],
        comparisonTable: {
          headers: ["Care need", "What to record", "Question for the team"],
          rows: [
            ["Skilled service", "Service, provider and frequency", "Who is responsible for this service after discharge?"],
            ["Daily living assistance", "Task and times help is needed", "Can this assistance be provided safely?"],
            ["Supervision", "When a person needs another person available", "What happens during gaps in caregiver availability?"],
            ["Equipment or home access", "Equipment, fitting, training and barriers", "What has to be arranged before the transition?"],
          ],
        },
        numberedSteps: [
          "Make a list of each clinical service and daily task with the care team.",
          "Record the expected frequency, responsible person and backup plan.",
          "Ask about equipment, home access, follow-up and caregiver training.",
          "Confirm the payer, expected cost and coverage period separately, rather than assuming the care label determines payment.",
        ],
        questionsToAsk: [
          "Which tasks require a clinician and which require help from a caregiver?",
          "What help is needed in the evenings and overnight?",
          "What equipment, training or follow-up must be arranged?",
          "Who is available if the primary caregiver cannot help?",
          "Who can explain coverage, costs, and written notices before a transition?",
        ],
        commonMistakes: ["Assuming home health means full-time home care.", "Confusing completion of skilled rehab with independence.", "Underestimating caregiver availability and home-safety needs."],
        takeaway: "Start with the specific needs and a realistic support plan. Then ask the coverage team which services may be paid for and what costs or gaps remain.",
        relatedCalculator: { label: "Medicare and Medicaid Eligibility Check", href: "/tools/medicare-medicaid-eligibility-check" },
      };

    case "medicare-advantage-vs-original-medicare-2026":
      return {
        ...article,
        ...reviewMetadata("2026 Original Medicare and Medicare Advantage structure, provider access, premiums, cost sharing, annual limits, drug coverage, prior authorization, travel, and supplemental coverage.", true),
        title: "Medicare Advantage vs. Original Medicare in 2026: Key Tradeoffs",
        promise: "Compare provider access, premiums, annual cost limits, drug coverage, prior authorization, travel, and supplemental coverage before choosing a Medicare path.",
        description: "Compare Medicare Advantage and Original Medicare in 2026 by provider access, premiums, cost sharing, drug coverage, prior authorization, travel, and Medigap.",
        summary: "Original Medicare generally offers broad nationwide access to clinicians and facilities that accept Medicare, but Parts A and B do not include a built-in annual out-of-pocket maximum. Medicare Advantage plans provide Part A and Part B benefits through private insurers, use plan-specific networks and rules, and include an annual limit on covered Part A and Part B spending. The better fit depends on doctors, hospitals, prescriptions, travel, premiums, supplemental coverage, prior authorization, and total bad-year exposure—not the advertised premium alone.",
        sections: prependSection(
          article,
          directAnswerSection(
            "Original Medicare emphasizes broad provider access and flexible supplemental coverage, while Medicare Advantage bundles coverage through a private plan with networks, plan rules, and an annual out-of-pocket limit.",
            [
              "Original Medicare generally allows nationwide use of providers that accept Medicare.",
              "Medicare Advantage plans may use networks, referrals, and prior authorization and can differ substantially by county and insurer.",
              "Original Medicare Parts A and B do not have a built-in annual out-of-pocket maximum, while Medicare Advantage plans do for covered Part A and Part B services.",
              "Prescription coverage, Medigap eligibility, travel needs, and total annual cost should be compared separately from the headline premium.",
            ],
            "A $0-premium Medicare Advantage plan still requires the Part B premium and can create copays, coinsurance, network restrictions, and prior-authorization requirements.",
          ),
        ),
        comparisonTable: {
          headers: ["Decision factor", "Original Medicare", "Medicare Advantage"],
          rows: [
            ["Provider access", "Generally any U.S. provider that accepts Medicare", "Plan network and service-area rules may apply"],
            ["Annual Part A and B spending limit", "No built-in maximum without other coverage", "Plan includes a maximum for covered Part A and Part B services"],
            ["Drug coverage", "Usually add a separate Part D plan", "Often included, but formulary and pharmacy rules vary"],
            ["Supplemental coverage", "May pair with Medigap when eligible", "Medigap does not pay Medicare Advantage cost sharing"],
          ],
        },
        numberedSteps: [
          "List every physician, hospital, specialist, medication, and recurring service that must remain accessible.",
          "Compare monthly premiums, deductibles, copays, coinsurance, drug costs, and bad-year exposure.",
          "Check network status and prior-authorization rules for anticipated care.",
          "Evaluate travel, seasonal residence, and out-of-area coverage needs.",
          "Review Medigap timing and underwriting considerations before leaving or delaying supplemental coverage.",
          "Use the official Medicare Plan Compare information and confirm material details directly with the plan before enrollment.",
        ],
        questionsToAsk: [
          "Are my clinicians, hospitals, and medications covered next year?",
          "What is the maximum I could owe for covered Part A and Part B services?",
          "Which services require prior authorization or referrals?",
          "How are urgent, emergency, and routine services handled while traveling?",
          "Can I obtain or keep the Medigap coverage I want?",
          "What changed from the current plan year?",
        ],
        relatedCalculator: { label: "Medicare Advantage Plan Helper", href: "/tools/medicare-advantage-plan-helper" },
      };

    default:
      return article;
  }
};

export const applySearchOpportunityArticleEnhancements = (articles: Article[]) => articles.map(enhanceArticle);
