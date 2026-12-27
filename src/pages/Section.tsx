import { Link, Navigate, useParams } from "react-router-dom";
import { sections, sectionFor, notes, resources } from "@/data/sections";
import { ALL_ARTICLES } from "@/data/allArticles";
import { DESK_GUIDES } from "@/data/sectionReadingGuides";
import { EDITORIAL_AREAS, getEditorialAreaId, DE_EMPHASIZED_ARTICLE_SLUGS } from "@/data/editorialLibrary";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";
import { publishedArticles } from "@/lib/article-status";

export default function Section() {
  const { id } = useParams();
  const desk = sections.find((s) => s.id === id);
  if (!desk) return <Navigate replace to="/articles" />;
  const guide = DESK_GUIDES[desk.id];
  const source = "source" in guide ? guide.source : undefined;
  const note = notes.find((n) => n.section === desk);
  const articles = publishedArticles(ALL_ARTICLES).filter(
    (a) => sectionFor(a.slug) === desk,
  );
  return (
    <div className="container max-w-4xl py-10">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link to="/">Home</Link> / <Link to="/articles">Archive</Link> /{" "}
        {desk.label}
      </nav>
      <h1 className="mt-8 text-4xl font-bold tracking-tight md:text-6xl">
        {desk.label}
      </h1>
      <p className="my-6 text-xl text-muted-foreground">{desk.description}</p>
      <section aria-labelledby="desk-guide-title" className="my-8 rounded-xl border border-border bg-card p-5 md:p-7">
        <h2 id="desk-guide-title" className="text-2xl font-bold">{guide.heading}</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">{guide.intro}</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {guide.questions.map(question => (
            <div key={question.title} className="border-t border-border pt-4">
              <h3 className="font-bold">{question.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{question.detail}</p>
              <Link to={question.href} className="mt-3 inline-block text-sm font-semibold text-primary underline">{question.label}</Link>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed">{guide.conclusion}</p>
        {source && <p className="mt-3 text-sm"><a className="text-primary underline" href={source.href}>{source.label}</a></p>}
        <p className="mt-4 text-xs text-muted-foreground">CAF Research · AI-assisted editorial introduction · December 27, 2026 · <Link className="underline" to="/editorial-policy">Editorial standards</Link></p>
      </section>
      {desk === sections[4] && (
        <div className="grid gap-3 rounded-lg border border-border bg-secondary-soft p-6 sm:grid-cols-2">
          {resources.map(([label, to]) => (
            <Link className="underline" key={to} to={to}>
              {label}
            </Link>
          ))}
          <Link to="/tools">All tools →</Link>
        </div>
      )}
      {desk.id === "personal-finance" ? (
        <div className="mt-8 space-y-8">
          {EDITORIAL_AREAS.map(area => {
            const group = articles.filter(a => getEditorialAreaId(a) === area.id && !DE_EMPHASIZED_ARTICLE_SLUGS.has(a.slug));
            return group.length > 0 && <section key={area.id} aria-label={area.label}>
              <h2 className="text-xl font-bold">{area.label}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{area.description}</p>
              <div className="mt-3 grid gap-x-6 sm:grid-cols-2">
                {group.map(a => <article className="border-t py-4" key={a.slug}><h3 className="font-semibold"><Link to={"/articles/" + a.slug}>{a.title}</Link></h3><p className="mt-2 text-sm text-muted-foreground">{a.promise}</p></article>)}
              </div>
            </section>;
          })}
          <details className="rounded-lg border border-border p-4">
            <summary className="cursor-pointer font-semibold">Additional reference guides</summary>
            <ul className="mt-4 space-y-3 text-sm">{articles.filter(a => DE_EMPHASIZED_ARTICLE_SLUGS.has(a.slug)).map(a => <li key={a.slug}><Link className="underline" to={"/articles/" + a.slug}>{a.title}</Link></li>)}</ul>
          </details>
        </div>
      ) : articles.length > 0 && (
        <section aria-label="Research articles" className="mt-8">
          <h2 className="mb-3 text-xl font-bold">Related research and analysis</h2>
          {articles.map(a => (
            <article key={a.slug} className="border-t py-5"><h3 className="text-xl font-bold"><Link to={"/articles/" + a.slug}>{a.title}</Link></h3><p className="mt-2 text-muted-foreground">{a.promise}</p></article>
          ))}
        </section>
      )}
      {note && (
        <article id={desk.id === "innovation-technology" ? "robotic-surgery-note" : undefined} className="scroll-mt-24 border-t-2 border-primary py-6">
          <p className="text-sm font-semibold text-primary">
            CAF Research · AI-assisted filing analysis · {note.published}
          </p>
          <h2 className="my-5 text-3xl font-bold">{note.title}</h2>
          {note.paragraphs.map((p) => (
            <p key={p} className="mb-5 text-lg leading-8">
              {p}
            </p>
          ))}
          <a className="underline" href={note.url}>
            {note.source}
          </a>
          <p className="mt-5 text-sm">
            Prepared by AI from public filings. Founder holdings have not been
            verified. Calculations by CAF. Historical figures and illustrative
            examples are for education only. No investment recommendation.{" "}
            <Link className="underline" to="/editorial-policy">
              Editorial standards
            </Link>
          </p>
        </article>
      )}
      <NewsletterSignup compact source={"section-" + desk.id} title="Get the next CAF healthcare finance updates" description="Monthly source-backed reporting, practical guides and healthcare-system analysis. Choose to subscribe; no patient information needed." />
      <nav aria-label="More CAF editorial sections" className="mt-8 border-t border-border pt-5">
        <h2 className="mb-3 text-lg font-bold">Explore related coverage</h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
          {sections.filter((section) => section !== desk).map((section) => (
            <li key={section.id}><Link className="underline" to={`/sections/${section.id}`}>{section.label}</Link></li>
          ))}
          <li><Link className="underline" to="/articles">Browse the archive</Link></li>
        </ul>
      </nav>
    </div>
  );
}

