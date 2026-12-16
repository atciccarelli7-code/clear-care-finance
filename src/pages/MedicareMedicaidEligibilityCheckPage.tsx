import { emptyHousehold, estimateMagiHousehold, householdMethod, type HouseholdAnswers } from "@/lib/coverageHousehold";
import { VisualExplainer } from "@/components/visual-explainers/article-visuals/VisualExplainer";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  Baby,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  HeartPulse,
  Home,
  Info,
  Landmark,
  Printer,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FEDERAL_ELIGIBILITY_RULES,
  OFFICIAL_ELIGIBILITY_SOURCES,
  STATE_MEDICAID_LINKS,
  type StateCode,
} from "@/data/medicareMedicaidEligibilityData";
import {
  EMPTY_ELIGIBILITY_ANSWERS,
  evaluateMedicareMedicaidEligibility,
  type EligibilityAnswers,
  type EligibilityScreeningResult,
  canCompareMagi,
  canCompareStateAbd,
  magiIncomeSources,
  sumMagiIncome,
  type IncomePeriod,
  type MedicareCondition,
  type MspApplicationUnit,
  type PathwayCard,
  type YesNoNotSure,
} from "@/lib/medicareMedicaidEligibility";
import { useSeo } from "@/lib/seo";

type StepId =
  | "state"
  | "age"
  | "medicare"
  | "coverage"
  | "turning-65" | "workRecord"
  | "ssdi"
  | "ssdi-months"
  | "condition"
  | "income"
  | "claimedBy" | "parentException" | "files" | "spouseCounts"
  | "taxDependents" | "childrenAtHome" | "parentsAndSiblings" | "expectedBabies" | "otherPregnancy"
  | "pregnancy"
  | "children"
  | "disability" | "ssi" | "qdwi" | "careSetting"
  | "long-term-care"
  | "dual"
  | "msp-unit"
  | "msp-income"
  | "abd-finances"
  | "results";

type Choice<T extends string> = {
  value: T;
  label: string;
  helper?: string;
};

const YES_NO_NOT_SURE: Choice<YesNoNotSure>[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "not-sure", label: "Not sure" },
];

const MEDICARE_CONDITIONS: Choice<MedicareCondition>[] = [
  { value: "als", label: "ALS", helper: "Amyotrophic lateral sclerosis (Lou Gehrig’s disease)." },
  { value: "esrd", label: "End-stage renal disease", helper: "Permanent kidney failure requiring dialysis or a kidney transplant may apply." },
  { value: "neither", label: "Neither" },
  { value: "not-sure", label: "Not sure" },
];

const INCOME_PERIODS: Choice<IncomePeriod>[] = [
  { value: "weekly", label: "Weekly" },
  { value: "biweekly", label: "Every two weeks" },
  { value: "semimonthly", label: "Twice a month" },
  { value: "monthly", label: "Monthly" },
];

const COVERAGE_CHOICES: Choice<Exclude<EligibilityAnswers["coverage"], "">>[] = [
  { value: "uninsured", label: "No coverage" },
  { value: "job-loss", label: "Lost or about to lose job-based insurance" },
  { value: "active-work", label: "Coverage through my or my spouse’s current job" },
  { value: "other", label: "Another kind of coverage" },
  { value: "not-sure", label: "Not sure" },
];

const MSP_UNITS: Choice<MspApplicationUnit>[] = [
  { value: "individual", label: "No, they are single or their spouse lives elsewhere" },
  { value: "married-couple", label: "Yes, they live with their spouse" },
  { value: "not-sure", label: "Not sure" },
];

const formatDate = (value: string) => {
  const parsed = new Date(`${value}T12:00:00`);
  return Number.isNaN(parsed.getTime())
    ? value
    : new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric" }).format(parsed);
};

const needsPregnancyQuestion = (answers: EligibilityAnswers) =>
  answers.ageNotSure || answers.age === null || (answers.age >= 12 && answers.age <= 55);

const hasPossibleMedicareSignal = (answers: EligibilityAnswers) =>
  answers.alreadyMedicare === "yes" ||
  answers.alreadyMedicare === "not-sure" ||
  answers.ageNotSure ||
  (answers.age !== null && Number.isInteger(answers.age) && answers.age >= FEDERAL_ELIGIBILITY_RULES.medicareAge.value) ||
  answers.ssdi === "yes" ||
  answers.ssdi === "not-sure" ||
  answers.condition === "als" ||
  answers.condition === "esrd" ||
  answers.condition === "not-sure";

export const buildEligibilitySteps = (answers: EligibilityAnswers): StepId[] => {
  const steps: StepId[] = ["state", "age", "medicare"];
  if (answers.alreadyMedicare !== "yes") {
    steps.push("coverage");
    if (answers.age === 64 || answers.age === 65) steps.push("turning-65");
    if (answers.age !== null && answers.age >= 64) steps.push("workRecord");
    if (answers.age === null || answers.age < 65) {
      steps.push("ssdi");
      if (answers.ssdi === "yes") steps.push("ssdi-months");
      steps.push("condition");
    }
  }
  if (needsPregnancyQuestion(answers)) steps.push("pregnancy");
  if (canCompareMagi(answers)) {
    const household = answers.household;
    steps.push("claimedBy");
    if (household.claimedBy === "parent") steps.push("parentException");
    if (household.claimedBy === "nobody") steps.push("files");
    const method = householdMethod(household);
    if (method) {
      steps.push("spouseCounts");
      if (household.spouseCounts === "no" || (household.spouseCounts === "yes" && method !== "parent")) {
        if (method === "family") {
          steps.push("childrenAtHome");
          if ((answers.age ?? 19) < 19) steps.push("parentsAndSiblings");
        } else {
          steps.push("taxDependents");
        }
        if (answers.pregnancy === "yes") steps.push("expectedBabies");
        const known = estimateMagiHousehold(household, answers.age, answers.pregnancy, answers.state, false);
        if (known && answers.state !== "VA" && known.people > 1) steps.push("otherPregnancy");
        if (estimateMagiHousehold(household, answers.age, answers.pregnancy, answers.state)) steps.push("income");
      }
    }
  }
  if (answers.age === null || answers.age >= 19) steps.push("children");
  steps.push("disability");
  if (answers.disability === "yes" || answers.ssdi === "yes") steps.push("ssi");
  if (answers.disability === "yes" && answers.alreadyMedicare !== "yes") steps.push("qdwi");
  steps.push("long-term-care");
  if (answers.longTermCare === "yes") steps.push("careSetting");
  if (canCompareStateAbd(answers)) steps.push("abd-finances");
  if (hasPossibleMedicareSignal(answers)) {
    if (answers.alreadyMedicare !== "yes") steps.push("dual");
    if (answers.alreadyMedicare === "yes" || answers.dualHelp === "yes" || answers.dualHelp === "not-sure") {
      steps.push("msp-unit");
      if (answers.mspApplicationUnit === "individual" || answers.mspApplicationUnit === "married-couple") steps.push("msp-income");
    }
  }
  steps.push("results");
  return steps;
};

