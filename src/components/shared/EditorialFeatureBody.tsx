import { Fragment } from "react";
import { Link } from "react-router-dom";
import type { EditorialFeature } from "@/data/articles";

// Render only plain text and HTTPS citations; never inject HTML from article text.
const inline = (text: string) => {
  const pattern = /\[([^\]]+)\]\((https:\/\/[^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  const pieces: React.ReactNode[] = [];
  let index = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    pieces.push(text.slice(index, start));
    pieces.push(match[2] ? <a key={start} href={match[2]} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4 break-words">{match[1]}</a> : match[3] ? <strong key={start}>{match[3]}</strong> : <em key={start}>{match[4]}</em>);
    index = start + match[0].length;
  }
  pieces.push(text.slice(index));
  return pieces;
};

export function EditorialFeatureBody({ feature }: { feature: EditorialFeature }) {
  return (
    <div className="space-y-6 text-[1.03rem] leading-[1.8] text-foreground/90 md:text-lg">
      <aside aria-label="Investment and conflict disclosures" className="rounded-lg border border-border bg-card p-4 text-sm leading-relaxed md:p-5">
        <strong className="block text-foreground mb-2">Opinion and disclosures</strong>
        <p>{feature.disclosures}</p>
        <p className="mt-2">This is independent, impersonal educational analysis and opinion, not individualized investment advice or a recommendation to buy, sell, or hold any security. The author is an RN, not an investment adviser. Views are personal and do not represent any employer. Investments can lose value; historical performance and forecasts are not guarantees. Consult a qualified investment professional for advice specific to you.</p>
        <Link className="mt-2 inline-block text-primary underline underline-offset-4" to="/disclosures">CAF disclosures and editorial independence</Link>
      </aside>
      {feature.blocks.map((block, index) => <Fragment key={index}>
        {block.kind === "heading" && <h2 className="border-t border-border pt-7 text-2xl font-bold tracking-tight text-foreground md:text-3xl">{block.text}</h2>}
        {block.kind === "paragraph" && <p>{inline(block.text)}</p>}
        {block.kind === "figure" && <figure className="rounded-lg border border-border bg-card p-2 sm:p-3">
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${block.caption}, scroll horizontally to read the chart`}>
            <img src={block.src} alt={block.alt} width={1100} height={580} loading="lazy" className="w-full min-w-[620px] h-auto rounded" />
          </div>
          <figcaption className="px-2 py-3 text-sm leading-relaxed text-muted-foreground">{block.alt}</figcaption>
        </figure>}
        {block.kind === "table" && <div className="overflow-x-auto rounded-lg border border-border" role="region" aria-label="Historical financial comparison" tabIndex={0}>
          <table className="w-full min-w-[530px] text-left text-sm leading-relaxed" style={{ minWidth: Math.max(530, block.headers.length * 112) }}>
            <caption className="sr-only">Historical financial and investment comparison</caption>
            <thead className="bg-muted"><tr>{block.headers.map((cell, i) => <th key={cell} scope="col" className={`p-3 font-semibold ${i ? "text-right" : ""}`}>{cell}</th>)}</tr></thead>
            <tbody>{block.rows.map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell, i) => i === 0 ? <th key={i} scope="row" className="p-3 font-medium">{cell}</th> : <td key={i} className="p-3 text-right tabular-nums">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>}
      </Fragment>)}
      <section aria-labelledby="research-data-heading" className="border-t border-border pt-6">
        <h2 id="research-data-heading" className="mb-3 text-2xl font-bold">Underlying financial data</h2>
        <p className="text-sm text-muted-foreground">Download the CAF data used for these calculations. Financial amounts and returns use the units specified in each dataset. Methodology and caveats are above.</p>
        <ul className="mt-4 space-y-2 text-sm">{feature.downloads.map(d => <li key={d.href}><a href={d.href} download className="font-semibold text-primary underline underline-offset-4">{d.label} (CSV)</a></li>)}</ul>
        <div className="mt-5 flex flex-col gap-2 text-sm"><Link className="text-primary underline" to="/articles/what-medicare-advantage-looks-like-from-hospital-side">Read: What Medicare Advantage Looks Like From the Hospital Side</Link><Link className="text-primary underline" to="/sections/investing-markets">More Investing & Markets analysis</Link></div>
      </section>
    </div>
  );
}
