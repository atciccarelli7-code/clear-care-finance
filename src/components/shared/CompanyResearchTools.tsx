import { useState } from "react";
import { CMS_PRICE_SOURCE, negotiatedDrugs, insurerRatios, premiumIllustration } from "@/data/healthcareCompanyArticles";

const dollars = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });

export function NegotiatedDrugLookup() {
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState("source");
  const matches = negotiatedDrugs.filter((row) => `${row[0]} ${row[1]}`.toLowerCase().includes(query.trim().toLowerCase()));
  const rows = [...matches].sort((a, b) => order === "name" ? a[0].localeCompare(b[0]) : order === "price" ? a[3] - b[3] : order === "discount" ? b[4] - a[4] : 0);
  return <section aria-labelledby="drug-lookup-title" className="mt-7 rounded-xl border border-border bg-card p-4 md:p-6">
    <h3 id="drug-lookup-title" className="font-display text-xl font-bold text-foreground">2027 Medicare negotiated drug price lookup</h3>
    <p className="mt-2 text-sm text-muted-foreground">All 15 selected drug groups. Compare the CMS 2024 list price and 2027 negotiated 30-day-equivalent price. Not your copay, retail price, or a coverage determination.</p>
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      <label className="text-sm font-medium">Filter by drug or manufacturer
        <input value={query} onChange={e => setQuery(e.target.value)} type="search" autoComplete="off" placeholder="e.g. Trelegy" className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-foreground" />
      </label>
      <label className="text-sm font-medium">Sort by
        <select value={order} onChange={e => setOrder(e.target.value)} className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-foreground">
          <option value="source">CMS table order</option><option value="name">Drug name</option><option value="price">Lowest negotiated price</option><option value="discount">Largest list-price discount</option>
        </select>
      </label>
    </div>
    <p aria-live="polite" className="my-3 text-sm text-muted-foreground">{rows.length} of {negotiatedDrugs.length} selected drug groups</p>
    <div className="overflow-x-auto rounded-lg border border-border" role="region" aria-label="Negotiated drug prices table" tabIndex={0}>
      <table className="w-full min-w-[490px] text-left text-sm"><caption className="sr-only">CMS 2024 list prices and 2027 negotiated prices, 30-day equivalents</caption>
        <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">Drug / manufacturer</th><th scope="col" className="p-3 text-right">2024 list</th><th scope="col" className="p-3 text-right">2027 price</th><th scope="col" className="p-3 text-right">Discount</th></tr></thead>
        <tbody>{rows.map(([name, company, list, price, discount]) => <tr key={name} className="border-t border-border"><th scope="row" className="p-3 font-medium text-foreground">{name}<span className="block text-xs font-normal text-muted-foreground">{company}</span></th><td className="p-3 text-right tabular-nums">{dollars(list)}</td><td className="p-3 text-right font-bold tabular-nums text-primary">{dollars(price)}</td><td className="p-3 text-right tabular-nums">{discount}%</td></tr>)}</tbody>
      </table>
    </div>
    {rows.length === 0 && <p className="mt-3 text-sm">No matching selected drug group. That does not establish whether a medication is covered.</p>}
    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Source: <a className="text-primary underline" href={CMS_PRICE_SOURCE}>CMS 2027 negotiated-price fact sheet, page 2</a>. CMS rounded its discounts. Compare with the specific NDC, strength and package listed by CMS. Search stays in your browser; no medication entry is submitted.</p>
  </section>;
}

export function InsurerRatioTable() {
  return <section aria-labelledby="insurer-ratios-title" className="mt-7 rounded-xl border border-border bg-card p-4 md:p-6">
    <h3 id="insurer-ratios-title" className="font-display text-xl font-bold text-foreground">Reported medical-cost ratios, Q3 2026</h3>
    <p className="mt-2 text-sm text-muted-foreground">Common numerical scale, different reporting definitions and business populations. Not a profit ranking.</p>
    <div className="mt-4 space-y-5">{insurerRatios.map(row => <div key={row.name}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><strong className="text-foreground">{row.name}</strong><strong className="tabular-nums text-primary">{row.ratio.toFixed(1)}%</strong></div>
      <p className="mt-1 text-xs text-muted-foreground">{row.metric} · {row.scope}{row.previous !== null ? ` · Q3 2025: ${row.previous.toFixed(1)}%` : ""}</p>
      <div aria-hidden="true" className="mt-2 h-3 rounded-full bg-muted"><div className="h-3 rounded-full bg-primary" style={{width:`${row.ratio}%`}}/></div>
    </div>)}</div>
    <div className="mt-2 flex justify-between text-xs text-muted-foreground" aria-hidden="true"><span>0%</span><span>100%</span></div>
    <p className="mt-4 text-xs text-muted-foreground">Sources: company Q3 earnings releases linked below. One quarter is not an annual or regulatory MLR comparison.</p>
  </section>;
}

export function PremiumDollarModel() {
  const [ratio, setRatio] = useState(88);
  const [admin, setAdmin] = useState(10);
  const result = premiumIllustration(ratio, admin);
  return <section aria-labelledby="premium-model-title" className="mt-7 rounded-xl border border-border bg-card p-4 md:p-6">
    <h3 id="premium-model-title" className="font-display text-xl font-bold text-foreground">Follow a fictional $100 of premium</h3>
    <p className="mt-2 text-sm text-muted-foreground">Change medical and other operating costs independently. This is a simplified insurance illustration, not an actual company's reported accounts.</p>
    <div className="mt-5 space-y-5">
      <label className="block text-sm font-medium">Medical cost share: {ratio.toFixed(1)}%<input aria-label="Medical cost share" className="mt-2 block w-full accent-primary" type="range" min={70} max={100} step={0.5} value={ratio} onChange={e => setRatio(Number(e.target.value))}/></label>
      <label className="block text-sm font-medium">Other operating costs: {admin.toFixed(1)}%<input aria-label="Other operating costs" className="mt-2 block w-full accent-primary" type="range" min={0} max={25} step={0.5} value={admin} onChange={e => setAdmin(Number(e.target.value))}/></label>
    </div>
    <div className="mt-5 grid gap-2 sm:grid-cols-3" aria-live="polite">
      <div className="rounded-md border border-border p-3"><p className="text-xs text-muted-foreground">Medical costs</p><p className="text-xl font-bold tabular-nums">{money(result.medical)}</p></div>
      <div className="rounded-md border border-border p-3"><p className="text-xs text-muted-foreground">Other operating costs</p><p className="text-xl font-bold tabular-nums">{money(result.operatingExpense)}</p></div>
      <div className="rounded-md border border-border p-3"><p className="text-xs text-muted-foreground">Operating residual</p><p className={`text-xl font-bold tabular-nums ${result.remainder < 0 ? "text-destructive" : "text-primary"}`}>{money(result.remainder)}</p></div>
    </div>
    <p className="mt-4 text-sm text-muted-foreground">{result.remainder < 0 ? "The model's costs exceed the premium, producing a simplified operating loss." : "The residual is before financing, taxes and other business lines; it is not net profit."}</p>
    <button type="button" onClick={() => { setRatio(88); setAdmin(10); }} className="mt-3 rounded-md border border-border px-3 py-2 text-sm font-medium hover:bg-muted">Reset example</button>
  </section>;
}
