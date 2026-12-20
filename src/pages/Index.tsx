import { Link } from "react-router-dom";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";
import { FLAGSHIP_VISUAL_ARTICLES as stories } from "@/data/flagshipVisualArticles";
import { notes, resources, sectionFor } from "@/data/sections";
import { trackHomepageNavigation } from "@/lib/analytics";
import { trackGrowthEvent } from "@/lib/growthAnalytics";

const label = "text-xs font-bold uppercase tracking-[.14em] text-trust";
const lead = "/articles/" + stories[3].slug;
export default function Index() {
  return (
    <div className="container py-8 md:py-12">
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <article>
          <Link className={label} to="/sections/healthcare-business">
            Healthcare Business · Hospital finance
          </Link>
          <h1 className="my-4 max-w-3xl text-[2.35rem] font-bold leading-[1.05] tracking-[-.045em] md:text-[3.6rem]">
            <Link
              to={lead}
              onClick={() =>
                trackHomepageNavigation(
                  "featured_article",
                  stories[3].slug,
                  lead,
                )
              }
            >
              How much does a nonprofit hospital keep out of every $100?
            </Link>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A hospital can earn a surplus and still qualify for a tax exemption.
            The operating margin shows what’s left after expenses. Ownership
            shapes where that money can go.
          </p>
          <p className="my-5 text-sm">
            <Link className="font-semibold" to="/about">
              Andrew Ciccarelli, RN, BSN
            </Link>{" "}
            · Updated Dec. 13, 2026
          </p>
          <figure className="rounded-lg border border-[#34505c] bg-[#142630] p-6 text-white md:p-8">
            <figcaption className="mb-6 font-semibold">
              Operating surplus per $100 of revenue{" "}
              <span className="text-slate-300">· FY 2024</span>
            </figcaption>
            {[
              ["Nonprofit", 5.9],
              ["For-profit", 14.5],
            ].map(([name, value]) => (
              <div className="mb-4" key={name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span>{name}</span>
                  <strong>${Number(value).toFixed(2)}</strong>
                </div>
                <div className="h-3 bg-white/10">
                  <div
                    className="h-full bg-[#70d4c6]"
                    style={{ width: (Number(value) / 15) * 100 + "%" }}
                  />
                </div>
              </div>
            ))}
            <p className="text-xs leading-5 text-slate-300">
              U.S. hospital groups · All payers, including relief funds · Scale
              $0–$15
              <br />
              <a
                className="underline"
                href="https://www.medpac.gov/wp-content/uploads/2026/03/Mar26_Ch3_MedPAC_Report_To_Congress_SEC.pdf"
              >
                MedPAC, March 2026, chapter 3
              </a>
            </p>
          </figure>
          <Link className="mt-4 inline-block font-bold text-primary" to={lead}>
            Read the margin analysis →
          </Link>
        </article>
        <aside className="border-t-2 border-border">
          <h2 className="py-4 text-xl font-bold">Company research</h2>
          <article className="border-t py-5">
            <span className={label}>Investing &amp; Markets · Research</span>
            <h3 className="my-3 text-2xl font-bold leading-tight tracking-tight"><Link to="/articles/why-medtech-is-a-tough-investment">Why MedTech Is Such a Tough Investment</Link></h3>
            <p className="text-sm leading-relaxed text-muted-foreground">64 public companies, 19 research categories, and the economics of hospital reimbursement.</p>
            <p className="mt-2 text-sm text-muted-foreground">Andrew Ciccarelli, RN, BSN · Dec. 20, 2026</p>
          </article>
          <article className="border-t py-5">
            <span className={label}>Investing &amp; Markets · Opinion</span>
            <h3 className="my-3 text-2xl font-bold leading-tight tracking-tight"><Link to="/articles/illusion-of-pricing-power-health-insurers">The Illusion of Pricing Power: Why I’m Hesitant to Invest in America’s Largest Health Insurers</Link></h3>
            <p className="text-sm leading-relaxed text-muted-foreground">UnitedHealth, Humana and Cigna: what a decade of margins, management promises and provider economics can tell us about the businesses.</p>
            <p className="mt-2 text-sm text-muted-foreground">Andrew Ciccarelli, RN, BSN · Dec. 18, 2026</p>
          </article>
          {notes.map((n) => (
            <article className="border-t py-5" key={n.title}>
              <span className={label}>{n.section.label}</span>
              <h3 className="my-3 text-2xl font-bold leading-tight tracking-tight">
                <Link to={"/sections/" + n.section.id}>{n.title}</Link>
              </h3>
              <p className="text-sm text-muted-foreground">
                CAF Research · Dec. 18, 2026
              </p>
            </article>
          ))}
          <Link
            className="block border-t pt-4 text-sm font-semibold text-primary"
            to="/editorial-policy"
          >
            Research methods & disclosures →
          </Link>
        </aside>
      </div>
      <section className="mt-12 border-t-2 border-border">
        <div className="flex flex-wrap items-center justify-between gap-4 py-5">
          <h2 className="text-2xl font-bold">
            Healthcare economics & operations
          </h2>
          <Link
            to="/articles"
            className="font-semibold text-primary"
            onClick={() => {
              trackGrowthEvent("home_primary_cta_clicked", {
                entry_surface: "home",
                action_id: "article_library",
              });
              trackHomepageNavigation(
                "hero_action",
                "article_library",
                "/articles",
              );
            }}
          >
            All articles →
          </Link>
        </div>
        <div className="grid gap-x-8 md:grid-cols-3">
          {[4, 0, 2, 1, 5].map((i) => {
            const a = stories[i];
            return (
              <article className="border-t py-5" key={a.slug}>
                <span className={label}>{sectionFor(a.slug).label}</span>
                <h3 className="my-3 text-xl font-bold leading-tight">
                  <Link
                    to={"/articles/" + a.slug}
                    onClick={() =>
                      trackHomepageNavigation(
                        "featured_article",
                        a.slug,
                        "/articles/" + a.slug,
                      )
                    }
                  >
                    {a.title}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {a.promise}
                </p>
              </article>
            );
          })}
          <Link
            className="border-t py-6 font-bold text-primary"
            to="/articles#visual-explainers"
          >
            Explore visual explainers →
          </Link>
        </div>
      </section>
      <section className="my-10 rounded-lg border border-trust/25 bg-trust-soft p-6 md:p-8">
        <h2 className="mb-5 text-xl font-bold">Personal finance & resources</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {resources.map(([title, to]) => (
            <Link
              key={to}
              to={to}
              className="border-t border-border pt-3 font-semibold"
              onClick={() =>
                trackHomepageNavigation("supporting_utility", title, to)
              }
            >
              {title}
            </Link>
          ))}
        </div>
        <Link
          className="mt-6 inline-block underline"
          to="/tools"
          onClick={() => {
            trackGrowthEvent("home_secondary_cta_clicked", {
              entry_surface: "home",
              action_id: "supporting_tools",
            });
            trackHomepageNavigation(
              "hero_action",
              "supporting_tools",
              "/tools",
            );
          }}
        >
          All tools and calculators
        </Link>
      </section>
      <NewsletterSignup
        source="home"
        title="The business of healthcare, monthly"
        description="Get CAF’s latest financial analysis and reporting from an RN and case manager."
        buttonLabel="Join the monthly list"
      />
    </div>
  );
}

