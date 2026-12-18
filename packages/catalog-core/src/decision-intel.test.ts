import { describe, expect, it } from "vitest";
import {
  analyzeStackHealth,
  classifyMcpPrivilegeRing,
  diffStackWatchlist,
  estimateStackCost,
  formatMigrationPlaybookMarkdown,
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

  it("covers all MCP privilege rings and edge cases", () => {
    expect(
      classifyMcpPrivilegeRing(
        makeTestRecord({
          id: "mcp:explicit",
          kind: "mcp_server",
          spec: { privilege_ring: "write_workspace" },
        }),
      ),
    ).toBe("write_workspace");
    expect(
      classifyMcpPrivilegeRing(
        makeTestRecord({
          id: "mcp:host",
          kind: "mcp_server",
          spec: { blast_radius: { filesystem: "host_write" } },
        }),
      ),
    ).toBe("shell_or_secrets_exec");
    expect(
      classifyMcpPrivilegeRing(
        makeTestRecord({
          id: "mcp:ext",
          kind: "mcp_server",
          spec: { blast_radius: { external_mutations: true } },
        }),
      ),
    ).toBe("write_external_saas");
    expect(
      classifyMcpPrivilegeRing(
        makeTestRecord({
          id: "mcp:ws",
          kind: "mcp_server",
          spec: { blast_radius: { filesystem: "workspace_write" } },
        }),
      ),
    ).toBe("write_workspace");
    expect(
      classifyMcpPrivilegeRing(
        makeTestRecord({ id: "mcp:ro-local", kind: "mcp_server", spec: { read_only: true } }),
      ),
    ).toBe("read_only_local");
    expect(
      classifyMcpPrivilegeRing(
        makeTestRecord({
          id: "mcp:rw-remote",
          kind: "mcp_server",
          security: { execution_model: "remote_api" },
          spec: { read_only: false },
        }),
      ),
    ).toBe("write_external_saas");
    expect(
      classifyMcpPrivilegeRing(
        makeTestRecord({ id: "mcp:rw-local", kind: "mcp_server", spec: { read_only: false } }),
      ),
    ).toBe("write_workspace");
    expect(
      classifyMcpPrivilegeRing(makeTestRecord({ id: "mcp:unknown", kind: "mcp_server" })),
    ).toBe("unknown");
  });

  it("handles flat, usage-based, missing-pricing, and custom stages in estimateStackCost", () => {
    const flatTool = makeTestRecord({
      id: "tech:flat",
      name: "FlatTool",
      pricing: {
        model: "paid",
        status: "verified",
        summary: "$49 flat",
        billing_metric: "flat",
        tiers: [{ name: "Pro", price_usd_month: 49, summary: "$49/mo" }],
      },
    });
    const usageTool = makeTestRecord({
      id: "tech:usage",
      name: "UsageTool",
      pricing: {
        model: "usage_based",
        status: "verified",
        summary: "$20 base",
        billing_metric: "per_api_call",
        tiers: [{ name: "Base", price_usd_month: 20, summary: "$20/mo" }],
      },
    });
    const emptyTiers = makeTestRecord({
      id: "tech:enterprise-only",
      name: "EnterpriseOnly",
      pricing: { model: "paid", status: "verified", summary: "Contact sales", tiers: [] },
    });
    const noPricing = makeTestRecord({ id: "tech:noprice", name: "NoPrice" });
    delete noPricing.pricing;

    const est = estimateStackCost(
      [flatTool, usageTool, emptyTiers, noPricing],
      ["tech:flat", "tech:usage", "tech:enterprise-only", "tech:noprice"],
      { stages: [{ label: "Custom (5)", seats: 5 }] },
    );
    expect(est.stages).toHaveLength(1);
    expect(est.stages[0]?.known_monthly_min_usd).toBe(69);
    expect(est.unknown_cost_ids).toEqual(["tech:enterprise-only", "tech:noprice"]);
  });

  it("handles missing records, unknowns, vendor-gated exports, and no-importer paths in planMigration", () => {
    expect(planMigration([linear], "tech:missing", "tech:linear")).toBeNull();
    expect(planMigration([linear], "tech:linear", "tech:missing")).toBeNull();

    const closedSource = makeTestRecord({
      id: "tech:closed",
      name: "ClosedTool",
      aliases: ["legacy-tracker"],
      lock_in: { level: "high", self_service_export_without_support: false },
      relationships: [
        {
          target_id: "tech:bare",
          relation: "alternative_to",
          status: "verified",
          evidence_ids: ["ev-001"],
        },
      ],
    });
    const bareTarget = makeTestRecord({
      id: "tech:bare",
      name: "BareTarget",
      agent_access: { mcp_official: false, api_style: "rest" },
    });
    const plan = planMigration([closedSource, bareTarget], "tech:closed", "tech:bare");
    expect(plan?.has_direct_importer).toBe(false);
    expect(plan?.effort).toBe("high");
    expect(plan?.steps[1]).toContain("not yet pinned");
    expect(plan?.steps[2]).toContain("REST API");
    expect(plan?.risks.some((r) => r.includes("vendor support"))).toBe(true);
    expect(plan?.unknowns.some((u) => u.includes("Human migration/importer"))).toBe(true);
    expect(plan?.dual_write_steps).toHaveLength(4);
    expect(plan?.rollback_plan).toHaveLength(3);
    expect(plan?.export_traps.length).toBeGreaterThanOrEqual(1);
    const playbookMd = formatMigrationPlaybookMarkdown(plan!);
    expect(playbookMd).toContain("## Dual-Write Cutover Checklist");
    expect(playbookMd).toContain("## Rollback Plan");

    const noLockIn = makeTestRecord({ id: "tech:nolock", name: "NoLock" });
    delete noLockIn.lock_in;
    const plan2 = planMigration([noLockIn, bareTarget], "tech:nolock", "tech:bare");
    expect(plan2?.unknowns).toHaveLength(3);
  });

  it("handles missing targets, minimal records, advisories, bus-factor risks, and deprecated watchlist items", () => {
    expect(generateDecisionAdr([linear], { chosenId: "tech:missing", rejectedIds: [] })).toBeNull();
    expect(getStackRecipe([linear], "does-not-exist")).toBeNull();

    const minimal = makeTestRecord({
      id: "tech:minimal",
      name: "Minimal",
      evidence: [],
      agent_access: { mcp_official: false },
      links: {},
    });
    delete minimal.pricing;
    delete minimal.lock_in;
    const adr = generateDecisionAdr([minimal], {
      chosenId: "tech:minimal",
      rejectedIds: [],
      layer: "custom-layer",
      rationale: "Lightweight default.",
    });
    expect(adr?.filename).toContain("choose-minimal-over-alternatives.md");
    expect(adr?.markdown).toContain("No primary citations recorded");
    expect(adr?.markdown).toContain("- **Official MCP:** no");

    const risky = makeTestRecord({
      id: "tech:risky",
      name: "RiskyTool",
      software_status: { state: "deprecated" },
      license: {
        spdx: "BSL-1.1",
        status: "verified",
        evidence_ids: ["ev-001"],
        license_history: [
          {
            date: "2024-01-01",
            from_spdx: "Apache-2.0",
            to_spdx: "BSL-1.1",
            evidence_id: "ev-001",
          },
        ],
      },
      ecosystem_health: {
        ownership_transfer_flag: true,
        maintainer_bus_factor: "single_maintainer",
      },
      security: {
        advisories: [{ id: "CVE-2026-0001", severity: "critical", cvss_score: 9.8 }],
      },
    });
    delete risky.maintainer;
    delete risky.lock_in;

    const health = analyzeStackHealth([risky], ["tech:risky", "tech:absent"]);
    expect(health.healthy).toBe(false);
    expect(health.missing_ids).toEqual(["tech:absent"]);
    expect(health.advisory_findings[0]?.max_cvss).toBe(9.8);
    expect(health.relicense_or_transfer_risks[0]?.reasons).toHaveLength(3);
    expect(health.vendor_concentration[0]?.maintainer).toBe("Unknown");

    const events = diffStackWatchlist([risky], {
      "tech:absent": { version: "1.0.0" },
      "tech:risky": { advisory_ids: [] },
    });
    expect(events.map((e) => e.event)).toContain("record_deprecated");
    expect(events.map((e) => e.event)).toContain("new_advisory");

    const md = formatStackMarkdown([minimal, risky], ["tech:minimal", "tech:risky"], {
      title: "Audit Stack",
      installedVersions: { "tech:minimal": "1.2.3" },
    });
    expect(md).toContain("# Audit Stack");
    expect(md).toContain("| 1.2.3 |");
    expect(md).toContain("| no |");
    expect(md).toContain("| unknown |");
  });
});
