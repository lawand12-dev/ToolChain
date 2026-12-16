import { describe, expect, it } from "vitest";
import {
  analyzeStackHealth,
  classifyMcpPrivilegeRing,
  diffStackWatchlist,
  estimateStackCost,
  formatStackMarkdown,
  generateDecisionAdr,
  getStackRecipe,
  listStackRecipes,
  planMigration,
} from "./decision-intel";
import { makeTestRecord } from "./make-test-record";

describe("Phase 5 decision intelligence", () => {
  const linear = makeTestRecord({
    id: "tech:linear",
    name: "Linear",
    subcategory: "issue-project-tracking",
    maintainer: { name: "Linear", type: "company" },
    license: { spdx: "Proprietary", status: "verified", evidence_ids: ["ev-001"] },
    pricing: {
      model: "freemium",
      status: "verified",
      summary: "Free + $10/seat Basic",
      billing_metric: "per_seat",
      pricing_traps: ["sso_tax"],
      scale_cost_warning: "SAML SSO requires Enterprise.",
      tiers: [
        { name: "Free", price_usd_month: 0, summary: "250 issues" },
        { name: "Basic", price_usd_month: 10, summary: "$10/user/mo" },
      ],
    },
    lock_in: {
      level: "medium",
      export_formats: ["csv", "json"],
      self_service_export_without_support: true,
    },
    agent_access: {
      mcp_server_id: "mcp:linear-mcp",
      mcp_official: true,
      api_style: "graphql",
    },
    human_fit: {
      migration_effort: "moderate",
      official_importers: ["Jira", "GitHub Issues"],
      migration_notes: "Simplify Jira custom fields into Linear labels.",
    },
    fit: {
      use_when: [{ statement: "Fast opinionated issue tracking.", evidence_ids: ["ev-001"] }],
      avoid_when: [
        { statement: "Heavy custom Jira approval workflows.", evidence_ids: ["ev-001"] },
      ],
      tradeoffs: [
        { statement: "Opinionated speed vs deep customization.", evidence_ids: ["ev-001"] },
      ],
    },
    relationships: [
      {
        target_id: "tech:jira",
        relation: "alternative_to",
        status: "verified",
        conditions: "Choose Linear for speed; Jira for complex workflows.",
        evidence_ids: ["ev-001"],
      },
    ],
  });

  const jira = makeTestRecord({
    id: "tech:jira",
    name: "Jira",
    subcategory: "issue-project-tracking",
    maintainer: { name: "Atlassian", type: "company" },
    license: { spdx: "Proprietary", status: "verified", evidence_ids: ["ev-001"] },
    lock_in: {
      level: "high",
      export_formats: ["csv", "json", "xml"],
      self_service_export_without_support: true,
      notes: "Custom workflows do not port.",
    },
  });

  const pg = makeTestRecord({
    id: "tech:postgresql",
    name: "PostgreSQL",
    subcategory: "relational-databases",
    maintainer: { name: "PostgreSQL Global Development Group", type: "foundation" },
    license: { spdx: "PostgreSQL", status: "verified", evidence_ids: ["ev-001"] },
    pricing: { model: "open_source_free", status: "verified", summary: "Open source" },
    versions: {
      scheme: "semver",
      latest_stable: "17.2",
      tracked_majors: [
        { major: "13", status: "eol" },
        { major: "17", status: "current" },
      ],
    },
    lock_in: { level: "low", export_formats: ["sql"] },
  });

  it("estimates stack TCO across Solo, Seed, and Growth stages and flags pricing traps", () => {
    const est = estimateStackCost([linear, pg], ["tech:linear", "tech:postgresql", "tech:missing"]);
    expect(est.missing_ids).toEqual(["tech:missing"]);
    expect(est.stages[0]?.known_monthly_min_usd).toBe(0);
    expect(est.stages[1]?.known_monthly_min_usd).toBe(100);
    expect(est.stages[2]?.known_monthly_min_usd).toBe(500);
    expect(est.traps_summary[0]?.traps).toContain("sso_tax");
  });

  it("builds a cross-tool migration plan with importer detection and lock-in risks", () => {
    const plan = planMigration([linear, jira], "tech:jira", "tech:linear");
    expect(plan).not.toBeNull();
    expect(plan?.has_direct_importer).toBe(true);
    expect(plan?.source_lock_in.level).toBe("high");
    expect(plan?.risks.some((r) => r.includes("high lock-in"))).toBe(true);
    expect(plan?.steps.some((s) => s.includes("mcp:linear-mcp"))).toBe(true);
  });

  it("generates a ready-to-commit Markdown ADR and matching .toolchain.json decision", () => {
    const adr = generateDecisionAdr([linear, jira], {
      chosenId: "tech:linear",
      rejectedIds: ["tech:jira"],
      date: "2026-12-16",
    });
    expect(adr).not.toBeNull();
    expect(adr?.filename).toBe("docs/adr/20261216-choose-linear-over-jira.md");
    expect(adr?.markdown).toContain("# ADR: Choose Linear over Jira");
    expect(adr?.policy_decision.chosen_id).toBe("tech:linear");
    expect(adr?.policy_decision.rejected_ids).toEqual(["tech:jira"]);
  });

  it("hydrates stage-aware stack recipes", () => {
    expect(listStackRecipes().length).toBeGreaterThanOrEqual(5);
    const recipe = getStackRecipe([linear, pg], "solo-saas-mvp");
    expect(recipe?.slug).toBe("solo-saas-mvp");
    expect(recipe?.members.some((m) => m.id === "tech:linear" && m.found)).toBe(true);
  });

  it("classifies MCP privilege rings deterministically", () => {
    const ro = makeTestRecord({
      id: "mcp:docs",
      kind: "mcp_server",
      security: { execution_model: "remote_api" },
      spec: { read_only: true },
    });
    const shell = makeTestRecord({
      id: "mcp:bash",
      kind: "mcp_server",
      security: { permissions_required: ["shell_exec"] },
      spec: { read_only: false },
    });
    expect(classifyMcpPrivilegeRing(ro)).toBe("read_only_remote");
    expect(classifyMcpPrivilegeRing(shell)).toBe("shell_or_secrets_exec");
  });

  it("analyzes stack health, vendor concentration, watchlist diffs, and exports STACK.md", () => {
    const health = analyzeStackHealth([linear, pg], ["tech:linear", "tech:postgresql"], {
      installedVersions: { "tech:postgresql": "13.9" },
    });
    expect(health.healthy).toBe(false);
    expect(health.eol_findings[0]?.id).toBe("tech:postgresql");
    expect(health.vendor_concentration).toHaveLength(2);

    const watch = diffStackWatchlist([linear, pg], {
      "tech:postgresql": { version: "13.9", license_spdx: "MIT" },
      "tech:linear": { has_official_mcp: false },
    });
    const kinds = watch.map((e) => e.event);
    expect(kinds).toContain("major_release");
    expect(kinds).toContain("new_eol_major");
    expect(kinds).toContain("license_change");
    expect(kinds).toContain("new_official_mcp");

    const md = formatStackMarkdown([linear, pg], ["tech:linear", "tech:postgresql"]);
    expect(md).toContain("| Tool | Layer | Version |");
    expect(md).toContain("**Linear** (`tech:linear`)");
    expect(md).toContain("yes (mcp:linear-mcp)");
  });
});
