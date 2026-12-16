import { describe, expect, it } from "vitest";
import { materializeSymmetricEdges, recordEdges } from "./edges";
import { makeTestRecord } from "./make-test-record";

describe("materializeSymmetricEdges", () => {
  it("auto-materializes symmetric reverse alternative_to and incompatible_with edges without mutating inputs", () => {
    const linear = makeTestRecord({
      id: "tech:linear",
      name: "Linear",
      relationships: [
        {
          target_id: "tech:jira",
          relation: "alternative_to",
          conditions:
            "Choose Linear for fast startup teams; Jira for complex enterprise workflows.",
          status: "verified",
          evidence_ids: ["ev-001"],
        },
      ],
    });
    const jira = makeTestRecord({
      id: "tech:jira",
      name: "Jira",
      relationships: [],
    });
    const out = materializeSymmetricEdges([linear, jira]);
    // Originals untouched
    expect(jira.relationships).toEqual([]);
    const outJira = out.find((r) => r.id === "tech:jira")!;
    const jiraEdges = recordEdges(outJira);
    expect(jiraEdges).toHaveLength(1);
    expect(jiraEdges[0]?.target_id).toBe("tech:linear");
    expect(jiraEdges[0]?.relation).toBe("alternative_to");
    expect(jiraEdges[0]?.conditions).toContain("startup teams");
    expect(jiraEdges[0]?.evidence_ids).toEqual([]);
  });

  it("swaps version ranges on incompatible_with and does not duplicate existing edges", () => {
    const a = makeTestRecord({
      id: "tech:a",
      relationships: [
        {
          target_id: "tech:b",
          relation: "incompatible_with",
          source_version_range: ">=2.0.0",
          target_version_range: "<1.0.0",
          status: "verified",
          evidence_ids: ["ev-001"],
        },
      ],
    });
    const b = makeTestRecord({ id: "tech:b", relationships: [] });
    const once = materializeSymmetricEdges([a, b]);
    const twice = materializeSymmetricEdges(once);
    const bEdges = recordEdges(twice.find((r) => r.id === "tech:b")!);
    expect(bEdges).toHaveLength(1);
    expect(bEdges[0]?.source_version_range).toBe("<1.0.0");
    expect(bEdges[0]?.target_version_range).toBe(">=2.0.0");
  });
});
