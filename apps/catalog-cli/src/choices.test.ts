import { describe, expect, it } from "vitest";
import { alertsFor } from "./choices";

describe("alertsFor", () => {
  it("flags changed evidence + non-active lifecycle", () => {
    const alerts = alertsFor(
      [
        {
          id: "c",
          resource_id: "r",
          project: "p",
          rationale: "",
          constraints: [],
          alternatives: [],
          saved_at: "now",
          cited_evidence_ids: ["ev-1"],
        },
      ],
      new Map([["r", ["ev-2"]]]),
      new Map([["r", "deprecated"]]),
    );
    expect(alerts.some((a) => a.kind === "evidence_changed")).toBe(true);
    expect(alerts.some((a) => a.kind === "lifecycle")).toBe(true);
  });
});