const isStepComplete = (step: StepId, answers: EligibilityAnswers) => {
  switch (step) {
    case "state":
      return Boolean(answers.state);
    case "age":
      return answers.ageNotSure || (answers.age !== null && Number.isInteger(answers.age) && answers.age >= 0 && answers.age <= 120);
    case "medicare":
      return Boolean(answers.alreadyMedicare);
    case "coverage":
      return Boolean(answers.coverage);
    case "turning-65":
      return true;
    case "msp-income":
      return [answers.monthlyMspIncome, answers.mspResources, answers.extraHelpAnnualIncome, answers.extraHelpResources]
        .every((value) => value === null || Number.isFinite(value) && value >= 0);
    case "abd-finances":
      return [answers.abdMonthlyIncome, answers.abdResources].every((value) => value === null || Number.isFinite(value) && value >= 0);
    case "workRecord": case "ssi": case "qdwi": case "careSetting":
      return Boolean(answers[step]);
    case "claimedBy": case "parentException": case "files": case "spouseCounts": case "otherPregnancy":
      return Boolean(answers.household[step]);
    case "taxDependents": case "childrenAtHome": case "parentsAndSiblings": case "expectedBabies": {
      const count = answers.household[step];
      return count === "not-sure" || count !== null && Number.isInteger(count) && count >= (step === "expectedBabies" ? 1 : 0) && count <= 30;
    }
    case "ssdi":
      return Boolean(answers.ssdi);
    case "ssdi-months":
      return answers.ssdiMonthsNotSure || (answers.ssdiMonths !== null && Number.isInteger(answers.ssdiMonths) && answers.ssdiMonths >= 0 && answers.ssdiMonths <= 1200);
    case "condition":
      return Boolean(answers.condition);
    case "income":
      return answers.incomeNotSure || (answers.incomeItems !== null ? sumMagiIncome(answers.incomeItems) !== null : answers.income !== null && Number.isFinite(answers.income) && answers.income >= 0 && Boolean(answers.incomePeriod));
    case "pregnancy":
      return Boolean(answers.pregnancy);
    case "children":
      return Boolean(answers.childrenInHousehold);
    case "disability":
      return Boolean(answers.disability);
    case "long-term-care":
      return Boolean(answers.longTermCare);
    case "dual":
      return Boolean(answers.dualHelp);
    case "msp-unit":
      return Boolean(answers.mspApplicationUnit);
    case "results":
      return true;
  }
};

const stepTitles: Record<StepId, string> = {
  state: "What state does the person live in?",
  age: "How old is the person?",
  medicare: "Is the person already enrolled in Medicare?",
  coverage: "What other health coverage does the person have?",
  "turning-65": "When does the person turn 65?",
  claimedBy: "Will someone else claim this person as a dependent on their taxes?",
  parentException: "Is the person under 19 and in either situation below?",
  files: "Will this person file a U.S. income tax return for this year?",
  spouseCounts: "Does the person live with their spouse?",
  taxDependents: "How many other people are on that tax return?",
  childrenAtHome: "How many of the person's children under 19 live with them?",
  parentsAndSiblings: "How many parents and siblings live with this child?",
  expectedBabies: "How many babies is the person expecting?",
  otherPregnancy: "Is anyone else in the group expecting a baby?",
  "msp-income": "What income or savings can you estimate?",
  "abd-finances": "Can you estimate income and savings for aged or disability Medicaid?",
  workRecord: "Did the person or their spouse pay Medicare taxes for about 10 years?",
  ssi: "Does the person receive Supplemental Security Income (SSI)?",
  qdwi: "Did the person lose disability benefits and free Medicare Part A after going back to work?",
  careSetting: "Where does the person need help?",
  ssdi: "Has the person received Social Security Disability Insurance (SSDI)?",
  "ssdi-months": "For about how many months has SSDI entitlement counted?",
  condition: "Could ALS or end-stage renal disease apply?",
  income: "What is the household’s approximate income?",
  pregnancy: "Could pregnancy-related coverage apply?",
  children: "Are children included in the household?",
  disability: "Does the person have a disability that may affect Medicaid eligibility?",
  "long-term-care": "Does the person need nursing-home or long-term-care assistance?",
  dual: "Should the result check for help available to someone with Medicare and limited income or resources?",
  "msp-unit": "Does the person applying live with their spouse?",
  results: "Possible paths to verify",
};

const questionHelp: Partial<Record<StepId, string>> = {
  state: "Checking for a parent or someone else? Do one check per person. Start with the state where that person lives.",
  coverage: "Losing job-based insurance can affect enrollment options. Choose the closest answer.",
  "turning-65": "Optional. Enter only the month and year the person turns 65. The day matters only if their birthday is on the first.",
  claimedBy: "For example, a parent might claim their child on their federal tax return. Living at the same address as someone does not make you their tax dependent.",
  parentException: "Check the two situations below. If neither applies, choose No.",
  files: "Say Yes if they plan to send their own federal tax return to the IRS, even if someone prepares it for them or they file jointly with a spouse. Medicaid asks because the answer helps decide whose income to count.",
  childrenAtHome: "Count biological, adopted and stepchildren under 19 who live with the person. Enter 0 if none.",
  parentsAndSiblings: "Count parents, stepparents and siblings under 19 who live with the applicant. Include half siblings and step siblings. Enter 0 if none.",
  otherPregnancy: "Another pregnancy in this group can change the household count depending on the state. If yes or not sure, we will refer you to the state for an accurate count.",
  "msp-income": "Use amounts for the person or couple you selected. Every field is optional. A state or Social Security may count income and savings differently.",
  "abd-finances": "This is a separate state Medicaid category. Each field is optional. Leave anything uncertain blank rather than guessing.",
  workRecord: "This can help tell whether hospital insurance (Part A) comes with a monthly bill. Social Security checks the actual work record.",
  ssi: "SSI helps people who have little income and live with a disability, are blind, or are at least 65. It is a different payment from Social Security Disability Insurance (SSDI).",
  qdwi: "Some people who return to work can get help paying for hospital insurance (Part A).",
  careSetting: "The state needs to check both the kind of help needed and what care is available.",
  age: "Age can identify an age-based Medicare path and age-related Medicaid categories.",
  medicare: "Current Medicare enrollment can create Medicare Savings Program and dual-eligibility paths.",
  ssdi: "Medicare based on disability generally uses SSDI entitlement timing, not disability status alone.",
  "ssdi-months": "Use the month count from Social Security if available. Mark Not sure rather than guessing.",
  condition: "ALS and ESRD use Medicare pathways that differ from the ordinary age or SSDI timing rules.",
  income: "Use an estimate based on what those people receive now.",
  pregnancy: "Pregnancy-related Medicaid can use a separate category and income standard.",
  children: "Children may have Medicaid or CHIP pathways even when an adult does not.",
  disability: "Disability-related Medicaid can use different financial and non-financial rules.",
  "long-term-care": "Long-term-care Medicaid is separate from ordinary health-coverage Medicaid and may involve medical-need, income, asset, transfer, and spousal rules.",
  dual: "This includes full Medicaid and Medicare Savings Programs such as QMB, SLMB, and QI. The state makes the official determination.",
  "msp-unit": "We use this to choose the published comparison for one person or a married couple. Ask your state which amount applies if your living situation is complicated.",
};

