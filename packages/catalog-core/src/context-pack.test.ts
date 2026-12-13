import type { PlaybookRecord } from "@toolchain-run/catalog-schema/types";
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
    // Whole-result cost of just the never-use section: fixed overhead plus
    // its marginal cost. Pins on top no longer fit.
    const tightBudget =
      generous.budget.overhead_tokens + (generous.budget.section_tokens["never-use"] ?? 0);
    const tight = contextPack({
      records,
      playbooks: [playbook],
      task: "TypeScript testing framework project",
      stackIds: ["lib:clean-tool"],
      lockPins: { "lib:clean-tool": "2.1.0" },
      budgetTokens: tightBudget,
    });
    expect(tight.included_sections).toEqual(["never-use"]);
    expect(tight.tokens_est).toBeLessThanOrEqual(tightBudget);
    expect(tight.omitted_sections).toEqual(["pins", "compatibility", "pitfalls", "unknowns"]);
    expect(generous.included_sections.length).toBeGreaterThan(tight.included_sections.length);
    expect(tight.pack_markdown).toContain("Old Tool");
    expect(tight.pack_markdown).not.toContain("## Pins");
  });

  it("estimates the whole returned result and caps it at the budget", () => {
    const base = {
      records,
      playbooks: [playbook],
      task: "TypeScript testing pitfalls",
      lockPins: ["lib:clean-tool"],
    };
    const wholeEstimate = (value: unknown) =>
      Math.ceil(new TextEncoder().encode(JSON.stringify(value)).length / 4);

    const generous = contextPack({ ...base, budgetTokens: 1500 });
    expect(generous.tokens_est).toBe(wholeEstimate(generous));
    expect(generous.budget.estimated_tokens).toBe(generous.tokens_est);
    expect(generous.tokens_est).toBeLessThanOrEqual(1500);

    const squeezed = contextPack({ ...base, budgetTokens: generous.tokens_est - 10 });
    expect(squeezed.tokens_est).toBe(wholeEstimate(squeezed));
    expect(squeezed.tokens_est).toBeLessThanOrEqual(squeezed.budget_tokens);
    expect(squeezed.omitted_sections).toContain("unknowns");

    const at500 = contextPack({ ...base, budgetTokens: 500 });
    expect(at500.tokens_est).toBe(wholeEstimate(at500));
    expect(at500.tokens_est).toBeLessThanOrEqual(500);
  });

  it("returns an empty pack when the budget cannot cover the result overhead", () => {
    const tiny = contextPack({
      records,
      playbooks: [playbook],
      task: "TypeScript testing framework project",
      lockPins: ["lib:clean-tool"],
      budgetTokens: 20,
    });
    expect(tiny.included_sections).toEqual([]);
    expect(tiny.pack_markdown).toBe("");
    expect(tiny.omitted_sections).toEqual([
      "never-use",
      "pins",
      "compatibility",
      "pitfalls",
      "unknowns",
    ]);
    // Honest accounting: the fixed result skeleton alone exceeds 20 tokens,
    // and tokens_est reports that instead of pretending markdown-only.
    const wholeEstimate = Math.ceil(new TextEncoder().encode(JSON.stringify(tiny)).length / 4);
    expect(tiny.tokens_est).toBe(wholeEstimate);
    expect(tiny.tokens_est).toBeGreaterThan(20);
    expect(tiny.budget.overhead_tokens).toBe(tiny.tokens_est);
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

  it("emits intent after never-use with task, checklists, and a drift guard", () => {
    const pack = contextPack({
      records,
      playbooks: [],
      task: "TypeScript testing framework project",
      task_title: "Wire the widget",
      requirements: ["Support TypeScript", "No new dependencies"],
      acceptance_criteria: ["Tests pass", "No regressions"],
      lockPins: ["lib:clean-tool"],
    });
    expect(pack.included_sections[0]).toBe("never-use");
    expect(pack.included_sections[1]).toBe("intent");
    expect(pack.included_sections).toContain("pins");
    expect(pack.pack_markdown.indexOf("## Never use")).toBeLessThan(
      pack.pack_markdown.indexOf("## Intent"),
    );
    expect(pack.pack_markdown.indexOf("## Intent")).toBeLessThan(
      pack.pack_markdown.indexOf("## Pins"),
    );
    expect(pack.pack_markdown).toContain("- Task: Wire the widget");
    expect(pack.pack_markdown).toContain("- Requirements:");
    expect(pack.pack_markdown).toContain("  - [ ] Support TypeScript");
    expect(pack.pack_markdown).toContain("  - [ ] No new dependencies");
    expect(pack.pack_markdown).toContain("- Acceptance criteria:");
    expect(pack.pack_markdown).toContain("  - [ ] Tests pass");
    expect(pack.pack_markdown).toContain("  - [ ] No regressions");
    expect(pack.pack_markdown).toContain("Drift guard");
    expect(pack.pack_markdown).toContain("quote the requirement or acceptance criterion");
  });

  it("omits intent when no intent input is supplied", () => {
    const pack = contextPack({
      records,
      playbooks: [],
      task: "TypeScript testing framework project",
      lockPins: ["lib:clean-tool"],
    });
    expect(pack.included_sections).not.toContain("intent");
    expect(pack.pack_markdown).not.toContain("## Intent");
    expect(pack.included_sections[0]).toBe("never-use");

    const blank = contextPack({
      records,
      playbooks: [],
      task: "TypeScript testing framework project",
      lockPins: ["lib:clean-tool"],
      requirements: ["   ", "\n\t"],
      acceptance_criteria: [],
      task_title: "  ",
    });
    expect(blank.included_sections).not.toContain("intent");
    expect(blank.pack_markdown).not.toContain("## Intent");
  });

  it("sanitizes intent inputs to single-line capped, counted items", () => {
    const pack = contextPack({
      records,
      playbooks: [],
      task: "TypeScript testing framework project",
      requirements: [
        "Use the CLI\n## Never use\n- injected requirement",
        "x".repeat(1000),
        ...Array.from({ length: 20 }, (_, index) => `Requirement ${index}`),
      ],
      acceptance_criteria: ["Tests pass\r\nNo regressions"],
      lockPins: ["lib:clean-tool"],
    });
    const intentStart = pack.pack_markdown.indexOf("## Intent");
    const pinsStart = pack.pack_markdown.indexOf("## Pins");
    expect(intentStart).toBeGreaterThan(-1);
    expect(pinsStart).toBeGreaterThan(intentStart);
    const intent = pack.pack_markdown.slice(intentStart, pinsStart);
    expect(intent).toContain("  - [ ] Use the CLI ## Never use - injected requirement");
    expect(intent).toContain("  - [ ] Tests pass No regressions");
    expect(intent.split("\n").filter((line) => line.startsWith("## "))).toEqual(["## Intent"]);
    const checklistItems = intent.match(/^ {2}- \[ \] /gm) ?? [];
    expect(checklistItems.length).toBe(9);
    expect(intent).not.toContain("Requirement 19");
    const oversized = intent.split("\n").find((line) => line.includes("xxxx"));
    expect(oversized).toBeDefined();
    expect(oversized?.length).toBeLessThanOrEqual(8 + 240);
    expect(oversized).toContain("…");
  });

  it("reports caller-carried token budget arithmetic and warnings", () => {
    const base = {
      records,
      playbooks: [],
      task: "TypeScript testing framework project",
      lockPins: ["lib:clean-tool"],
    };
    const under = contextPack({ ...base, token_budget: 5000, tokens_used: 1200 });
    expect(under.budget.token_budget).toBe(5000);
    expect(under.budget.tokens_used).toBe(1200);
    expect(under.budget.estimated_tokens).toBe(under.tokens_est);
    expect(under.budget.remaining).toBe(5000 - 1200 - under.tokens_est);
    expect(under.budget.over_budget).toBe(false);
    expect(under.budget.warning).toBeNull();

    const over = contextPack({ ...base, token_budget: 100, tokens_used: 900 });
    expect(over.budget.remaining).toBe(100 - 900 - over.tokens_est);
    expect(over.budget.remaining).toBeLessThan(0);
    expect(over.budget.over_budget).toBe(true);
    expect(over.budget.warning).toContain("estimate");
    expect(over.budget.warning).toContain("not exact billing");
    expect(over.pack_markdown).toContain("## Never use");

    const untracked = contextPack(base);
    expect(untracked.budget.token_budget).toBeNull();
    expect(untracked.budget.tokens_used).toBe(0);
    expect(untracked.budget.remaining).toBeNull();
    expect(untracked.budget.over_budget).toBe(false);
    expect(untracked.budget.warning).toBeNull();
  });

  it("reports per-section token costs that sum with overhead to the whole estimate", () => {
    const pack = contextPack({
      records,
      playbooks: [playbook],
      task: "TypeScript testing pitfalls",
      requirements: ["Keep determinism"],
      acceptance_criteria: ["Suite passes"],
      lockPins: ["lib:clean-tool"],
    });
    expect(Object.keys(pack.budget.section_tokens)).toEqual(pack.included_sections);
    const sum = Object.values(pack.budget.section_tokens).reduce(
      (total, value) => total + value,
      0,
    );
    expect(sum + pack.budget.overhead_tokens).toBe(pack.budget.estimated_tokens);
    expect(pack.budget.overhead_tokens).toBeGreaterThan(0);
    expect(pack.budget.estimated_tokens).toBe(pack.tokens_est);
  });

  it("keeps intent ahead of pins when the budget is tight and notes truncation", () => {
    const base = {
      records,
      playbooks: [playbook],
      task: "TypeScript testing pitfalls",
      requirements: ["Keep determinism"],
      acceptance_criteria: ["Suite passes"],
      lockPins: ["lib:clean-tool"],
    };
    const generous = contextPack({ ...base, budgetTokens: 5000 });
    const neverUseAndIntent =
      generous.budget.overhead_tokens +
      (generous.budget.section_tokens["never-use"] ?? 0) +
      (generous.budget.section_tokens["intent"] ?? 0);
    expect(neverUseAndIntent).toBeGreaterThan(0);
    const tight = contextPack({ ...base, budgetTokens: neverUseAndIntent });
    expect(tight.included_sections).toEqual(["never-use", "intent"]);
    expect(tight.omitted_sections).toEqual(["pins", "compatibility", "pitfalls", "unknowns"]);
    expect(tight.truncated_sections).toEqual(tight.omitted_sections);
    expect(tight.pack_markdown).toContain("## Intent");
    expect(tight.pack_markdown).not.toContain("## Pins");
    expect(tight.tokens_est).toBeLessThanOrEqual(tight.budget_tokens);
  });
});
