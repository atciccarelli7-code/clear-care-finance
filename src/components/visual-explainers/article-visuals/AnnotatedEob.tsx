import { trackSiteEvent } from "@/lib/analytics";
import { useRef } from "react";

const fields = [
  { label: "Amount billed · $1,000", text: "The provider submitted $800 for a covered service and $200 for a separate service the example plan excludes." },
  { label: "Contractual adjustment · $400", text: "The network agreement reduces the covered service’s $800 charge by $400. The provider writes off this difference." },
  { label: "Allowed amount · $400", text: "The plan and patient split this amount for the covered service." },
  { label: "Deductible · $100", text: "The first $100 of the covered amount goes toward the patient’s remaining deductible." },
  { label: "Copay · $25", text: "The example uses a fixed copay after the deductible. Some plans apply copays differently or do not combine them with coinsurance for the same service." },
  { label: "Coinsurance · $55", text: "In this example the patient pays 20% of the $275 left after the deductible and copay." },
  { label: "Insurance payment · $220", text: "The plan pays the rest of the $400 covered amount after $180 in patient cost sharing." },
  { label: "Noncovered charge · $200", text: "The example assumes the provider can bill this separate excluded service to the patient. In real claims, check the reason code, plan terms and any applicable protections before assuming it is billable." },
  { label: "Patient responsibility · $380", text: "The $180 covered cost share plus the $200 separately billable charge. The example assumes the covered cost sharing is below the remaining out-of-pocket limit." },
] as const;

export function AnnotatedEob() {
  const recorded = useRef(false);
  return <div className="cfv-annotation">
    <h3>Open the fields on a fictional EOB</h3>
    <p>This claim summary comes from the example health plan. The provider sends a separate bill.</p>
    <div className="cfv-eob-fields">
      {fields.map(({ label, text }) => <details key={label} className="cfv-disclosure" onToggle={event => {
        if (event.currentTarget.open && !recorded.current) recorded.current = trackSiteEvent("editorial_visual_interaction", { visual_id: "eob-match" });
      }}>
        <summary>{label}</summary>
        <p>{text}</p>
      </details>)}
    </div>
    <p><strong>Match it to the bill.</strong> If the latest EOB shows $380 and you already paid $25, a $355 bill for the same claim adds up. If the bill still shows $380, ask billing whether the credit posted. If the EOB itself looks wrong, ask the plan for the reason code and the correction or appeal deadline.</p>
  </div>;
}
