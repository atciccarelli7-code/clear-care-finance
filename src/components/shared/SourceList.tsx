import { Link } from "react-router-dom";
import { EDITORIAL_READING_PATHS } from "@/data/editorialReadingPaths";
import { ArrowUpRight } from "lucide-react";
import type { Source } from "@/data/sources";
import { trackSiteEvent } from "@/lib/analytics";

interface SourceListProps {
  sources: Source[];
  title?: string;
}

export const SourceList = ({ sources, title }: SourceListProps) => {
  if (!sources.length) return null;
  return (
    <div className="min-w-0 space-y-4 break-words">
      {title && <h3 className="font-display text-lg font-bold break-words">{title}</h3>}
      <ul className="min-w-0 space-y-3">
        {sources.map((s, index) => (
          <li key={s.url} className="min-w-0">
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSiteEvent("official_source_click", {
                event_category: "sources",
                source_name: s.name,
                link_url: s.url,
                source_path: window.location.pathname,
              })}
              className="group flex min-w-0 max-w-full items-start gap-3 break-words rounded-xl border border-border bg-card p-4 transition-smooth hover:border-primary/40 hover:shadow-hover sm:gap-4"
            >
              <span className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-primary-soft px-2 text-xs font-extrabold text-primary" aria-hidden="true">
                {index + 1}
              </span>
              <div className="flex-1 min-w-0 break-words">
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <span className="font-semibold text-foreground group-hover:text-primary transition-smooth break-words">{s.name}</span>
                  <span className="text-xs text-muted-foreground break-words">· {s.pageTitle}</span>
                </div>
                {s.note && <p className="text-sm text-muted-foreground mt-1 break-words">{s.note}</p>}
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 mt-1 transition-smooth" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export function RelatedReading({ path }: { path: string }) {
  const reading = EDITORIAL_READING_PATHS[path];
  if (!reading) return null;
  const links = reading.links;
  return (
    <section aria-label="Related reading" className="rounded-xl border border-border bg-card p-5 md:p-6">
      <h2 className="font-display text-xl font-bold">{reading.heading ?? "Related reading"}</h2>
      <ul className="mt-3 space-y-2">
        {links.map(link => (
          <li key={link.href}>
            <Link className="font-medium text-primary underline underline-offset-4 hover:text-foreground" to={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
