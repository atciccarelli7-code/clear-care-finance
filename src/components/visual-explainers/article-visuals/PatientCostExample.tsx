import { useEffect, useId, useRef, useState } from "react";
import { adjudicateHospitalBill, dollarsToCents, formatBillMoney, presetInput } from "@/lib/hospitalBillEngine";
import { trackSiteEvent } from "@/lib/analytics";

const fields = [
  { key: "billed", label: "Billed charge", initial: 6000, max: 1000000 },
  { key: "allowed", label: "Allowed amount", initial: 2500, max: 1000000 },
  { key: "deductible", label: "Annual deductible", initial: 2000, max: 1000000 },
  { key: "deductibleUsed", label: "Counted toward deductible", initial: 1200, max: 1000000 },
  { key: "limit", label: "Annual out-of-pocket limit", initial: 5000, max: 1000000 },
  { key: "limitUsed", label: "Counted toward out-of-pocket limit", initial: 1800, max: 1000000 },
  { key: "copay", label: "Copay for this claim", initial: 0, max: 1000000 },
  { key: "coinsurance", label: "Coinsurance (%)", initial: 20, max: 100 },
] as const;
type Field = (typeof fields)[number]["key"];
const defaults = Object.fromEntries(fields.map(field => [field.key, String(field.initial)])) as Record<Field, string>;

function Accumulator({ label, used, limit }: { label: string; used: number; limit: number }) {
  return <div className="cfv-accumulator">
    <strong>{label}</strong>
    <div className="cfv-meter" aria-hidden="true"><span style={{ width: `${limit === 0 ? 100 : 100 * used / limit}%` }} /></div>
    <p>{formatBillMoney(used)} of {formatBillMoney(limit)} counted</p>
    <p><strong>{formatBillMoney(limit - used)} left</strong></p>
  </div>;
}