const MedicareMedicaidEligibilityCheckPage = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [answers, setAnswers] = useState<EligibilityAnswers>({ ...EMPTY_ELIGIBILITY_ANSWERS });
  const [stepIndex, setStepIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const steps = useMemo(() => buildEligibilitySteps(answers), [answers]);
  const currentStep = steps[Math.min(stepIndex, steps.length - 1)];
  const result = useMemo(() => evaluateMedicareMedicaidEligibility(answers), [answers]);
  const questionCount = steps.length - 1;
  const currentQuestionNumber = currentStep === "results" ? questionCount : stepIndex + 1;
  const progressValue = currentStep === "results" ? 100 : Math.round((currentQuestionNumber / questionCount) * 100);

  useSeo({
    title: "Coverage Navigator | Medicare and Medicaid Eligibility Check",
    description: "Check Medicare, Medicaid, and help paying Medicare costs. Get a private Medicaid income estimate for common coverage pathways nationwide and find where to apply.",
    canonicalPath: "/tools/medicare-medicaid-eligibility-check",
  });

  useEffect(() => {
    if (stepIndex > steps.length - 1) setStepIndex(steps.length - 1);
  }, [stepIndex, steps.length]);

  useEffect(() => {
    if (stepIndex > 0 || document.activeElement?.closest("#eligibility-check")) headingRef.current?.focus();
  }, [currentStep, stepIndex]);

  const updateAnswer = <K extends keyof EligibilityAnswers>(key: K, value: EligibilityAnswers[K]) => {
    setAnswers((previous) => {
      if (previous[key] === value) return previous;
      const next = { ...previous, [key]: value };
      if (key === "state" || key === "age" || key === "ageNotSure" || key === "pregnancy") {
        Object.assign(next, { household: emptyHousehold, income: null, incomeItems: null, incomeNotSure: false, incomePeriod: "" });
      }
      if (key === "household") Object.assign(next, { income: null, incomeItems: null, incomeNotSure: false, incomePeriod: "" });
      if (key === "age" || key === "ageNotSure") {
        Object.assign(next, { turning65Month: "", birthdayFirstDay: "", pregnancy: "", childrenInHousehold: "" });
      }
      if (key === "alreadyMedicare") {
        Object.assign(next, { household: emptyHousehold, income: null, incomeItems: null, incomeNotSure: false, incomePeriod: "", coverage: "", turning65Month: "", birthdayFirstDay: "", ssdi: "", ssdiMonths: null, ssdiMonthsNotSure: false, condition: "", dualHelp: "", mspApplicationUnit: "", monthlyMspIncome: null });
      }
      if (key === "mspApplicationUnit" || key === "state" || key === "alreadyMedicare") {
        Object.assign(next, { monthlyMspIncome: null, mspResources: null, extraHelpAnnualIncome: null, extraHelpResources: null });
      }
      if (key === "age" || key === "ageNotSure" || key === "alreadyMedicare") next.workRecord = "";
      if (key === "disability" || key === "ssdi" || key === "alreadyMedicare") Object.assign(next, { ssi: "", qdwi: "" });
      if (key === "longTermCare") next.careSetting = "";
      return next;
    });
  };

  const startOver = () => {
    setAnswers({ ...EMPTY_ELIGIBILITY_ANSWERS });
    setStepIndex(0);
    setCopied(false);
    headingRef.current?.focus();
  };

  const resultText = useMemo(() => buildCopyText(result), [result]);

  const copyResults = async () => {
    try {
      await navigator.clipboard.writeText(resultText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const goNext = () => {
    if (!isStepComplete(currentStep, answers) || currentStep === "results") return;
    setStepIndex((index) => Math.min(steps.length - 1, index + 1));
  };

  const printResults = () => window.print();

  return (
    <>
      <PageHero
        eyebrow="Educational eligibility screener"
        title="CAF Coverage Navigator"
        description="Answer a few simple questions to identify possible Medicare, Medicaid, Medicare Savings Program, dual-eligibility, and long-term-care paths—then verify or apply with the official agency."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="hero"><a href="#eligibility-check" onClick={(event) => {
            event.preventDefault();
            headingRef.current?.focus({ preventScroll: true });
            document.getElementById("eligibility-check")?.scrollIntoView();
          }}>Start eligibility check</a></Button>
          <Button asChild variant="outline"><Link to="/articles/medicare-vs-medicaid-what-is-the-difference">Compare Medicare and Medicaid</Link></Button>
        </div>
      </PageHero>

      <div className="container space-y-14 py-10 md:py-16">
        <section className="grid gap-4 md:grid-cols-3" aria-label="Important limitations">
          <SafetyNote icon={<ShieldCheck className="h-5 w-5" />} title="Not an official determination">
            Medicare, Social Security, and state agencies make official decisions. Apply if you want a determination, even if an estimate comes in above a screening amount.
          </SafetyNote>
          <SafetyNote icon={<Info className="h-5 w-5" />} title="Rules change">
            All 50 states and DC are supported. Get 2026 income estimates for common adult, child, and pregnancy coverage pathways where applicable, plus your official state contact. These are approximate screens, not eligibility determinations. Some categories require state review. When a scheduled review is overdue, numerical estimates are withheld until the rules are updated.
          </SafetyNote>
          <SafetyNote icon={<FileText className="h-5 w-5" />} title="Answers stay on this device">
            Answers stay in this tab and clear when you restart or reload. No account is required. You can choose whether to print a personalized result.
          </SafetyNote>
        </section>

        <section id="eligibility-check" className="scroll-mt-24">
          <Card className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] shadow-card print:shadow-none">
            <CardHeader className="border-b border-border bg-muted/30 p-5 md:p-8 print:hidden">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                    {currentStep === "results" ? "Screen complete" : `Question ${currentQuestionNumber} of ${questionCount}`}
                  </div>
                  <CardDescription className="mt-1">Answer for the person who needs coverage. Choose Not sure if you do not know.</CardDescription>
                </div>
                <Button type="button" variant="ghost" size="sm" onClick={startOver}>
                  <RotateCcw className="h-4 w-4" /> Start over
                </Button>
              </div>
              <div className="mt-4" role="progressbar" aria-label="Eligibility check progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progressValue}>
                <div className="h-2 overflow-hidden rounded-full bg-border">
                  <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${progressValue}%` }} />
                </div>
                <span className="sr-only">{progressValue}% complete</span>
              </div>
            </CardHeader>

            <CardContent className="p-5 md:p-8">
              <h2 ref={headingRef} tabIndex={-1} className="font-display text-2xl font-bold tracking-tight outline-none md:text-3xl">
                {currentStep === "spouseCounts" && householdMethod(answers.household) === "tax"
                  ? "Does the person live with their spouse or file taxes with them?"
                  : stepTitles[currentStep]}
              </h2>
              {questionHelp[currentStep] && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">{questionHelp[currentStep]}</p>}

              <fieldset disabled={!ready} className="mt-7 min-w-0">
                <StepContent step={currentStep} answers={answers} updateAnswer={updateAnswer} result={result} onCopy={copyResults} onPrint={printResults} copied={copied} />
              </fieldset>

              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between print:hidden">
                <Button type="button" variant="outline" onClick={() => setStepIndex((value) => Math.max(0, value - 1))} disabled={stepIndex === 0}>
                  <ArrowLeft className="h-4 w-4" /> Back
                </Button>
                {currentStep !== "results" ? (
                  <Button
                    type="button"
                    className="scroll-mb-28"
                    onClick={goNext}
                    disabled={!ready || !isStepComplete(currentStep, answers)}
                  >
                    {stepIndex === steps.length - 2 ? "See possible paths" : "Continue"} <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button type="button" variant="soft" onClick={startOver}><RotateCcw className="h-4 w-4" /> Run another check</Button>
                )}
              </div>
            </CardContent>
          </Card>
        </section>

        <section aria-label="How the navigator works" className="space-y-7">
          <SectionHeading
            eyebrow="How the screen works"
            title="Four different questions—not one universal cutoff"
            description="Medicare, ordinary Medicaid, long-term-care Medicaid, and Medicare cost assistance use different legal pathways. This tool keeps them separate."
            centered
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <ArticleCard icon={<HeartPulse className="h-6 w-6" />} title="Medicare paths">
              Age 65 is one path, but disability benefit entitlement, ALS, and end-stage renal disease can create separate paths before 65.
            </ArticleCard>
            <ArticleCard icon={<Landmark className="h-6 w-6" />} title="Medicaid categories">
              States assess categories such as adults, pregnancy, children, disability, older adults, and medically needy pathways under different rules.
            </ArticleCard>
            <ArticleCard icon={<Home className="h-6 w-6" />} title="Long-term-care Medicaid">
              Nursing-home and long-term services screening can involve functional need, income, assets, transfers, and spousal protections—not just ordinary coverage income.
            </ArticleCard>
            <ArticleCard icon={<CheckCircle2 className="h-6 w-6" />} title="Dual and cost help">
              A person with Medicare may also qualify for full Medicaid or a Medicare Savings Program that helps with Medicare costs.
            </ArticleCard>
          </div>
        </section>

        <section className="rounded-[2rem] border border-border bg-card p-5 shadow-card md:p-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Federal numbers used</div>
              <h2 className="mt-2 font-display text-2xl font-bold">Dated rules are centralized and visible</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                The table shows the published 2026 amounts for help with Medicare costs. The tool only uses dated amounts during their listed screening year. States can count income and savings differently.
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full table-fixed border-collapse text-left text-xs sm:text-sm">
                  <thead><tr className="border-b border-border"><th className="p-3">2026 federal MSP screen</th><th className="p-3">Individual monthly income</th><th className="p-3">Married-couple monthly income</th></tr></thead>
                  <tbody>
                    {(["qmb", "slmb", "qi"] as const).map((tier) => {
                      const limits = FEDERAL_ELIGIBILITY_RULES.medicareSavingsPrograms2026;
                      const key = tier === "qmb" ? "qmbMonthlyIncome" : tier === "slmb" ? "slmbMonthlyIncome" : "qiMonthlyIncome";
                      return <tr key={tier} className="border-b border-border">
                        <th scope="row" className="p-3 font-semibold">{tier.toUpperCase()}</th>
                        <td className="p-3">${limits.individual[key].toLocaleString()}</td>
                        <td className="p-3">${limits.marriedCouple[key].toLocaleString()}</td>
                      </tr>;
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-100">
              <h3 className="font-display text-xl font-bold">Why the result stays qualified</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                <li>• Medicaid categories can use different household, income, resource, and medical-need rules.</li>
                <li>• The state may disregard some income or use limits above the federal amount.</li>
                <li>• Medicare eligibility and premium-free Part A are not the same determination.</li>
                <li>• Long-term-care Medicaid should not be reduced to a health-coverage income screen.</li>
              </ul>
            </div>
          </div>
        </section>

        <section aria-label="Related guidance">
          <SectionHeading
            eyebrow="Read next"
            title="Use the result with the right guide"
            description="These pages explain the coverage and care-planning distinctions that commonly change the next step."
            centered
          />
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <RelatedLink href="/articles/medicare-vs-medicaid-what-is-the-difference" title="Medicare vs. Medicaid" description="Understand why the programs overlap but use different eligibility and coverage rules." />
            <RelatedLink href="/medicare-care-costs" title="Medicare, Medicaid & long-term care" description="Review coverage gaps, cost exposure, skilled care, and custodial care planning." />
            <RelatedLink href="/guides/hospital-discharge-medicare" title="Hospital discharge and long-term care guide" description="Prepare for rehab, home health, equipment, Medicaid, and post-hospital care decisions." />
          </div>
        </section>

        <VisualExplainer id="disability-coverage" />

        <section aria-labelledby="sources-title" className="rounded-[2rem] border border-border bg-card p-5 shadow-card md:p-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 id="sources-title" className="font-display text-2xl font-bold">Sources and review dates</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Estimates use Medicare.gov, SSA.gov, CMS/HHS, state agencies, and the January 2026 KFF/Georgetown survey of state Medicaid and CHIP officials. The state determines actual eligibility.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {Object.values(OFFICIAL_ELIGIBILITY_SOURCES).map((source) => (
              <a key={source.id} href={source.url} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-border bg-background/70 p-4 transition-smooth hover:border-primary/40 hover:shadow-sm">
                <span className="flex items-start justify-between gap-3 text-sm font-bold text-foreground">{source.title}<ExternalLink className="h-4 w-4 shrink-0 text-primary" /></span>
                <span className="mt-2 block text-xs leading-relaxed text-muted-foreground">Effective: {source.effectiveDate} · Last reviewed: {formatDate(source.lastReviewed)}</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

const StepContent = ({
  step,
  answers,
  updateAnswer,
  result,
  onCopy,
  onPrint,
  copied,
}: {
  step: StepId;
  answers: EligibilityAnswers;
  updateAnswer: <K extends keyof EligibilityAnswers>(key: K, value: EligibilityAnswers[K]) => void;
  result: EligibilityScreeningResult;
  onCopy: () => void;
  onPrint: () => void;
  copied: boolean;
}) => {
  const setHousehold = <K extends keyof HouseholdAnswers>(key: K, value: HouseholdAnswers[K]) => {
    const reset: HouseholdAnswers = key === "claimedBy" ? emptyHousehold
      : key === "files" || key === "parentException"
        ? { ...emptyHousehold, claimedBy: answers.household.claimedBy }
        : { ...answers.household, ...(key === "otherPregnancy" ? {} : { otherPregnancy: "" }) };
    updateAnswer("household", { ...reset, [key]: value });
  };

  switch (step) {
    case "state":
      return (
        <label className="block max-w-xl space-y-2">
          <span className="text-sm font-bold">State of residence</span>
          <select
            value={answers.state}
            onChange={(event) => updateAnswer("state", event.target.value as StateCode)}
            className="h-12 w-full rounded-xl border border-border bg-background px-4 text-base text-foreground shadow-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="">Choose a state</option>
            {STATE_MEDICAID_LINKS.map((state) => <option key={state.code} value={state.code}>{state.name}</option>)}
          </select>
        </label>
      );
    case "age":
      return (
        <NumberOrNotSure
          id="age"
          label="Age in years"
          value={answers.age}
          notSure={answers.ageNotSure}
          min={0}
          max={120}
          onValue={(value) => { updateAnswer("age", value); updateAnswer("ageNotSure", false); }}
          onNotSure={(checked) => { updateAnswer("ageNotSure", checked); if (checked) updateAnswer("age", null); }}
        />
      );
    case "medicare":
      return <ChoiceGroup name="medicare" choices={YES_NO_NOT_SURE} value={answers.alreadyMedicare} onChange={(value) => updateAnswer("alreadyMedicare", value)} />;
    case "coverage":
      return <ChoiceGroup name="coverage" choices={COVERAGE_CHOICES} value={answers.coverage} onChange={(value) => updateAnswer("coverage", value)} />;
    case "turning-65":
      return <div className="max-w-xl space-y-4">
        <label className="block space-y-2 text-sm font-bold">
          Month and year turning 65
          <input type="month" value={answers.turning65Month} onChange={(event) => updateAnswer("turning65Month", event.target.value)} className="block w-full rounded-xl border border-border bg-background p-3 text-base" />
        </label>
        <fieldset>
          <legend className="mb-2 text-sm font-bold">Is the birthday on the first day of that month?</legend>
          <ChoiceGroup name="birthday-first" choices={YES_NO_NOT_SURE} value={answers.birthdayFirstDay} onChange={(value) => updateAnswer("birthdayFirstDay", value)} />
        </fieldset>
      </div>;
    case "claimedBy":
      return <ChoiceGroup name={step} choices={[
        { value: "nobody", label: "No one will claim the person" },
        { value: "parent", label: "A parent or stepparent will claim them" },
        { value: "other", label: "Another person will claim them", helper: "For example, a grandparent or sibling." },
        { value: "not-sure", label: "Not sure" },
      ]} value={answers.household.claimedBy} onChange={(value) => setHousehold("claimedBy", value)} />;
    case "parentException":
      return <div className="space-y-4">
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
          <li>The person is under 19 and the parent who will claim them does not have custody.</li>
          <li>The person is under 19, lives with both parents, and the parents will file separate returns or will not file together.</li>
        </ul>
        <ChoiceGroup name={step} choices={YES_NO_NOT_SURE} value={answers.household[step]} onChange={(value) => setHousehold(step, value)} />
      </div>;
    case "files": case "otherPregnancy":
      return <ChoiceGroup name={step} choices={YES_NO_NOT_SURE} value={answers.household[step]} onChange={(value) => setHousehold(step, value)} />;
    case "spouseCounts": {
      const method = householdMethod(answers.household);
      return <div className="space-y-4">
        <p className="text-sm leading-relaxed text-muted-foreground">{method === "tax"
          ? "Count a spouse if they live together or plan to file one federal tax return together."
          : "Count a spouse if they live together."}</p>
        <ChoiceGroup name={step} choices={[
        { value: "yes", label: method === "tax" ? "Yes, they live together or will file one tax return together" : "Yes, they are married and live together" },
        { value: "no", label: method === "tax" ? "No, they are unmarried or live apart and file separately" : "No, they are unmarried or live apart" },
        { value: "not-sure", label: "Not sure" },
      ]} value={answers.household.spouseCounts} onChange={(value) => setHousehold("spouseCounts", value)} />
      </div>;
    }
    case "taxDependents": case "childrenAtHome": case "parentsAndSiblings": case "expectedBabies": {
      const value = answers.household[step];
      const help = step === "taxDependents" && (householdMethod(answers.household) === "parent"
        ? "Count other people the parent will claim. Also count the parent’s spouse if they live together or will file together. Leave out the parent and applicant. Enter 0 if none."
        : "Count only the people the applicant plans to claim as dependents, even if they live elsewhere. Leave out the applicant and their spouse. Enter 0 if none.");
      return <>
        {help && <p className="mb-4 max-w-xl text-sm text-muted-foreground">{help}</p>}
        <NumberOrNotSure id={step} label="Number of people" value={typeof value === "number" ? value : null}
          notSure={value === "not-sure"} min={step === "expectedBabies" ? 1 : 0} max={30}
          onValue={(count) => setHousehold(step, count)}
          onNotSure={(checked) => setHousehold(step, checked ? "not-sure" : null)} />
      </>;
    }
    case "workRecord": case "ssi": case "qdwi":
      return <ChoiceGroup name={step} choices={YES_NO_NOT_SURE} value={answers[step]} onChange={(value) => updateAnswer(step, value)} />;
    case "careSetting":
      return <ChoiceGroup name={step} choices={[
        { value: "home", label: "At home or in the community" },
        { value: "facility", label: "In a nursing home" },
        { value: "not-sure", label: "Not sure" },
      ]} value={answers.careSetting} onChange={(value) => updateAnswer("careSetting", value)} />;
    case "msp-income":
      return <div className="max-w-xl space-y-4">
        <AmountField label="Monthly income for Medicare premium help" value={answers.monthlyMspIncome} onChange={(value) => updateAnswer("monthlyMspIncome", value)} />
        <AmountField label="Savings and investments for Medicare premium help" value={answers.mspResources} onChange={(value) => updateAnswer("mspResources", value)} />
        <p className="text-sm text-muted-foreground">Start with bank accounts, stocks and bonds. Leave out the home you live in and one car. If you have retirement accounts or other property, ask what the program counts.</p>
        <details className="space-y-3 rounded-xl border border-border p-4">
          <summary className="cursor-pointer font-semibold">Compare help with prescription costs</summary>
          <p className="text-sm text-muted-foreground">Extra Help uses yearly income and its own savings rules. Leave blank if you are unsure how to estimate those amounts.</p>
          <AmountField label="Yearly income for prescription cost help" value={answers.extraHelpAnnualIncome} onChange={(value) => updateAnswer("extraHelpAnnualIncome", value)} />
          <AmountField label="Savings and investments for prescription cost help" value={answers.extraHelpResources} onChange={(value) => updateAnswer("extraHelpResources", value)} />
        </details>
      </div>;
    case "abd-finances":
      return <div className="max-w-xl space-y-4">
        <p className="text-sm font-semibold">Does the person live with their spouse?</p>
        <ChoiceGroup name="abd-unit" choices={[
          {value: "individual", label: "No, they are single or their spouse lives elsewhere"},
          {value: "couple", label: "Yes, they live with their spouse"},
          {value: "not-sure", label: "Not sure"},
        ]} value={answers.abdUnit} onChange={(value) => { updateAnswer("abdUnit", value); updateAnswer("abdMonthlyIncome", null); updateAnswer("abdResources", null); }} />
        {(answers.abdUnit === "individual" || answers.abdUnit === "couple") && <>
          <p className="text-sm text-muted-foreground">Include both spouses' amounts if they live together. Start with monthly income before deductions, including Social Security, pensions and wages. The state may exclude some income.</p>
          <AmountField label="Total monthly income before deductions" value={answers.abdMonthlyIncome} onChange={(value) => updateAnswer("abdMonthlyIncome", value)} />
          <AmountField label="Estimated countable savings and property" value={answers.abdResources} onChange={(value) => updateAnswer("abdResources", value)} />
          <p className="text-sm text-muted-foreground">Consider bank accounts, investments and other property. Some assets, such as a home or vehicle, may be exempt. Leave this blank if you are unsure which assets count.</p>
        </>}
      </div>;
    case "ssdi":
      return <ChoiceGroup name="ssdi" choices={YES_NO_NOT_SURE} value={answers.ssdi} onChange={(value) => updateAnswer("ssdi", value)} />;
    case "ssdi-months":
      return (
        <NumberOrNotSure
          id="ssdi-months"
          label="Approximate months of SSDI entitlement"
          value={answers.ssdiMonths}
          notSure={answers.ssdiMonthsNotSure}
          min={0}
          max={1200}
          onValue={(value) => { updateAnswer("ssdiMonths", value); updateAnswer("ssdiMonthsNotSure", false); }}
          onNotSure={(checked) => { updateAnswer("ssdiMonthsNotSure", checked); if (checked) updateAnswer("ssdiMonths", null); }}
        />
      );
    case "condition":
      return <ChoiceGroup name="condition" choices={MEDICARE_CONDITIONS} value={answers.condition} onChange={(value) => updateAnswer("condition", value)} />;
    case "income": {
      const estimate = estimateMagiHousehold(answers.household, answers.age, answers.pregnancy, answers.state);
      const monthlyOnly = answers.state !== "NC";
      return (
        <div className="max-w-2xl space-y-5">
          {estimate && <p className="rounded-xl bg-muted p-4 text-sm"><strong>We count {estimate.size}:</strong> {estimate.reasons.join(", ")}. Use Back to change this.</p>}
          <div className="space-y-2 text-sm leading-relaxed">
            <p><strong>Start with pay before taxes are taken out.</strong> A pay stub may list this as gross pay or federal taxable wages. If it lists federal taxable wages, use that figure.</p>
            <p>Also include amounts such as Social Security retirement or disability (SSDI), a taxable pension, and unemployment. For self-employment, use earnings after business expenses. Leave out child support and Supplemental Security Income (SSI).</p>
            <p>{monthlyOnly
              ? "Enter a monthly total. If you only know your usual paycheck amount and are unsure of the monthly total, choose Not sure."
              : "For example, if your only income is $800 per paycheck and you get a check every two weeks, enter $800 and choose Every two weeks."}</p>
          </div>
          {answers.incomeItems !== null && !answers.incomeNotSure && <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="mb-2 font-semibold">Enter monthly amounts for each kind of income</legend>
            <p className="text-sm text-muted-foreground sm:col-span-2">Fill in only the kinds of income you get. Enter 0 if there is no income. The estimate leaves out any SSI you enter.</p>
            {(Object.keys(magiIncomeSources) as Array<keyof typeof magiIncomeSources>).map((source) => (
              <AmountField key={source} label={magiIncomeSources[source]} value={answers.incomeItems?.[source] ?? null}
                onChange={(value) => {
                  const next = { ...answers.incomeItems };
                  if (value === null) delete next[source];
                  else next[source] = value;
                  updateAnswer("incomeItems", next);
                }} />
            ))}
          </fieldset>}
          {answers.incomeItems === null && <>
          <label className="block space-y-2">
            <span className="text-sm font-bold">{monthlyOnly ? "Total income per month" : "Income amount before taxes"}</span>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true">$</span>
              <input
                id="income"
                type="number"
                inputMode="decimal"
                min={0}
                value={answers.income ?? ""}
                disabled={answers.incomeNotSure}
                onChange={(event) => {
                  updateAnswer("income", event.target.value === "" ? null : event.target.valueAsNumber);
                  if (monthlyOnly) updateAnswer("incomePeriod", "monthly");
                }}
                className="h-12 w-full rounded-xl border border-border bg-background pl-8 pr-4 text-base text-foreground shadow-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
              />
            </div>
          </label>
          {!monthlyOnly && <fieldset disabled={answers.incomeNotSure}>
            <legend className="mb-2 text-sm font-bold">How often does this amount come in?</legend>
            <ChoiceGroup name="income-period" choices={INCOME_PERIODS} value={answers.incomePeriod} onChange={(value) => updateAnswer("incomePeriod", value)} compact />
          </fieldset>}
          </>}
          {!answers.incomeNotSure && <Button type="button" variant="outline" className="scroll-mb-28" aria-expanded={answers.incomeItems !== null}
            onClick={() => {
              updateAnswer("income", null);
              updateAnswer("incomePeriod", "");
              updateAnswer("incomeItems", answers.incomeItems === null ? {} : null);
            }}>
            {answers.incomeItems === null ? "Enter jobs, benefits, and other income separately" : "Enter one combined amount"}
          </Button>}
          <label className="inline-flex cursor-pointer items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm font-semibold">
            <input
              type="checkbox"
              checked={answers.incomeNotSure}
              onChange={(event) => { updateAnswer("incomeNotSure", event.target.checked); if (event.target.checked) { updateAnswer("income", null); updateAnswer("incomeItems", null); updateAnswer("incomePeriod", ""); } }}
              className="h-4 w-4 accent-primary"
            />
            Not sure what amount to enter
          </label>
        </div>
      );
    }
    case "pregnancy":
      return <ChoiceGroup name="pregnancy" choices={YES_NO_NOT_SURE} value={answers.pregnancy} onChange={(value) => updateAnswer("pregnancy", value)} />;
    case "children":
      return <ChoiceGroup name="children" choices={YES_NO_NOT_SURE} value={answers.childrenInHousehold} onChange={(value) => updateAnswer("childrenInHousehold", value)} />;
    case "disability":
      return <ChoiceGroup name="disability" choices={YES_NO_NOT_SURE} value={answers.disability} onChange={(value) => updateAnswer("disability", value)} />;
    case "long-term-care":
      return <ChoiceGroup name="long-term-care" choices={YES_NO_NOT_SURE} value={answers.longTermCare} onChange={(value) => updateAnswer("longTermCare", value)} />;
    case "dual":
      return <ChoiceGroup name="dual" choices={YES_NO_NOT_SURE} value={answers.dualHelp} onChange={(value) => updateAnswer("dualHelp", value)} />;
    case "msp-unit":
      return <ChoiceGroup name="msp-unit" choices={MSP_UNITS} value={answers.mspApplicationUnit} onChange={(value) => updateAnswer("mspApplicationUnit", value)} />;
    case "results":
      return <Results result={result} onCopy={onCopy} onPrint={onPrint} copied={copied} />;
  }
};

const AmountField = ({ label, value, onChange }: { label: string; value: number | null; onChange: (value: number | null) => void }) => (
  <label className="block space-y-2 text-sm font-bold">
    {label} (optional, dollars)
    <input type="number" min="0" step="0.01" inputMode="decimal" value={value ?? ""}
      onChange={(event) => onChange(event.target.value === "" ? null : event.target.valueAsNumber)}
      className="block w-full rounded-xl border border-border bg-background p-3 text-base" />
  </label>
);

const ChoiceGroup = <T extends string>({
  name,
  choices,
  value,
  onChange,
  compact = false,
}: {
  name: string;
  choices: Choice<T>[];
  value: T | "";
  onChange: (value: T) => void;
  compact?: boolean;
}) => (
  <fieldset>
    <legend className="sr-only">Choose one answer</legend>
    <div className={compact ? "grid gap-3 sm:grid-cols-2" : "grid gap-3 sm:grid-cols-2"}>
      {choices.map((choice) => {
        const selected = value === choice.value;
        return (
          <label
            key={choice.value}
            className={`cursor-pointer rounded-2xl border p-4 transition-smooth ${selected ? "border-primary bg-primary-soft shadow-sm" : "border-border bg-background hover:border-primary/40 hover:bg-muted/30"}`}
          >
            <span className="flex items-start gap-3">
              <input
                type="radio"
                name={name}
                value={choice.value}
                checked={selected}
                onChange={() => onChange(choice.value)}
                className="mt-1 h-4 w-4 shrink-0 accent-primary"
              />
              <span>
                <span className="block text-sm font-bold text-foreground">{choice.label}</span>
                {choice.helper && <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{choice.helper}</span>}
              </span>
            </span>
          </label>
        );
      })}
    </div>
  </fieldset>
);

const NumberOrNotSure = ({
  id,
  label,
  value,
  notSure,
  min,
  max,
  onValue,
  onNotSure,
}: {
  id: string;
  label: string;
  value: number | null;
  notSure: boolean;
  min: number;
  max: number;
  onValue: (value: number | null) => void;
  onNotSure: (checked: boolean) => void;
}) => (
  <div className="max-w-xl space-y-4">
    <label htmlFor={id} className="block space-y-2">
      <span className="text-sm font-bold">{label}</span>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={value ?? ""}
        disabled={notSure}
        onChange={(event) => onValue(event.target.value === "" ? null : Number(event.target.value))}
        className="h-12 w-full rounded-xl border border-border bg-background px-4 text-base text-foreground shadow-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
      />
    </label>
    <label className="inline-flex cursor-pointer items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm font-semibold">
      <input type="checkbox" checked={notSure} onChange={(event) => onNotSure(event.target.checked)} className="h-4 w-4 accent-primary" />
      Not sure
    </label>
  </div>
);

const Results = ({ result, onCopy, onPrint, copied }: { result: EligibilityScreeningResult; onCopy: () => void; onPrint: () => void; copied: boolean }) => (
  <div id="coverage-personalized-results" className="space-y-7">
    <div className="rounded-2xl border border-primary/20 bg-primary-soft p-4 text-sm leading-relaxed text-foreground">
      <strong>Educational screening only.</strong> These are possible pathways to investigate—not an approval, denial, or official eligibility determination.
    </div>

    {result.medicare.length > 0 && <ResultSection icon={<HeartPulse className="h-5 w-5" />} title="Medicare pathway" cards={result.medicare} />}
    {result.medicaid.length > 0 && <ResultSection icon={<Landmark className="h-5 w-5" />} title="Medicaid pathway" cards={result.medicaid} />}
    {result.dual.length > 0 && <ResultSection icon={<CheckCircle2 className="h-5 w-5" />} title="Dual eligibility or Medicare Savings Program" cards={result.dual} />}

    {result.other.length > 0 && <ResultSection icon={<Info className="h-5 w-5" />} title="Other coverage options" cards={result.other} />}

    <ResultList title="What could change this result?" items={result.whatCouldChange} />
    <ResultList title="Documents to gather" items={result.documents} />
    {result.other.length > 0 && <p className="text-sm leading-relaxed">
      Already have a hospital bill? <Link className="font-semibold text-primary underline" to="/articles/check-hospital-financial-assistance-before-paying">Check the hospital's financial assistance policy</Link> while you explore coverage.
    </p>}
    <ResultList title="Official next steps" items={result.nextSteps} />

    <section className="space-y-3">
      <h3 className="font-display text-xl font-bold">Official links</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {result.officialLinks.map((link) => (
          <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-border p-4 transition-smooth hover:border-primary/40 hover:shadow-sm">
            <span className="flex items-center justify-between gap-3 text-sm font-bold text-foreground">{link.label}<ExternalLink className="h-4 w-4 shrink-0 text-primary" /></span>
            <span className="mt-2 block text-xs leading-relaxed text-muted-foreground">{link.description}</span>
          </a>
        ))}
      </div>
    </section>

    <section className="space-y-3">
      <h3 className="font-display text-xl font-bold">Sources used for this result</h3>
      <ul className="space-y-2 text-sm">
        {result.sources.map((source) => (
          <li key={source.id}>
            <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline-offset-4 hover:underline">{source.title}</a>
            <span className="block text-xs text-muted-foreground">Effective: {source.effectiveDate} · Last reviewed: {formatDate(source.lastReviewed)}</span>
          </li>
        ))}
      </ul>
    </section>

    <p className="text-sm text-muted-foreground print:hidden">Copying includes the checklist and links. Printing includes the personal comparisons shown on this page.</p>
    <div className="flex flex-col gap-3 sm:flex-row print:hidden">
      <Button type="button" onClick={onCopy}><Copy className="h-4 w-4" /> {copied ? "Copied" : "Copy checklist and links"}</Button>
      <Button type="button" variant="outline" onClick={onPrint}><Printer className="h-4 w-4" /> Print personalized results</Button>
    </div>
  </div>
);

const ResultSection = ({ icon, title, cards }: { icon: ReactNode; title: string; cards: PathwayCard[] }) => (
  <section className="space-y-4">
    <h3 className="flex items-center gap-2 font-display text-xl font-bold">{icon}{title}</h3>
    <div className="space-y-4">
      {cards.map((card) => (
        <article key={card.id} className={`rounded-2xl border p-5 ${card.emphasis === "long-term-care" ? "border-violet-200 bg-violet-50/70 dark:border-violet-900/50 dark:bg-violet-950/20" : card.emphasis === "caution" ? "border-amber-200 bg-amber-50/70 dark:border-amber-900/50 dark:bg-amber-950/20" : "border-border bg-background"}`}>
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{card.label}</div>
          <h4 className="mt-2 font-display text-lg font-bold">{card.title}</h4>
          {card.benefit && <div className="mt-3 rounded-xl bg-muted/50 p-3 text-sm leading-relaxed">
            <h5 className="font-semibold">What this could help pay for</h5>
            <p className="mt-1 text-muted-foreground">{card.benefit}</p>
          </div>}
          {card.comparison && <IncomeComparisonView comparison={card.comparison} />}
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <ResultMiniList title="Why it appeared" items={card.why} />
            <ResultMiniList title="What to verify" items={card.verify} />
          </div>
        </article>
      ))}
    </div>
  </section>
);

const amountLabel = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function IncomeComparisonView({ comparison }: { comparison: NonNullable<PathwayCard["comparison"]> }) {
  const maximum = Math.max(comparison.income, comparison.limit);
  return <figure className="mt-4 space-y-3 rounded-xl bg-muted/50 p-3 text-sm">
    <figcaption>Monthly estimate for a household of {comparison.householdSize}</figcaption>
    {[
      { name: "Your estimate", value: comparison.income, color: "bg-primary" },
      { name: comparison.estimated ? "Estimated screening amount" : "Published screening amount", value: comparison.limit, color: "bg-muted-foreground" },
    ].map(({ name, value, color }) => <div key={name}>
      <div className="flex flex-wrap justify-between gap-x-3"><span>{name}</span><strong>{amountLabel.format(value)}</strong></div>
      <div className="mt-1 h-2 rounded-full bg-border" aria-hidden="true">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value / maximum * 100}%` }} />
      </div>
    </div>)}
    {comparison.base !== comparison.limit && <p className="text-muted-foreground">The base amount is {amountLabel.format(comparison.base)}. The county decides whether the extra income allowance applies.</p>}
  </figure>;
}

