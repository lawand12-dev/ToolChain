import { describe, expect, it } from "vitest";
import { makeTestRecord } from "./make-test-record.js";
import {
  isPersonaView,
  PERSONA_VIEWS,
  personaCompareDimensions,
  sliceResourceView,
} from "./views.js";

describe("persona views (RFC 0004)", () => {
  const sample = makeTestRecord({
    id: "tech:sample-saas",
    schema_version: "2.2.0",
    delivery_model: "closed_source_saas",
    kind: "cloud_service",
    name: "Sample SaaS",
    summary: "Managed billing and invoicing platform for B2B startups.",
    primary_category: "commerce-finance-compliance",
    subcategory: "payments",
    license: { spdx: "Proprietary", status: "verified", evidence_ids: ["ev-001"] },
    pricing: {
      model: "usage_based",
      status: "verified",
      summary: "2.9% + 30c per transaction.",
      billing_metric: "per_api_call",
      pricing_traps: ["sso_tax", "auto_renewal_trap"],
      cost_checkpoints: {
        mvp_usd_month: 0,
        startup_usd_month: 350,
        enterprise_usd_month: 3000,
      },
    },
    fit: {
      use_when: [{ statement: "Need fast global card checkout.", evidence_ids: ["ev-001"] }],
      avoid_when: [{ statement: "Operating in restricted countries.", evidence_ids: ["ev-001"] }],
      tradeoffs: [
        { statement: "High switching cost once subscriptions live.", evidence_ids: ["ev-001"] },
      ],
      runtime_constraints: [
        {
          runtime: "cloudflare-workers",
          status: "supported",
          note: "Works over fetch HTTP client.",
          evidence_id: "ev-001",
        },
      ],
    },
    agent_access: {
      api_style: "rest",
      mcp_official: true,
      mcp_server_id: "mcp:sample-saas",
      sdk_languages: ["TypeScript", "Python"],
    },
    ai_coding_fit: {
      api_stability: "high",
      type_feedback_loop: "static_typed",
      docs_for_agents: "mcp_and_llmstxt",
      llm_hallucination_traps: ["Do not use deprecated Charges API for new integrations"],
    },
    human_fit: {
      team_sizes: ["startup_2_20", "growth_20_200"],
      talent_pool_liquidity: "mainstream",
      geo_availability: "regional",
      restricted_regions: ["Unsupported country X"],
    },
    operations: {
      uptime_sla_percent: 99.99,
      compliance_certifications: ["soc2_type2", "pci_dss"],
      soc2_scope: "Payment API and Dashboard",
      soc2_period_end: "2026-09-30",
      zero_data_retention: true,
      ai_training_opt_out: "default_off",
    },
    security: {
      execution_model: "remote_api",
      permissions_required: ["api_key"],
      advisories: [],
      mcp_blast_radius: {
        access_level: "write",
        local_fs_access: false,
        local_shell_access: false,
        auth_model: "oauth",
      },
    },
    decision_events: [
      {
        date: "2026-05-01",
        kind: "pricing_change",
        summary: "Added 0.5% billing fee on automated invoicing.",
        evidence_id: "ev-001",
      },
    ],
    known_regrets: [
      {
        summary: "Dispute evidence webhook retries need explicit idempotency.",
        version_scope: "2026-01",
        source_url: "https://github.com/example/sdk/issues/99",
        observed_at: "2026-10-01",
      },
    ],
    unknowns: ["Enterprise custom volume floor undisclosed."],
  });

  it("validates supported persona views and returns curated comparison dimensions", () => {
    expect(PERSONA_VIEWS).toEqual([
      "compact",
      "founder",
      "principal_engineer",
      "coding_agent",
      "security_dd",
      "full",
    ]);
    for (const view of PERSONA_VIEWS) {
      expect(isPersonaView(view)).toBe(true);
      expect(personaCompareDimensions(view).length).toBeGreaterThanOrEqual(5);
    }
    expect(isPersonaView("bogus")).toBe(false);
  });

  it("slices founder view with cost checkpoints, reversibility escape hatch, geo limits, and events", () => {
    const view = sliceResourceView(sample, "founder");
    expect(view["delivery_model"]).toBe("closed_source_saas");
    expect((view["economics"] as Record<string, unknown>)["cost_checkpoints"]).toEqual({
      mvp_usd_month: 0,
      startup_usd_month: 350,
      enterprise_usd_month: 3000,
    });
    const rev = view["reversibility"] as { door: string; escape_hatch: string };
    expect(rev.door).toBe("one_way");
    expect(rev.escape_hatch).toContain("BillingService");
    expect((view["stage_fit"] as Record<string, unknown>)["geo_availability"]).toBe("regional");
    expect(view["decision_events"]).toHaveLength(1);
    expect(view["known_regrets"]).toBeUndefined();
  });

  it("slices principal_engineer view with runtime constraints and quarantined Tier 3/4 regrets", () => {
    const view = sliceResourceView(sample, "principal_engineer");
    const fit = view["fit"] as { runtime_constraints: unknown[] };
    expect(fit.runtime_constraints).toHaveLength(1);
    const regrets = view["known_regrets"] as Array<{ quarantine_tier: string }>;
    expect(regrets).toHaveLength(1);
    expect(regrets[0]?.quarantine_tier).toBe("tier3_tier4_field_note");
  });

  it("slices coding_agent and security_dd views without irrelevant bloat", () => {
    const coding = sliceResourceView(sample, "coding_agent");
    expect(
      (coding["ai_coding_fit"] as { llm_hallucination_traps: string[] }).llm_hallucination_traps,
    ).toHaveLength(1);
    expect(coding["economics"]).toBeUndefined();

    const sec = sliceResourceView(sample, "security_dd");
    const ops = sec["operations"] as Record<string, unknown>;
    expect(ops["soc2_scope"]).toBe("Payment API and Dashboard");
    expect(ops["zero_data_retention"]).toBe(true);
    expect((sec["security"] as Record<string, unknown>)["mcp_blast_radius"]).toEqual({
      access_level: "write",
      local_fs_access: false,
      local_shell_access: false,
      auth_model: "oauth",
    });

    const compact = sliceResourceView(sample, "compact");
    expect(compact["reversibility_door"]).toBe("one_way");
    expect(compact["unknowns_count"]).toBe(1);
  });
});
