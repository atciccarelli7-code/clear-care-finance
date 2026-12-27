import { sections, sectionFor } from "@/data/sections";
import { RUNTIME_ARTICLE_SEO_META, RUNTIME_TOOL_SEO_META, RUNTIME_TOPIC_SEO_META } from "@/data/runtimeSeoManifest";
import { hospitalFinancialAssistanceSeoSlugs } from "@/data/hospitalFinancialAssistanceSeo";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export type SeoJsonLd = Record<string, unknown>;

export type SeoRouteMeta = {
  title: string;
  description: string;
  canonicalPath: string;
  type?: "website" | "article";
  author?: string;
  robots?: string;
  jsonLd?: SeoJsonLd[];
};

type StaticPageMeta = {
  title: string;
  description: string;
  kind?: "page" | "tool" | "collection";
  robots?: string;
};

export const AUTHOR_NAME = "Andrew Ciccarelli, BSN, RN";
export const AUTHOR_PATH = "/about";

const organizationJsonLd: SeoJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
};

const websiteJsonLd: SeoJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: "Independent RN-led analysis of American healthcare, from hospital margins and insurer incentives to investment, innovation and the costs families face.",
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
};

const STATIC_PAGE_META: Record<string, StaticPageMeta> = {
  ...Object.fromEntries(sections.map(({ id, label, description }) => [
    `/sections/${id}`,
    { title: label, description, kind: "collection" as const },
  ])),
  "/": {
    title: "The Business and Economics of American Healthcare",
    description: "Independent RN-led analysis of American healthcare, from hospital margins and insurer incentives to investment, innovation and the costs families face.",
    kind: "collection",
  },
  "/hospital-bill-anatomy": {
    title: "The Anatomy of a Hospital Bill",
    description: "Explore a fictional itemized hospital bill, compare insurance coverage, read an EOB, and follow charges, payments, patient costs and hospital economics with transparent sources.",
    kind: "tool",
  },
  "/hospital-bill-anatomy/methodology": {
    title: "Hospital Bill Anatomy: Sources and Methodology",
    description: "Understand which hospital bill figures are observed CMS aggregates, simulated charges, hypothetical benefits and modeled payments, with definitions and update limitations.",
  },
  "/start-here": {
    title: "Financial Navigator: Build Your Next Money Action Plan",
    description: "Build one private, prioritized action plan for cash, debt, retirement, workplace benefits, healthcare costs, Medicare, Medicaid, or a healthcare-career decision.",
  },
  "/healthcare-workers": {
    title: "Financial Guides for Healthcare Workers",
    description: "Plain-English guidance for healthcare-worker paychecks, benefits, retirement accounts, burnout spending, career flexibility, and wealth building.",
    kind: "collection",
  },
  "/healthcare-workers/paycheck-tools": {
    title: "Nurse Paycheck Guide: Base Pay, Differentials and Benefits",
    description: "Read a nurse's paycheck from gross wages to take-home pay. Separate base wages, shift differentials, overtime and deductions, then compare the right tools.",
    kind: "collection",
  },
  "/healthcare-workers/career-decisions": {
    title: "Healthcare Career Decision Center",
    description: "Compare healthcare roles using total compensation, schedule, call, travel, career trajectory, transition risks, negotiation questions, and actions before resigning.",
    kind: "tool",
  },
  "/build-wealth": {
    title: "Build Wealth as a Healthcare Worker",
    description: "A practical path for healthcare workers to organize cash, debt, retirement contributions, investing, and financial independence.",
    kind: "collection",
  },
  "/patients-families": {
    title: "Patient and Caregiver Healthcare Guides",
    description: "Choose a clear path for a hospital stay, discharge, rehabilitation, medical bills, denied care, medication coverage, Medicare, Medicaid, or long-term care.",
    kind: "collection",
  },
  "/patients-families/hospital-guide": {
    title: "Hospital & Patient Guide: Understand a Hospital Stay",
    description: "Understand what commonly happens before, during, and after a hospital stay, including medications, discharge planning, insurance coverage, and medical bills.",
    kind: "collection",
  },
  "/student-loans": {
    title: "Student Loan Guide for Healthcare Workers",
    description: "A practical overview of student loan payment decisions, refinancing tradeoffs, and repayment planning for healthcare workers.",
  },
  "/open-enrollment": {
    title: "Open Enrollment Guide for Healthcare Workers",
    description: "Compare premiums, deductibles, networks, prescriptions, HSAs, FSAs, supplemental benefits, and paycheck impact before choosing coverage.",
    kind: "collection",
  },
  "/insurance": {
    title: "Health Insurance and Workplace Benefits",
    description: "Decision tools and plain-English guides for health insurance, open enrollment, EOBs, medical bills, prior authorization, and workplace benefits.",
    kind: "collection",
  },
  "/insurance/health-insurance-plan-types": {
    title: "Health Insurance Plan Types Explained",
    description: "Compare HMO, PPO, EPO, POS, HDHP, and other health insurance plan structures without insurance jargon.",
  },
  "/insurance/how-to-read-an-sbc": {
    title: "How to Read a Summary of Benefits and Coverage",
    description: "Learn how to read an SBC, including premiums, deductibles, copays, coinsurance, networks, exclusions, and coverage examples.",
  },
  "/insurance/commercial-insurance-comparison": {
    title: "Health Insurance Comparison Framework",
    description: "Compare health plans by total cost, network, prescriptions, prior authorization, and worst-case exposure without insurer rankings or sales pressure.",
  },
  "/medicare-care-costs": {
    title: "Medicare, Medicaid, and Long-Term Care Cost Hub",
    description: "Understand Medicare, Medicaid, Medigap, Medicare Advantage, cost exposure, skilled care, custodial care, and long-term care planning.",
    kind: "tool",
  },
  "/medicare-care-costs/turning-65": {
    title: "Turning 65 Medicare Enrollment Pathway",
    description: "Build a qualified Medicare enrollment timeline using current coverage, active employment, employer size, HSA, prescription coverage, spouse coverage, and official next steps.",
    kind: "tool",
  },
  "/products/medicare-coverage-decision-system": {
    title: "Medicare Coverage Decision System",
    description: "Organize Medicare timing, coverage architecture, doctors, prescriptions, costs, plan rules, verification, and a printable Decision Brief without insurer sales pressure.",
    kind: "tool",
  },
  "/guides": {
    title: "Healthcare Finance Quick Guides",
    description: "Download and use concise, source-backed guides for Medicare, Medicaid, hospital discharge, medical bills, and healthcare financial decisions.",
    kind: "collection",
  },
  "/guides/hospital-discharge-medicare": {
    title: "Hospital Discharge, Medicare, and Long-Term Care Guide",
    description: "A practical guide for patients, caregivers, and healthcare workers navigating rehab, home health, equipment, Medicare, Medicaid, and long-term care after discharge.",
  },
  "/insurance/medicare-advantage": {
    title: "Medicare Advantage Comparison Guide",
    description: "Compare Medicare Advantage with Original Medicare using networks, prior authorization, drug coverage, benefits, and maximum out-of-pocket exposure.",
  },
  "/insurance/prior-authorization-guide": {
    title: "Prior Authorization Guide",
    description: "Understand prior authorization, common delays, documentation needs, denials, appeals, and practical next steps for patients and clinicians.",
  },
  "/insurance/hospital-discharge-coverage": {
    title: "Hospital Discharge Coverage Guide",
    description: "Check coverage questions for rehab, skilled nursing, home health, equipment, transportation, prescriptions, and post-hospital care.",
  },
  "/insurance/medication-coverage-checklist": {
    title: "Medication Coverage Checklist",
    description: "Check formularies, tiers, pharmacies, prior authorization, quantity limits, step therapy, and estimated prescription costs.",
  },
  "/insurance/medical-bill-review-toolkit": {
    title: "Medical Bill Review Toolkit",
    description: "Review a medical bill against the EOB, allowed amount, insurance payment, coding, network status, and financial assistance options before paying.",
    kind: "tool",
  },
  "/medical-bills/financial-assistance": {
    title: "Hospital Financial Assistance & Medical Bill Relief",
    description: "Find official hospital financial-assistance policies, compare broad income ranges with published thresholds, and build a source-backed action plan before paying a large hospital bill.",
    kind: "collection",
  },
  "/hospital-financial-assistance/north-carolina": {
    title: "North Carolina Hospital Financial Assistance Policies",
    description: "Review North Carolina hospital charity-care rules, statewide medical-debt protections, major health-system policies, applications, contacts, and verification steps.",
    kind: "collection",
  },
  "/insurance/medicare-advantage-vs-medigap": {
    title: "Medicare Advantage vs Medigap",
    description: "Check when you can switch to Original Medicare and how to line up Medigap and drug coverage.",
  },
  "/insurance/what-medicare-advantage-marketing-may-not-emphasize": {
    title: "What Medicare Advantage Marketing May Not Emphasize",
    description: "Review networks, prior authorization, post-acute care, drug coverage, travel, and maximum out-of-pocket exposure before choosing a plan.",
  },
  "/tools": {
    title: "Free Financial Calculators, Checklists, and Decision Tools",
    description: "Browse free calculators, checklists, comparisons, and guides for benefits, medical bills, Medicare, student loans, retirement, and everyday money.",
    kind: "collection",
  },
  "/tools/benefits-change-detector": {
    title: "Benefits Change Detector",
    description: "Find workplace benefit changes that deserve attention, prepare verification questions, and create a private annual Benefits Change Receipt.",
    kind: "tool",
  },
  "/tools/hospital-discharge-medicare-checklist": {
    title: "Hospital Discharge Medicare Checklist",
    description: "Use a step-by-step checklist to verify hospital status, rehab eligibility, authorization, networks, costs, and post-discharge coverage.",
    kind: "tool",
  },
  "/tools/medical-bill-review-flow": {
    title: "Medical Bill Review Flow",
    description: "Work through a confusing medical bill step by step using the EOB, itemized charges, network status, insurer processing, and financial assistance.",
    kind: "tool",
  },
  "/tools/healthcare-worker-benefits-blueprint": {
    title: "Healthcare Worker Benefits Blueprint",
    description: "Build a goal-first workplace benefits blueprint for retirement contributions, health-plan fit, HSA questions, coverage tier, and open enrollment.",
    kind: "tool",
  },
  "/tools/employer-benefits-action-plan": {
    title: "Employer Benefits Action Plan",
    description: "Combine employer retirement, health insurance, and HSA details into a prioritized, plain-English benefits action plan without connecting an HR portal.",
    kind: "tool",
  },
  "/tools/medicare-medicaid-eligibility-check": {
    title: "Coverage Navigator | Medicare and Medicaid Eligibility Check",
    description: "Check Medicare, North Carolina Medicaid, and prescription assistance privately. See possible coverage pathways and find the official place to apply.",
    kind: "tool",
  },
  "/tools/prior-authorization-next-step-guide": {
    title: "Prior Authorization Next-Step Guide",
    description: "Answer plain-English questions about a delayed, pending, or denied prior authorization and get a qualified action plan with provider questions, plan questions, documents, appeal checks, and official sources.",
    kind: "tool",
  },
  "/tools/healthcare-worker-total-compensation-comparison": {
    title: "Healthcare Worker Total Compensation Calculator",
    description: "Compare two healthcare jobs using salary or hourly pay, overtime, shift differentials, employer benefits, insurance premiums, commuting costs, PTO, and effective hourly value.",
    kind: "tool",
  },
  "/tools/403b-paycheck-calculator": {
    title: "403(b) Paycheck and Employer Match Calculator",
    description: "Estimate a 403(b) payroll contribution, model common employer matching or non-elective formulas, and identify plan terms to verify before changing payroll.",
    kind: "tool",
  },
  "/tools/open-enrollment-true-cost-calculator": {
    title: "Open Enrollment True Cost Calculator",
    description: "Compare health plans using premiums, expected care, employer contributions, deductible exposure, and worst-case annual cost.",
    kind: "tool",
  },
  "/tools/eob-to-bill-match-checker": {
    title: "EOB to Medical Bill Match Checker",
    description: "Compare a provider bill with an Explanation of Benefits to identify mismatched patient responsibility, allowed amounts, and insurer payments.",
    kind: "tool",
  },
  "/tools/out-of-pocket-max-estimator": {
    title: "Out-of-Pocket Maximum Estimator",
    description: "Estimate remaining covered in-network cost-sharing exposure using deductible, copays, coinsurance, and current out-of-pocket progress.",
    kind: "tool",
  },
  "/tools/health-insurance-visit-cost-calculator": {
    title: "Patient Cost Share Calculator",
    description: "Estimate covered in-network patient responsibility using the plan's deductible, copay or coinsurance rule, allowed amount, and out-of-pocket progress.",
    kind: "tool",
  },
  "/tools/medicare-advantage-plan-helper": {
    title: "Medicare Advantage Plan Comparison Helper",
    description: "Organize doctors, hospitals, prescriptions, networks, authorization rules, extra benefits, and maximum out-of-pocket exposure before comparing plans.",
    kind: "tool",
  },
  "/articles": {
    title: "Healthcare Business, Economics and Finance Archive",
    description: "Search Community Acquired Finance for healthcare business analysis, hospital economics, insurance coverage and personal finance guides.",
    kind: "collection",
  },
  "/topics": {
    title: "Healthcare Economics and Finance Topic Guides",
    description: "Explore hospital economics, healthcare costs, insurance, care transitions, Medicare, Medicaid, workplace benefits, and healthcare-worker finance topic guides.",
    kind: "collection",
  },
  "/glossary": {
    title: "Healthcare Finance Glossary",
    description: "Plain-English definitions for health insurance, Medicare, Medicaid, medical billing, retirement accounts, workplace benefits, and hospital finance terms.",
  },
  "/newsletter": {
    title: "Community Acquired Finance Newsletter",
    description: "Get practical, low-frequency updates on healthcare-worker finances, medical bills, insurance, benefits, Medicare, and new calculators.",
  },
  "/about": {
    title: "About Community Acquired Finance",
    description: "Meet Andrew Ciccarelli, BSN, RN, the nurse and case manager behind this independent publication on the business and economics of American healthcare.",
  },
  "/contact": {
    title: "Contact Community Acquired Finance",
    description: "Contact Community Acquired Finance with feedback, corrections, source questions, topic suggestions, privacy requests, or accessibility concerns.",
  },
  "/methodology": {
    title: "Research and Editorial Methodology",
    description: "See how Community Acquired Finance selects sources, checks claims, updates educational content, and separates editorial judgment from monetization.",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description: "Read the Community Acquired Finance privacy policy.",
  },
  "/terms-of-use": {
    title: "Terms of Use",
    description: "Read the Community Acquired Finance terms of use and educational limitations.",
  },
  "/editorial-policy": {
    title: "Editorial Policy",
    description: "How Community Acquired Finance checks financial research, distinguishes reporting from opinion, discloses conflicts and corrects errors.",
  },
  "/disclosures": {
    title: "Disclosures",
    description: "Review educational, financial, medical, advertising, affiliate, and conflict-of-interest disclosures for Community Acquired Finance.",
  },
  "/accessibility": {
    title: "Accessibility Statement",
    description: "Read the Community Acquired Finance accessibility statement and contact information for reporting barriers.",
  },
};

