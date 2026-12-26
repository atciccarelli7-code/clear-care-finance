import { Link, Navigate, useParams } from "react-router-dom";
import { sections, sectionFor, notes, resources } from "@/data/sections";
import { ALL_ARTICLES } from "@/data/allArticles";
import { publishedArticles } from "@/lib/article-status";

export default function Section() {
  const { id } = useParams();
  const desk = sections.find((s) => s.id === id);
  if (!desk) return <Navigate replace to="/articles" />;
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
      {articles.map((a) => (
        <article key={a.slug} className="border-t py-5">
          <h2 className="text-xl font-bold">
            <Link to={"/articles/" + a.slug}>{a.title}</Link>
          </h2>
          <p className="mt-2 text-muted-foreground">{a.promise}</p>
        </article>
      ))}
      {note && (
        <article className="border-t-2 border-primary py-6">
          <p className="text-sm font-semibold text-primary">
            CAF Research · AI-assisted filing analysis · December 18, 2026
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

