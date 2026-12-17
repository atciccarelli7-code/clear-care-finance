import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  HeartPulse,
  Receipt,
  ShieldCheck,
  Stethoscope,
  Wallet,
} from "lucide-react";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";
import { ArticleCard } from "@/components/shared/ArticleCard";
import { FLAGSHIP_VISUAL_ARTICLES } from "@/data/flagshipVisualArticles";
import { FEATURED_PUBLISHER_ARTICLES } from "@/data/featuredPublisherArticles";
import { trackHomepageNavigation } from "@/lib/analytics";
import { trackGrowthEvent } from "@/lib/growthAnalytics";

import { EDITORIAL_AREAS, deskPath } from "@/data/editorialLibrary";

const deskIcons = {
  "hospital-economics": Building2,
  "costs-bills-insurance": Receipt,
  "care-transitions": HeartPulse,
  "medicare-medicaid": ShieldCheck,
  "healthcare-worker-money": Wallet,
};

const editorialDesks = EDITORIAL_AREAS.map(({ id, label, description }) => ({
  icon: deskIcons[id],
  title: label,
  description,
  href: deskPath(id),
}));

const supportingUtilities = [
  {
    title: "Check Medicare and Medicaid eligibility",
    description: "Explore possible coverage and cost assistance. Official agencies make the final eligibility decision.",
    href: "/tools/medicare-medicaid-eligibility-check",
    icon: ShieldCheck,
  },
  {
    title: "Patient Cost Share Calculator",
    description: "Estimate what a visit could cost after your insurance applies its benefits.",
    href: "/tools/health-insurance-visit-cost-calculator",
    icon: Receipt,
  },
  {
    title: "Find hospital financial assistance",
    description: "Check published hospital policies and application steps.",
    href: "/medical-bills/financial-assistance",
    icon: Building2,
  },
  {
    title: "Review a hospital bill",
    description: "Compare your bill with the EOB and organize questions before paying.",
    href: "/insurance/medical-bill-review-toolkit",
    icon: Receipt,
  },
  {
    title: "Plan the hospital-to-home transition",
    description: "Understand care options, insurance barriers and next steps.",
    href: "/insurance/hospital-discharge-coverage",
    icon: HeartPulse,
  },
  {
    title: "Understand workplace benefits",
    description: "Work through health coverage, retirement and paycheck tradeoffs.",
    href: "/products/healthcare-worker-benefits-decision-system",
    icon: Wallet,
  },
] as const;

const insuranceStory = FEATURED_PUBLISHER_ARTICLES.find(a => a.slug === "what-happens-while-hospital-is-waiting-on-insurance")!;
const additionalStories = [
  ...FLAGSHIP_VISUAL_ARTICLES.slice(1),
  ...FEATURED_PUBLISHER_ARTICLES.filter(a => a.slug !== insuranceStory.slug && !FLAGSHIP_VISUAL_ARTICLES.some(f => f.slug === a.slug)),
];

