import type { PlaybookRecord } from "@toolchain/catalog-schema/types";
import { describe, expect, it } from "vitest";
import { contextPack } from "./context-pack";
import { makeTestRecord } from "./make-test-record";
import type { CatalogRecord } from "./types";

function record(overrides: Partial<CatalogRecord> = {}): CatalogRecord {
  return makeTestRecord({
    id: "lib:clean-tool",
    name: "Clean Tool",
    kind: "library",
    primary_category: "testing-quality",
    subcategory: "testing-frameworks",
    summary: "A clean testing framework for TypeScript projects.",
    license: { spdx: "MIT", status: "verified", evidence_ids: [] },
    external_ids: { context7_id: "/acme/clean-tool" },
    verification: {
      status: "verified",
      last_verified_at: "2099-01-01",
      review_interval_days: 90,
    },
    versions: {
      scheme: "semver",
      latest_stable: "2.1.0",
      recommended_version: "2.1.0",
      tracked_majors: [{ major: "2", status: "current" }],
    },
    unknowns: ["Pricing for Clean Tool is not recorded."],
    ...overrides,
  });
}

const playbook: PlaybookRecord = {
  schema_version: "1.0.0",
  slug: "testing-pitfalls",
  title: "Testing Pitfalls Playbook",
  domain: "quality",
  summary: "Common testing framework pitfalls in TypeScript projects.",
  symptoms: ["Flaky tests"],
  pitfalls: [
    { title: "Shared state leaks", detail: "Reset state between tests." },
    { title: "Slow setup", detail: "Reuse fixtures." },
  ],
  recommended_patterns: ["Isolate tests"],
  related_resource_ids: ["lib:clean-tool"],
  verification_checklist: ["Run the suite twice"],
  sources: [{ label: "Docs", url: "https://example.com" }],
  last_reviewed_at: "2026-12-01",
  body: "# Testing pitfalls",
  path: "knowledge/problems/testing-pitfalls.md",
};

const clean = record();
const deprecatedSibling = record({
  id: "lib:old-tool",
  name: "Old Tool",
  lifecycle: { status: "deprecated", checked_at: "2026-11-30" },
});
const records = [clean, deprecatedSibling];

describe("contextPack", () => {
  it("puts never-use first and includes sections in priority order", () => {
    const pack = contextPack({
      records,
      playbooks: [playbook],
      task: "TypeScript testing framework project",
      stackIds: ["lib:clean-tool"],
      lockPins: { "lib:clean-tool": "2.1.0" },
    });
    expect(pack.included_sections[0]).toBe("never-use");
    expect(pack.included_sections).toContain("pins");
    expect(pack.pack_markdown).toContain("Old Tool");
    expect(pack.pack_markdown).toContain("lib:clean-tool@2.1.0");
    expect(pack.pack_markdown).toContain("[query-docs /acme/clean-tool]");
    expect(pack.pack_markdown.indexOf("## Never use")).toBeLessThan(
      pack.pack_markdown.indexOf("## Pins"),
    );
    expect(pack.tokens_est).toBeLessThanOrEqual(pack.budget_tokens);
    expect(pack.selected_ids).toEqual(["lib:clean-tool"]);
    expect(pack.unknowns).toContain("Pricing for Clean Tool is not recorded.");
  });

  it("uses lock pins when given instead of selecting a stack", () => {
    const pack = contextPack({
      records,
      playbooks: [],
      task: "TypeScript testing framework project",
      lockPins: [{ id: "lib:clean-tool", pin: "2.0.5" }],
    });
    expect(pack.selected_ids).toEqual(["lib:clean-tool"]);
    expect(pack.pack_markdown).toContain("lib:clean-tool@2.0.5");
  });

  it("drops low-priority sections when the budget is tight", () => {
    const generous = contextPack({
      records,
      playbooks: [playbook],
      task: "TypeScript testing framework project",
      stackIds: ["lib:clean-tool"],
      lockPins: { "lib:clean-tool": "2.1.0" },
      budgetTokens: 1500,
    });
    const tight = contextPack({
      records,
      playbooks: [playbook],
      task: "TypeScript testing framework project",
      stackIds: ["lib:clean-tool"],
      lockPins: { "lib:clean-tool": "2.1.0" },
      budgetTokens: 20,
    });
    expect(tight.tokens_est).toBeLessThanOrEqual(20);
    expect(tight.included_sections).toEqual(["never-use"]);
    expect(tight.omitted_sections).toEqual(["pins", "compatibility", "pitfalls", "unknowns"]);
    expect(generous.included_sections.length).toBeGreaterThan(tight.included_sections.length);
    expect(tight.pack_markdown).toContain("Old Tool");
    expect(tight.pack_markdown).not.toContain("## Pins");
  });

  it("surfaces matching playbook pitfall titles in the pitfalls section", () => {
    const pack = contextPack({
      records,
      playbooks: [playbook],
      task: "TypeScript testing pitfalls",
      lockPins: ["lib:clean-tool"],
    });
    expect(pack.pack_markdown).toContain("Testing Pitfalls Playbook");
    expect(pack.pack_markdown).toContain("Shared state leaks");
  });
});
