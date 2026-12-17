import { VisualExplainerIndex } from "@/components/visual-explainers/article-visuals/VisualExplainer";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search } from "lucide-react";
import { ALL_ARTICLES } from "@/data/allArticles";
import {
  DE_EMPHASIZED_ARTICLE_SLUGS,
  EDITORIAL_AREAS,
  deskPath,
  type EditorialAreaId,
  getEditorialAreaId,
} from "@/data/editorialLibrary";
import { PageHero } from "@/components/shared/PageHero";
import { ArticleCard } from "@/components/shared/ArticleCard";
import { cn } from "@/lib/utils";
import { publishedArticles } from "@/lib/article-status";
import { useSeo } from "@/lib/seo";

const featuredArticleSlugs = [
  "what-happens-while-hospital-is-waiting-on-insurance",
  "why-hospitals-become-the-systems-shock-absorber",
  "home-with-family-is-not-a-free-care-plan",
  "20-dollar-tylenol-hospital-prices",
  "what-nonprofit-hospital-actually-means",
  "why-hospitals-care-about-length-of-stay",
  "why-just-send-them-to-rehab-is-not-simple",
] as const;

const Articles = () => {
  useSeo({
    title: "Healthcare Economics and Finance Articles",
    description: "RN-led, source-backed reporting on hospital economics, healthcare costs, insurance, care transitions, Medicare, Medicaid, and healthcare-worker finances.",
    canonicalPath: "/articles",
  });

  const [q, setQ] = useState("");
  const [params, setParams] = useSearchParams();
  // Every desk shares the statically rendered archive on first load.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const desk = mounted ? EDITORIAL_AREAS.find(({ id }) => id === params.get("desk")) : undefined;
  const area = desk?.id ?? "All";
  const published = useMemo(() => publishedArticles(ALL_ARTICLES), []);
  const featuredArticles = useMemo(
    () => featuredArticleSlugs
      .map((slug) => published.find((article) => article.slug === slug))
      .filter((article): article is (typeof published)[number] => Boolean(article)),
    [published],
  );
  const primaryLibrary = useMemo(
    () => published.filter(
      (article) => !featuredArticleSlugs.includes(article.slug as (typeof featuredArticleSlugs)[number])
        && !DE_EMPHASIZED_ARTICLE_SLUGS.has(article.slug),
    ),
    [published],
  );
  const additionalGuides = useMemo(
    () => published.filter((article) => DE_EMPHASIZED_ARTICLE_SLUGS.has(article.slug)),
    [published],
  );
  const areaCounts = useMemo(
    () => Object.fromEntries(
      EDITORIAL_AREAS.map((editorialArea) => [
        editorialArea.id,
        published.filter((article) => getEditorialAreaId(article) === editorialArea.id).length,
      ]),
    ) as Record<EditorialAreaId, number>,
    [published],
  );

  const filtered = useMemo(
    () => {
      const normalizedQuery = q.trim().toLowerCase();
      const searchableArticles = normalizedQuery || area !== "All" ? published : primaryLibrary;
      const areaArticles = searchableArticles.filter(
        (article) => area === "All" || getEditorialAreaId(article) === area,
      );
      if (!normalizedQuery) {
        if (area === "All") return areaArticles;
        const lead = featuredArticles.filter((article) => getEditorialAreaId(article) === area);
        return [...lead, ...areaArticles.filter((article) => !lead.includes(article))];
      }

      return areaArticles
        .map((article) => {
          const title = article.title.toLowerCase();
          const match = title.startsWith(normalizedQuery) ? 3
            : title.includes(normalizedQuery) ? 2
            : `${article.promise} ${article.summary}`.toLowerCase().includes(normalizedQuery) ? 1 : 0;
          return { article, match };
        })
        .filter(({ match }) => match > 0)
        .sort((a, b) => b.match - a.match)
        .map(({ article }) => article);
    },
    [area, featuredArticles, primaryLibrary, published, q],
  );

  const browsingAll = !q.trim() && area === "All";

  return (
    <>
      <PageHero
        compact
        title={desk?.label ?? "CAF Article Library"}
        description={desk?.description ?? "RN-led reporting and practical guides on healthcare costs, coverage, and care transitions."}
      />

      <section className="container py-6 md:py-10">
        <div className="mb-5">
          <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Explore the core library</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Search by a phrase from your bill, plan, or discharge paperwork.
          </p>
        </div>

        <div className="relative mb-6 max-w-xl">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search the CAF article library"
            className="h-12 rounded-xl pl-11"
          />
        </div>

        <div className="mb-7 flex flex-wrap gap-2" aria-label="Filter the core article library">
          {[{ id: "All" as const, label: "All core articles" }, ...EDITORIAL_AREAS].map((editorialArea) => (
            <button
              key={editorialArea.id}
              type="button"
              aria-pressed={area === editorialArea.id}
              onClick={() => setParams((current) => {
                const next = new URLSearchParams(current);
                if (editorialArea.id === "All") next.delete("desk");
                else next.set("desk", editorialArea.id);
                return next;
              }, { preventScrollReset: true })}
              className={cn(
                "px-3 py-2 rounded-lg text-sm font-semibold transition-smooth border",
                area === editorialArea.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40",
              )}
            >
              {editorialArea.label}
            </button>
          ))}
        </div>

        {browsingAll && (
          <>

            <div className="mb-8">
              <div className="max-w-3xl">
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight md:text-3xl">Inside hospitals: prices, capacity, classification, and the work after discharge</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  These pieces begin with Andrew's nursing and care-transition observations, then add the payment rules, primary evidence, and practical implications that are usually missing from the conversation.
                </p>
              </div>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {featuredArticles.slice(0, 2).map((article) => <ArticleCard key={article.slug} article={article} />)}
              </div>
              <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
                {featuredArticles.slice(2).map(article => (
                  <li key={article.slug} className="border-b border-border">
                    <Link to={`/articles/${article.slug}`} className="flex min-h-11 items-center justify-between gap-3 py-3 text-sm font-semibold hover:text-primary hover:underline">
                      {article.title}<ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <VisualExplainerIndex />
            <nav aria-label="CAF editorial subjects" className="mb-8">
              <div className="mb-5 max-w-3xl">
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight md:text-3xl">The questions CAF helps you understand</h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  Start with the part of the healthcare system shaping the decision in front of you.
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {EDITORIAL_AREAS.map((editorialArea) => (
                  <Link
                    key={editorialArea.id}
                    to={deskPath(editorialArea.id)}
                    className="group rounded-xl border border-border bg-card p-4 transition-smooth hover:border-primary/40"
                  >
                    <div className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-secondary">
                      {editorialArea.label} · {areaCounts[editorialArea.id]} articles
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold leading-tight text-foreground">{editorialArea.question}</h3>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                      Explore this subject <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </nav>

          </>
        )}

        {desk && (
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b pb-4">
            <h2 className="font-display text-2xl font-bold" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "article" : "articles"} in {desk.label}
            </h2>
            <Link to={desk.href} className="text-sm font-bold text-primary underline underline-offset-4">
              {desk.question}
            </Link>
          </div>
        )}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">No articles match that search yet.</div>
        )}

        {browsingAll && additionalGuides.length > 0 && (
          <details className="mt-14 rounded-2xl border border-border bg-muted/20 p-5 md:p-7">
            <summary className="cursor-pointer font-display text-xl font-bold text-foreground marker:text-primary">
              Additional practical guides ({additionalGuides.length})
            </summary>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              More references on healthcare work, benefits, and personal finance.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {additionalGuides.map((article) => <ArticleCard key={article.slug} article={article} />)}
            </div>
          </details>
        )}
      </section>
    </>
  );
};

export default Articles;