const Index = () => (
  <>
    <header className="publication-intro container py-7 md:py-10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">RN-led reporting · Community Acquired Finance</p>
      <h1 className="mt-3 max-w-4xl text-3xl leading-[1.12] sm:text-4xl md:text-5xl">Understand the money and machinery behind American healthcare.</h1>
      <p className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground"><Link to="/about" className="font-semibold text-primary underline underline-offset-4">Andrew Ciccarelli, RN, BSN</Link> draws on bedside nursing and case management to explain why a discharge stalls, how one visit turns into several bills, and who pays for care at home.</p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
        <Link to="/articles" className="text-primary underline underline-offset-4" onClick={() => { trackGrowthEvent("home_primary_cta_clicked", { entry_surface: "home", action_id: "article_library" }); trackHomepageNavigation("hero_action", "article_library", "/articles"); }}>Read the publication</Link>
        <Link to="/tools" className="text-primary underline underline-offset-4" onClick={() => { trackGrowthEvent("home_secondary_cta_clicked", { entry_surface: "home", action_id: "supporting_tools" }); trackHomepageNavigation("hero_action", "supporting_tools", "/tools"); }}>Explore free tools</Link>
      </div>
    </header>
    <section className="container pb-9" aria-labelledby="flagship-tools-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-border pt-4">
        <h2 id="flagship-tools-heading" className="font-display text-2xl font-bold">Free tools for important healthcare decisions</h2>
        <Link to="/tools" className="text-sm font-semibold text-primary underline underline-offset-4">Browse every free tool</Link>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {supportingUtilities.map(({ title, description, href, icon: Icon }, index) => (
          <Link
            key={href}
            to={href}
            onClick={index === 0 ? undefined : () => trackHomepageNavigation("supporting_utility", title, href)}
            className={`group flex min-w-0 items-start gap-3 rounded-xl border p-4 transition-smooth hover:border-primary/60 hover:shadow-hover ${index === 0 ? "border-primary/40 bg-primary-soft" : "border-border bg-card"}`}
          >
            <Icon className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-base font-bold group-hover:text-primary">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
    <section className="container publication-featured pb-9" aria-labelledby="featured-stories-heading">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-t border-border pt-4">
        <h2 id="featured-stories-heading" className="font-display text-2xl font-bold">Featured reporting and explainers</h2>
        <Link to="/articles" className="text-sm font-semibold text-primary underline underline-offset-4">Browse all articles</Link>
      </div>
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <ArticleCard article={FLAGSHIP_VISUAL_ARTICLES[0]} featured onClick={() => trackHomepageNavigation("featured_article", FLAGSHIP_VISUAL_ARTICLES[0].slug, `/articles/${FLAGSHIP_VISUAL_ARTICLES[0].slug}`)} />
        <aside className="border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0" aria-label="Also from CAF">
          <ArticleCard article={insuranceStory} onClick={() => trackHomepageNavigation("featured_article", insuranceStory.slug, `/articles/${insuranceStory.slug}`)} />
          <div className="mt-6 space-y-3 border-t border-border pt-4">
            {[
              ["facility-fee-vs-professional-fee", "Facility Fee vs. Professional Fee: How to Check Both Bills"],
              ["why-one-hospital-visit-can-create-multiple-bills", "Why One Hospital Visit Can Create Multiple Bills"],
            ].map(([slug, title]) => (
              <Link key={slug} to={`/articles/${slug}`} onClick={() => trackHomepageNavigation("featured_article", slug, `/articles/${slug}`)} className="block font-display text-base font-bold hover:text-primary hover:underline">{title}</Link>
            ))}
          </div>
        </aside>
      </div>
      <div className="mt-8 border-t border-border pt-5">
        <h3 className="font-display text-xl font-bold">More essential reporting</h3>
        <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
          {additionalStories.map(article => (
            <li key={article.slug} className="border-b border-border">
              <Link to={`/articles/${article.slug}`} onClick={() => trackHomepageNavigation("featured_article", article.slug, `/articles/${article.slug}`)} className="group flex items-center justify-between gap-3 py-3 text-sm font-semibold hover:text-primary hover:underline">
                {article.title}<ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <section className="container pb-9" aria-labelledby="visual-discovery-heading">
      <div className="border-y border-border py-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="visual-discovery-heading" className="font-display text-xl font-bold">Visual explainers</h2>
          <Link to="/articles#visual-explainers" className="text-sm font-semibold text-primary underline underline-offset-4">Explore the visual explainers</Link>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">{[
          ["The Anatomy of a Hospital Bill", "/hospital-bill-anatomy"],
          ["Medicare or Medicaid?", "/articles/medicare-vs-medicaid-what-is-the-difference#visual-medicare-medicaid"],
          ["The path to rehab", "/articles/does-medicare-cover-rehab-after-hospital-stay#visual-medicare-snf"],
        ].map(([title, href]) => <Link key={href} to={href} className="group flex items-center justify-between gap-2 border-l-2 border-primary/30 py-2 pl-3 text-sm font-semibold hover:text-primary hover:underline">{title}<ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" /></Link>)}</div>
      </div>
    </section>

    <section className="container pb-9" aria-labelledby="editorial-desks-heading">
      <h2 id="editorial-desks-heading" className="font-display text-xl font-bold">Explore by subject</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {editorialDesks.map(({ icon: Icon, title, href }) => (
          <Link key={href} to={href} onClick={() => trackHomepageNavigation("editorial_desk", title, href)}
            className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-semibold hover:border-primary/60 hover:text-primary">
            <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{title}
          </Link>
        ))}
      </div>
    </section>

    <section className="container max-w-5xl py-6" aria-labelledby="human-trust-heading">
      <div className="rounded-3xl border border-primary/15 bg-primary-soft/20 p-6 shadow-card md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex max-w-3xl items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-primary">
              <Stethoscope className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="human-trust-heading" className="font-display text-xl font-bold">Written from nursing and care-transition experience. Checked against controlling sources.</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Andrew Ciccarelli, RN, BSN created CAF after seeing patients, families, and healthcare workers expected to make financial and care-transition decisions without a usable explanation. Founder observations shape the questions; CMS, Medicare.gov, IRS, HHS, public filings, and current research shape the factual answer.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-4 text-sm font-semibold">
            <Link to="/about" className="text-primary underline-offset-4 hover:underline">About Andrew</Link>
            <Link to="/methodology" className="text-primary underline-offset-4 hover:underline">Methodology</Link>
            <Link to="/editorial-policy" className="text-primary underline-offset-4 hover:underline">Editorial policy</Link>
          </div>
        </div>
      </div>
    </section>

    <section className="container min-w-0 py-8 md:py-12">
      <NewsletterSignup
        source="home"
        title="Get one useful healthcare-finance explanation each month"
        description="New reporting, updated guides, and practical tools about hospital money, insurance rules, patient costs, Medicare, Medicaid, and healthcare-worker finances. Low frequency; no manufactured urgency."
        buttonLabel="Join the monthly list"
      />
    </section>
  </>
);

export default Index;
