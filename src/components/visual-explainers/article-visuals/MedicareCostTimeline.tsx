import { useEffect, useRef, useState } from "react";
import { formatBillMoney, MEDICARE_RULES, type BillYear } from "@/lib/hospitalBillEngine";
import { trackSiteEvent } from "@/lib/analytics";

export function MedicareCostTimeline() {
  // Prerendered controls must not accept changes before React can recalculate.
  const [interactive, setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);
  const [year, setYear] = useState<BillYear>(2026);
  const [days, setDays] = useState("30");
  const recorded = useRef(false);
  const rules = MEDICARE_RULES[year];
  const dayCount = Number(days);
  const valid = days.trim() !== "" && Number.isInteger(dayCount) && dayCount >= 0 && dayCount <= 120;
  const snfCoinsurance = Math.max(0, Math.min(dayCount, 100) - 20) * rules.snfDay21To100Cents;
  function recordInteraction() {
    if (!recorded.current) recorded.current = trackSiteEvent("editorial_visual_interaction", { visual_id: "medicare-snf" });
  }
  return <div className="cfv-annotation">
    <h3>When Original Medicare costs change</h3>
    <div className="cfv-cost-timeline">
      <label className="cfv-select">Calendar year
        <select disabled={!interactive} value={year} onChange={event => {
          setYear(event.target.value === "2027" ? 2027 : 2026);
          recordInteraction();
        }}>
          <option value="2026">2026</option>
          <option value="2027">2027</option>
        </select>
      </label>
      <p>A benefit period starts with an inpatient hospital or skilled nursing facility admission and ends after 60 consecutive days without inpatient hospital care or skilled SNF care. A new period can trigger another Part A deductible.</p>
      <dl className="cfv-cost-tiers">
        <div><dt>Hospital days 1–60</dt><dd>{formatBillMoney(rules.partADeductibleCents)} deductible per benefit period, then $0 daily Part A coinsurance through day 60.</dd></div>
        <div><dt>Hospital days 61–90</dt><dd>{formatBillMoney(rules.day61To90Cents)} per covered day.</dd></div>
        <div><dt>Hospital day 91 onward</dt><dd>{formatBillMoney(rules.reserveDayCents)} per available lifetime reserve day, then all costs. Medicare provides up to 60 reserve days over a lifetime.</dd></div>
      </dl>
      <dl className="cfv-cost-tiers">
        <div><dt>Covered SNF days 1–20</dt><dd>$0 daily coinsurance. The hospital and skilled nursing day counters are separate.</dd></div>
        <div><dt>Covered SNF days 21–100</dt><dd>{formatBillMoney(rules.snfDay21To100Cents)} per day.</dd></div>
        <div><dt>After coverage ends</dt><dd>Part A SNF coverage can end before day 100 if the eligibility conditions stop being met. Long-term custodial care needs its own payment plan.</dd></div>
      </dl>
      <label className="cfv-select">Example SNF stay (days)
        <input disabled={!interactive} type="number" min={0} max={120} step={1} inputMode="numeric" value={days} onChange={event => {
          setDays(event.target.value);
          recordInteraction();
        }} />
      </label>
      <p aria-live="polite" aria-atomic="true">{valid ? <>
        <strong>{formatBillMoney(snfCoinsurance)} in {year} SNF coinsurance</strong> for {Math.min(dayCount, 100)} qualifying days.
        {dayCount > 100 && <> Days beyond this benefit period’s SNF limit: {dayCount - 100}. Their costs are outside this total.</>}
      </> : "Enter a whole number from 0 to 120 days."}</p>
      <p>The example starts with all 100 SNF days available, assumes skilled coverage continues for the days shown as qualifying, and uses one year’s rates. It excludes the hospital deductible, separate clinician bills, supplemental coverage and costs after SNF coverage ends. For a stay crossing January 1, ask which rates apply.</p>
    </div>
  </div>;
}