const NON_INDEXABLE_PAGE_META: Record<string, StaticPageMeta> = {
  "/insurance/hospital-discharge-coverage/printable": {
    title: "Printable Hospital Discharge Coverage Checklist",
    description: "Print a practical checklist for Medicare status, authorization, networks, rehab, home health, equipment, medications, and backup care planning.",
    robots: "noindex, follow",
  },
};

export const STATIC_INDEXABLE_ROUTES = Object.keys(STATIC_PAGE_META);

const GENERIC_TOOL_META = new Map(
  RUNTIME_TOOL_SEO_META.map((tool) => [
      `/tools/${tool.slug}`,
      {
        title: tool.title,
        description: tool.description,
        kind: "tool" as const,
      },
    ]),
);

const normalizePath = (pathname: string) => {
  if (!pathname || pathname === "/") return "/";
  const clean = pathname.split("?")[0].split("#")[0].replace(/\/+$/, "");
  return clean || "/";
};

const absoluteUrl = (path: string) => `${SITE_URL}${path === "/" ? "/" : path}`;

const breadcrumbJsonLd = (items: Array<{ name: string; path: string }>): SeoJsonLd => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

const pageJsonLd = (path: string, meta: StaticPageMeta): SeoJsonLd => {
  if (meta.kind === "tool") {
    return {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: meta.title,
      description: meta.description,
      url: absoluteUrl(path),
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": meta.kind === "collection" ? "CollectionPage" : "WebPage",
    name: meta.title,
    description: meta.description,
    url: absoluteUrl(path),
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
};

export const getIndexableRoutes = () => {
  const routes = [
    ...STATIC_INDEXABLE_ROUTES,
    ...GENERIC_TOOL_META.keys(),
    ...RUNTIME_TOPIC_SEO_META.map((topic) => `/topics/${topic.slug}`),
    ...RUNTIME_ARTICLE_SEO_META.map((article) => `/articles/${article.slug}`),
    ...hospitalFinancialAssistanceSeoSlugs.map((slug) => `/hospital-financial-assistance/${slug}`),
  ];

  return Array.from(new Set(routes.map(normalizePath)));
};

export const resolveSeoMeta = (pathname: string): SeoRouteMeta => {
  const path = normalizePath(pathname);

  const controlledMeta = NON_INDEXABLE_PAGE_META[path];
  if (controlledMeta) {
    return {
      title: controlledMeta.title,
      description: controlledMeta.description,
      canonicalPath: path,
      robots: controlledMeta.robots ?? "noindex, nofollow",
      jsonLd: [],
    };
  }

  if (path.startsWith("/articles/")) {
    const slug = path.slice("/articles/".length);
    const article = RUNTIME_ARTICLE_SEO_META.find((candidate) => candidate.slug === slug);

    if (article) {
      const description = article.description;
      const section = sectionFor(slug);
      return {
        title: article.title,
        description,
        canonicalPath: path,
        type: "article",
        author: article.author ?? AUTHOR_NAME,
        robots: "index, follow, max-image-preview:large",
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: section.label, path: `/sections/${section.id}` },
            { name: article.title, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description,
            mainEntityOfPage: absoluteUrl(path),
            url: absoluteUrl(path),
            articleSection: section.label,
            about: article.category,
            ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
            ...(article.lastReviewedAt ? { dateModified: article.lastReviewedAt } : {}),
            author: article.author === "CAF Research" ? {
              "@type": "Organization", name: article.author, url: absoluteUrl("/methodology"),
            } : {
              "@type": "Person", name: AUTHOR_NAME, url: absoluteUrl(AUTHOR_PATH), jobTitle: "Registered Nurse",
            },
            publisher: {
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_URL,
              logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/logo.svg`,
              },
            },
          },
        ],
      };
    }
  }

  if (path.startsWith("/topics/")) {
    const slug = path.slice("/topics/".length);
    const topic = RUNTIME_TOPIC_SEO_META.find((candidate) => candidate.slug === slug);

    if (topic) {
      return {
        title: `${topic.title} Guide`,
        description: topic.description,
        canonicalPath: path,
        robots: "index, follow, max-image-preview:large",
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Topics", path: "/topics" },
            { name: topic.title, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: topic.title,
            description: topic.description,
            url: absoluteUrl(path),
            isPartOf: {
              "@type": "WebSite",
              name: SITE_NAME,
              url: SITE_URL,
            },
          },
        ],
      };
    }
  }

  if (path.startsWith("/hospital-financial-assistance/") && path !== "/hospital-financial-assistance/north-carolina") {
    const slug = path.slice("/hospital-financial-assistance/".length);
    if (hospitalFinancialAssistanceSeoSlugs.includes(slug)) {
      const policyName = slug.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase()).replace(/Upmc|Unc|Ecu/g, (name) => name.toUpperCase()).replace("Wakemed", "WakeMed");
      const title = `${policyName} Financial Assistance Policy & Income Limits`;
      const description = `Review ${policyName}'s official financial-assistance policy, published income ranges, application, documents, provider limits, contacts, and verification steps.`;
      return {
        title,
        description,
        canonicalPath: path,
        robots: "index, follow, max-image-preview:large",
        jsonLd: [
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Hospital Financial Assistance", path: "/medical-bills/financial-assistance" },
            { name: policyName, path },
          ]),
          pageJsonLd(path, { title, description }),
        ],
      };
    }
  }

  const genericToolMeta = GENERIC_TOOL_META.get(path);
  if (genericToolMeta) {
    return {
      title: genericToolMeta.title,
      description: genericToolMeta.description,
      canonicalPath: path,
      robots: "index, follow, max-image-preview:large",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: genericToolMeta.title, path },
        ]),
        pageJsonLd(path, genericToolMeta),
      ],
    };
  }

  const staticMeta = STATIC_PAGE_META[path];
  if (staticMeta) {
    const breadcrumbs = path === "/"
      ? []
      : path.startsWith("/sections/")
        ? [
            { name: "Home", path: "/" },
            { name: "Archive", path: "/articles" },
            { name: staticMeta.title, path },
          ]
      : path === "/patients-families/hospital-guide"
        ? [
            { name: "Home", path: "/" },
            { name: "Patients & Caregivers", path: "/patients-families" },
            { name: "Hospital & Patient Guide", path },
          ]
        : [{ name: "Home", path: "/" }, { name: staticMeta.title, path }];

    return {
      title: staticMeta.title,
      description: staticMeta.description,
      canonicalPath: path,
      robots: "index, follow, max-image-preview:large",
      jsonLd: path === "/" ? [organizationJsonLd, websiteJsonLd, pageJsonLd(path, staticMeta)] : [breadcrumbJsonLd(breadcrumbs), pageJsonLd(path, staticMeta)],
    };
  }

  return {
    title: "Page Not Found",
    description: "The requested page could not be found.",
    canonicalPath: path,
    robots: "noindex, nofollow",
    jsonLd: [],
  };
};