const ResultMiniList = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h5 className="text-sm font-bold">{title}</h5>
    <ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground">
      {items.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true">•</span><span>{item}</span></li>)}
    </ul>
  </div>
);

const ResultList = ({ title, items }: { title: string; items: string[] }) => (
  <section className="rounded-2xl border border-border bg-background p-5">
    <h3 className="font-display text-xl font-bold">{title}</h3>
    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
      {items.map((item) => <li key={item} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" /><span>{item}</span></li>)}
    </ul>
  </section>
);

const SafetyNote = ({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) => (
  <Card className="rounded-3xl shadow-sm">
    <CardHeader className="p-5">
      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">{icon}</div>
      <CardTitle className="font-display text-lg">{title}</CardTitle>
      <CardDescription className="leading-relaxed">{children}</CardDescription>
    </CardHeader>
  </Card>
);

const ArticleCard = ({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) => (
  <Card className="rounded-3xl shadow-card">
    <CardHeader>
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">{icon}</div>
      <CardTitle className="font-display text-xl">{title}</CardTitle>
      <CardDescription className="leading-relaxed">{children}</CardDescription>
    </CardHeader>
  </Card>
);

const RelatedLink = ({ href, title, description }: { href: string; title: string; description: string }) => (
  <Link to={href} className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-smooth hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card">
    <h3 className="font-display text-lg font-bold">{title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary">Open guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
  </Link>
);

const buildCopyText = (result: EligibilityScreeningResult) => {
  return [
    "Medicare and Medicaid Eligibility Check",
    "Educational screening only. Official agencies determine eligibility.",
    "",
    "Documents to gather",
    ...result.documents.map((item) => `- ${item}`),
    "",
    "Official next steps",
    ...result.nextSteps.map((item) => `- ${item}`),
    "",
    "Official links",
    ...result.officialLinks.map((link) => `- ${link.label}: ${link.url}`),
    "",
  ].join("\n");
};

export default MedicareMedicaidEligibilityCheckPage;
