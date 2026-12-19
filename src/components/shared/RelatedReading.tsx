import { Link } from "react-router-dom";
import { EDITORIAL_READING_PATHS } from "@/data/editorialReadingPaths";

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