export function PatientCostExample() {
  const [interactive, setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);
  const [values, setValues] = useState(defaults);
  const [family, setFamily] = useState<"embedded" | "aggregate">("embedded");
  const recorded = useRef(false);
  const helpId = useId();
  const numeric = Object.fromEntries(fields.map(field => [field.key, Number(values[field.key])])) as Record<Field, number>;
  const invalid = fields.some(({ key, max }) => values[key].trim() === "" || !Number.isInteger(numeric[key]) || numeric[key] < 0 || numeric[key] > max);
  const cents = (key: Exclude<Field, "coinsurance">) => dollarsToCents(numeric[key]);
  let error = "";
  if (invalid) error = "Enter whole dollar amounts from $0 to $1,000,000 and a whole coinsurance percentage from 0 to 100.";
  else if (numeric.allowed > numeric.billed) error = "The allowed amount must be at or below the billed charge in this example.";
  else if (numeric.deductibleUsed > numeric.deductible || numeric.limitUsed > numeric.limit) error = "An amount already counted can’t exceed its corresponding limit.";
  else if (numeric.deductibleUsed > numeric.limitUsed) error = "This example counts deductible spending toward the same out-of-pocket limit. Enter an out-of-pocket amount at least as large as the deductible amount counted.";
  const result = error ? undefined : adjudicateHospitalBill({
    ...presetInput("ppo", cents("billed")),
    allowedCents: cents("allowed"),
    deductibleCents: cents("deductible"),
    deductibleSatisfiedCents: cents("deductibleUsed"),
    oopMaxCents: cents("limit"),
    oopSpentCents: cents("limitUsed"),
    admissionCopayCents: cents("copay"),
    coinsurancePercent: numeric.coinsurance,
  });
  const ledger = result?.ledger;

  function recordInteraction() {
    if (!recorded.current) recorded.current = trackSiteEvent("editorial_visual_interaction", { visual_id: "bill-to-payment" });
  }

  return <div className="cfv-cost-example">
    <p id={helpId}>These fictional plan totals are measured before this claim. Try changing one number at a time.</p>
    {ledger && <div className="cfv-accumulators">
      <Accumulator label="Deductible" used={cents("deductibleUsed")} limit={cents("deductible")} />
      <Accumulator label="Qualifying out-of-pocket spending" used={cents("limitUsed")} limit={cents("limit")} />
    </div>}
    <div>
      {ledger ? <div className="cfv-bill">
        <div className="cfv-bill-top"><span>Hospital billed</span><strong>{formatBillMoney(ledger.charges)}</strong></div>
        {ledger.charges > 0 && <div className="cfv-bill-rule" aria-hidden="true">
          <span style={{ width: `${100 * ledger.allowed / ledger.charges}%` }} /><span style={{ width: `${100 * ledger.contractualAdjustment / ledger.charges}%` }} />
        </div>}
        <div className="cfv-bill-top"><span>Contract adjustment</span><strong>{formatBillMoney(ledger.contractualAdjustment)}</strong></div>
        <div className="cfv-allowed">
          <div className="cfv-bill-top"><span>Allowed amount</span><strong>{formatBillMoney(ledger.allowed)}</strong></div>
          {ledger.allowed > 0 && <div className="cfv-bill-rule cfv-bill-split" aria-hidden="true">
            <span style={{ width: `${100 * ledger.patientResponsibility / ledger.allowed}%` }} /><span style={{ width: `${100 * ledger.primaryPayment / ledger.allowed}%` }} />
          </div>}
          <dl className="cfv-legend">
            <div><dt>Your share</dt><dd><strong>{formatBillMoney(ledger.patientResponsibility)}</strong>
              <span>{formatBillMoney(ledger.deductible)} deductible + {formatBillMoney(ledger.copay)} copay + {formatBillMoney(ledger.coinsurance)} coinsurance</span>
            </dd></div>
            <div><dt>Plan pays</dt><dd><strong>{formatBillMoney(ledger.primaryPayment)}</strong></dd></div>
          </dl>
          <p className="cfv-result-note">{formatBillMoney(result.remainingOopCents ?? 0)} left before reaching the qualifying out-of-pocket limit after this claim.</p>
        </div>
      </div> : <p className="cfv-check">{error || "This combination is outside the example’s rules."}</p>}
    </div>
    {interactive && <details className="cfv-disclosure" onToggle={event => { if (event.currentTarget.open) recordInteraction(); }}>
      <summary>Change the example amounts</summary>
      <div className="cfv-controls" aria-describedby={helpId}>
        {fields.map(({ key, label, max }) => <label key={key}>
          {label}{key === "coinsurance" ? "" : " ($)"}
          <input type="number" min={0} max={max} step={1} inputMode="numeric" value={values[key]}
            onChange={event => setValues(previous => ({ ...previous, [key]: event.target.value }))} />
        </label>)}
      </div>
      <p className="cfv-result-note" aria-live="polite" aria-atomic="true">{ledger ? <>Your share is <strong>{formatBillMoney(ledger.patientResponsibility)}</strong>. The plan pays {formatBillMoney(ledger.primaryPayment)}.</> : error}</p>
      <button type="button" className="cfv-reset" onClick={() => setValues(defaults)}>Reset the example</button>
    </details>}
    <p>A plan might charge a $25 primary care copay and a $50 specialist copay. The rules for those visits can differ from the hospital claim. After you meet your deductible, copays or coinsurance may still apply.</p>
    <details className="cfv-disclosure" onToggle={event => { if (event.currentTarget.open) recordInteraction(); }}>
      <summary>How a family deductible works</summary>
      <p>Suppose one family member has $1,200 credited and other members have $1,300 credited. The family has $2,500 toward its $4,000 deductible.</p>
      <label className="cfv-select">Family deductible structure
        <select disabled={!interactive} value={family} onChange={event => setFamily(event.target.value === "aggregate" ? "aggregate" : "embedded")}>
          <option value="embedded">Embedded individual deductible</option>
          <option value="aggregate">Aggregate family deductible</option>
        </select>
      </label>
      <p aria-live="polite">{family === "embedded"
        ? "$800 left for that person under a $2,000 individual deductible. The family has $1,500 left, and reaching either deductible can open post-deductible benefits for that person."
        : "$1,500 left on the shared family deductible before benefits subject to that deductible start for the family. There’s no separate individual deductible in this example."}</p>
      <p>Track individual and family out-of-pocket limits separately from deductibles. Covered essential health benefits in non-grandfathered plans are subject to a per-person federal cost-sharing limit even with family coverage. Check the plan’s own limits and benefit rules.</p>
    </details>
  </div>;
}
