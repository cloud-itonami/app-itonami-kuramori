// Domain requests for osdk/domain-bridge.test.mts (AWAI-4489 W1). Keys mirror the EDN keys
// kuramori.governor already reads (kebab-case, `?` suffixes kept), against the deterministic
// demo floors in kuramori.store/seed-db (floor-1 clean JPN, floor-3 not actuation-authorised,
// floor-5 tiny battery, floor-2 unknown jurisdiction).
import type { ActionApiName } from "./constants.mts";

const FULL_CHECKLIST = ["risk-assessment", "protective-stop-verification", "operator-competency"];
const CITES = ["https://elaws.e-gov.go.jp/document?lawid=347M50002000032"];

function proposal(value: Record<string, unknown>, extra: Record<string, unknown> = {}) {
  return { summary: "osdk", rationale: "osdk", cites: CITES, confidence: 0.9, value, ...extra };
}

const cleanDispatch = {
  subject: "floor-1",
  "assessment-checklist": FULL_CHECKLIST,
  proposal: proposal({ legs: [{ zone: "z-pick", "shared?": true, "commanded-vmax": 1.2 }], "total-distance-m": 40 }),
};

const cleanPutaway = {
  subject: "floor-1",
  "assessment-checklist": FULL_CHECKLIST,
  proposal: proposal({
    placements: [{ sku: { id: "sku-1", "weight-kg": 12, temp: "ambient" }, slot: { id: "A-01", "max-kg": 50, temps: ["ambient"] } }],
  }),
};

export const DOMAIN_PERMIT_CASES: Partial<Record<ActionApiName, unknown>> = {
  "dispatch-transport-order": cleanDispatch,
  "initiate-putaway": cleanPutaway,
  "reassign-slotting": { subject: "floor-1", proposal: proposal({ slots: ["A-01"] }) },
  "record-governor-refusal": { op: "fleet/dispatch", subject: "floor-3", "assessment-checklist": FULL_CHECKLIST, proposal: cleanDispatch.proposal },
  "transition-social-state": { subject: "floor-1 throughput", sources: ["https://a.example/1", "https://a.example/2"], requested_status: "dry-run" },
};

export const DOMAIN_DENY_CASES: Partial<Record<ActionApiName, ReadonlyArray<{ rule: string; request: unknown }>>> = {
  "dispatch-transport-order": [
    {
      rule: "shared-zone-speed",
      request: { ...cleanDispatch, proposal: proposal({ legs: [{ zone: "z-pick", "shared?": true, "commanded-vmax": 3.0 }], "total-distance-m": 40 }) },
    },
    { rule: "battery-reserve", request: { ...cleanDispatch, subject: "floor-5" } },
    { rule: "actuation-not-authorised", request: { ...cleanDispatch, subject: "floor-3" } },
    {
      rule: "segment-conflict",
      request: {
        ...cleanDispatch,
        proposal: proposal({
          "total-distance-m": 40,
          reservations: [
            { segment: "s1", "vehicle-id": "amr-1", "t-in": 0, "t-out": 10 },
            { segment: "s1", "vehicle-id": "amr-2", "t-in": 5, "t-out": 15 },
          ],
        }),
      },
    },
  ],
  "initiate-putaway": [
    {
      rule: "putaway-infeasible",
      request: {
        ...cleanPutaway,
        proposal: proposal({
          placements: [{ sku: { id: "sku-2", "weight-kg": 12, temp: "reefer" }, slot: { id: "A-02", "max-kg": 50, temps: ["ambient"] } }],
        }),
      },
    },
    { rule: "evidence-incomplete", request: { ...cleanPutaway, "assessment-checklist": ["risk-assessment"] } },
  ],
  "reassign-slotting": [
    { rule: "no-spec-basis", request: { subject: "floor-2", proposal: proposal({ slots: ["A-01"] }) } },
    { rule: "worker-surveillance", request: { subject: "floor-1", proposal: proposal({ "picker-pace": { "w-1": 120 } }) } },
  ],
  "record-governor-refusal": [
    { rule: "no-governor-refusal", request: { op: "fleet/dispatch", ...cleanDispatch } },
    { rule: "unknown-op", request: { op: "fleet/teleport", subject: "floor-1", proposal: cleanDispatch.proposal } },
  ],
  "transition-social-state": [
    { rule: "social-post-refused", request: { subject: "x", sources: ["https://a.example/1", "https://a.example/2"], requested_status: "published" } },
    { rule: "social-post-refused", request: { subject: "x", sources: ["https://a.example/1"], requested_status: "dry-run" } },
  ],
};

/** Requests the real governor routes to human sign-off (escalate, never auto-permit). */
export const DOMAIN_ESCALATE_CASES: Partial<Record<ActionApiName, unknown>> = {
  // Actuation is always a human call: kuramori.governor marks :fleet/dispatch high-stakes.
  "dispatch-transport-order": cleanDispatch,
  "initiate-putaway": cleanPutaway,
};
