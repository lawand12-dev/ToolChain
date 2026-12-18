import { describe, expect, it } from "vitest";
import type { ResourceV2 } from "./types";
import {
  normalizeV2Record,
  validateCollection,
  validateRedirects,
  validateResource,
  validateResourceV2,
  validateTaxonomy,
} from "./validate";

const validV2Mcp: ResourceV2 = {
  schema_version: "2.0.0",
  id: "mcp:example-docs",
  record_revision: 1,
  kind: "mcp_server",
  name: "Example Docs MCP",
  summary: "Read-only MCP server for verifying versioned documentation retrieval in tests.",
  primary_category: "agent-ecosystem",
  subcategory: "mcp-servers",
  tags: ["mcp", "read-only"],
  links: { official_site: "https://example.org" },
  license: { spdx: "MIT", status: "verified", evidence_ids: ["ev-001"] },
  software_status: { state: "active", replaced_by: null, note: null },
  verification: { status: "verified", last_verified_at: "2026-12-01", review_interval_days: 90 },
  versions: { scheme: "semver", latest_stable: "1.0.0", lts: null, tracked_majors: [] },
  fit: {
    use_when: [{ statement: "Need read-only docs retrieval via MCP.", evidence_ids: ["ev-001"] }],
    avoid_when: [{ statement: "Need offline air-gapped operation.", evidence_ids: ["ev-001"] }],
  },
  evidence: [
    {
      id: "ev-001",
      claim: "Official docs confirm read-only stdio transport.",
      source_url: "https://example.org/docs",
      source_tier: "tier1_official_primary",
      version_scope: "1.0.0",
      observed_at: "2026-12-01",
    },
  ],
  unknowns: ["Rate limits are unverified."],
  spec: {
    transports: ["stdio"],
    read_only: true,
    auth_methods: ["none"],
    capabilities: ["tools"],
    blast_radius: { filesystem: "none", network: "allowlisted_api", external_mutations: false },
  },
};

describe("v2.0.0 schema validation", () => {
  it("validates a complete v2.0.0 mcp_server record including kind spec", () => {
    const res = validateResource(validV2Mcp);
    expect(res.valid).toBe(true);
    expect(res.errors).toEqual([]);
  });

  it("accepts tracked-major status unknown and rejects deprecated", () => {
    const withUnknown = {
      ...validV2Mcp,
      versions: {
        scheme: "semver",
        latest_stable: "2.0.0",
        tracked_majors: [
          { major: "1", status: "unknown", released_at: "2020-01-01" },
          { major: "2", status: "current", released_at: "2024-01-01" },
        ],
      },
    };
    expect(validateResourceV2(withUnknown).valid).toBe(true);
    const withDeprecated = {
      ...validV2Mcp,
      versions: {
        scheme: "semver",
        latest_stable: "2.0.0",
        tracked_majors: [{ major: "1", status: "deprecated" }],
      },
    };
    expect(validateResourceV2(withDeprecated).valid).toBe(false);
  });

  it("rejects invalid kind-specific spec fields", () => {
    const bad = {
      ...validV2Mcp,
      spec: { transports: ["stdio"], read_only: true },
    };
    const res = validateResourceV2(bad);
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.path.startsWith("/spec"))).toBe(true);
  });

  it("rejects invalid immutable ID namespace format", () => {
    const res = validateResourceV2({ ...validV2Mcp, id: "invalid_id" });
    expect(res.valid).toBe(false);
  });

  it("validates collection and redirect manifests", () => {
    const col = validateCollection({
      schema_version: "1.0.0",
      slug: "test-stack",
      title: "Test Reference Stack",
      collection_type: "reference_stack",
      summary: "Reference collection for automated schema verification.",
      maintained_by: "@maintainers",
      last_reviewed_at: "2026-12-01",
      members: [
        { id: "tech:postgresql", role: "Primary relational store." },
        { id: "tech:drizzle-orm", role: "TypeScript SQL query layer." },
      ],
    });
    expect(col.valid).toBe(true);

    const red = validateRedirects({
      schema_version: "1.0.0",
      redirects: [
        {
          type: "id_alias",
          from_id: "lib-postgresql",
          to_id: "tech:postgresql",
          to_path: "knowledge/resources/data-systems/relational-databases/postgresql.md",
          moved_at: "2026-12-01",
          reason: "Migrated to v2.0.0 immutable ID.",
        },
      ],
    });
    expect(red.valid).toBe(true);
  });

  it("normalizes v2 record across lifecycle states and evidence tiers", () => {
    const norm = normalizeV2Record(validV2Mcp, {
      body: "## Overview\nExample.",
      sections: [{ name: "overview", file: "example-docs.md", body: "Example." }],
      path: "knowledge/resources/agent-ecosystem/mcp-servers/example-docs.md",
      slug: "example-docs",
    });
    expect(norm.primary_category).toBe("agent-ecosystem");
    expect(norm.subcategory).toBe("mcp-servers");
    expect(norm.categories).toContain("mcp-servers");
    expect(norm.lifecycle.status).toBe("active");
    expect(norm._path).toBe("knowledge/resources/agent-ecosystem/mcp-servers/example-docs.md");

    const stale = normalizeV2Record(
      {
        ...validV2Mcp,
        verification: { ...validV2Mcp.verification, status: "stale" },
        evidence: [
          { ...validV2Mcp.evidence[0]!, source_tier: "tier2_registry_advisory" },
          {
            ...validV2Mcp.evidence[0]!,
            id: "ev-002",
            source_tier: "tier3_independent_audit",
            version_scope: null,
          },
          {
            ...validV2Mcp.evidence[0]!,
            id: "ev-003",
            source_tier: "tier4_community_unverified",
            version_scope: null,
          },
        ],
      },
      { body: "", sections: [], path: "p", slug: "s" },
    );
    expect(stale.lifecycle.status).toBe("stale");
    expect(stale.evidence[0]?.verification).toBe("verified_from_registry");
    expect(stale.evidence[1]?.verification).toBe("observed_by_automated_check");
    expect(stale.evidence[2]?.verification).toBe("community_report");

    const disputed = normalizeV2Record(
      { ...validV2Mcp, verification: { ...validV2Mcp.verification, status: "disputed" } },
      { body: "", sections: [], path: "p", slug: "s" },
    );
    expect(disputed.lifecycle.status).toBe("disputed");

    const deprecated = normalizeV2Record(
      { ...validV2Mcp, software_status: { state: "deprecated" } },
      { body: "", sections: [], path: "p", slug: "s" },
    );
    expect(deprecated.lifecycle.status).toBe("deprecated");

    const archived = normalizeV2Record(
      { ...validV2Mcp, software_status: { state: "archived" } },
      { body: "", sections: [], path: "p", slug: "s" },
    );
    expect(archived.lifecycle.status).toBe("unavailable");
  });

  it("validates taxonomy registries", () => {
    const ok = validateTaxonomy({
      schema_version: "1.0.0",
      taxonomy_version: "2.0.0",
      categories: [
        {
          slug: "foundations",
          label: "Foundations",
          description: "Languages and runtimes",
          include: "Languages",
          exclude: "Web apps",
          subcategories: [
            {
              slug: "languages",
              label: "Languages",
              description: "Programming languages",
              examples: ["rust"],
            },
          ],
        },
      ],
    });
    expect(ok.valid).toBe(true);
    expect(validateTaxonomy({ schema_version: "1.0.0" }).valid).toBe(false);
  });
});

describe("validateResourceV2 kind schema loading", () => {
  it("never throws or traverses paths for malicious kind values", () => {
    for (const kind of ["../../../outside", "../collection", "constructor"]) {
      let result: ReturnType<typeof validateResourceV2> | undefined;
      expect(() => {
        result = validateResourceV2({ ...validV2Mcp, kind, spec: { transport: "stdio" } });
      }).not.toThrow();
      expect(result).toBeDefined();
      expect(result?.errors.every((e) => !e.path.startsWith("/spec"))).toBe(true);
    }
  });
});

describe("v2.1.0 schema extensions", () => {
  it("validates and normalizes v2.1.0 records with agent_access, human_fit, ai_coding_fit, ecosystems, and MCP rug-pull metadata", () => {
    const v21: ResourceV2 = {
      ...validV2Mcp,
      schema_version: "2.1.0",
      primary_category: "product-collaboration",
      subcategory: "issue-project-tracking",
      target_ecosystems: ["polyglot"],
      runtime_targets: ["cloud-saas"],
      manifest_file: "none",
      pricing: {
        model: "freemium",
        status: "verified",
        summary: "Free tier + paid seat plans.",
        billing_metric: "per_seat",
        pricing_traps: ["sso_tax", "seat_tier_cliff"],
        scale_cost_warning: "SAML SSO requires Enterprise tier.",
      },
      lock_in: {
        level: "medium",
        export_formats: ["csv", "json"],
        bulk_export_api: true,
        self_service_export_without_support: true,
        self_hostable: false,
        self_host_complexity: "not_applicable",
        local_dev_parity: "cloud_only",
      },
      agent_access: {
        mcp_server_id: "mcp:example-docs",
        mcp_official: true,
        mcp_transports: ["streamable_http", "stdio"],
        api_style: "graphql",
        auth_methods: ["oauth2_pkce", "api_key"],
        granular_scopes: true,
        agent_capabilities: ["read", "write", "search"],
        webhooks: true,
        sandbox_mode: false,
        dry_run_supported: false,
        idempotency_keys: true,
        rate_limit_headers: true,
        human_only_gaps: ["Billing changes require browser admin"],
      },
      human_fit: {
        team_sizes: ["startup_2_20", "growth_20_200"],
        target_roles: ["engineers", "product_managers"],
        learning_curve: "low",
        setup_time: "minutes",
        workflow_style: "opinionated",
        admin_overhead: "none",
        migration_effort: "moderate",
        official_importers: ["Jira", "GitHub Issues"],
      },
      ai_coding_fit: {
        api_stability: "high",
        type_feedback_loop: "static_typed",
        docs_for_agents: "mcp_and_llmstxt",
        llm_hallucination_traps: ["Avoid legacy v1 endpoints"],
      },
      ecosystem_health: {
        maintainer_bus_factor: "foundation_or_org",
        governance_model: "commercial_saas",
        release_cadence: "weekly",
        ownership_transfer_flag: false,
      },
      operations: {
        uptime_sla_percent: 99.9,
        compliance_certifications: ["soc2_type2", "gdpr_dpa"],
        ai_training_opt_out: "default_off",
        data_residency_regions: ["US", "EU"],
        byok_supported: false,
      },
      relationships: [
        {
          target_id: "mcp:example-docs",
          relation: "controlled_by_mcp",
          status: "verified",
          evidence_ids: ["ev-001"],
        },
      ],
      spec: {
        ...(validV2Mcp.spec ?? {}),
        auth_required: true,
        auth_env_vars: ["EXAMPLE_API_KEY"],
        destructive_tools_present: false,
        health_status: "healthy",
        last_health_check_at: "2026-12-16",
        verification_method: "live_tool_call",
        approved_definition_hash: `sha256:${"a".repeat(64)}`,
        privilege_ring: "write_external_saas",
      },
    };
    const res = validateResource(v21);
    expect(res.valid).toBe(true);
    expect(res.errors).toEqual([]);

    const norm = normalizeV2Record(v21, {
      body: "## Overview\nExample.",
      sections: [{ name: "overview", file: "example.md", body: "Example." }],
      path: "knowledge/resources/product-collaboration/issue-project-tracking/example.md",
      slug: "example",
    });
    expect(norm.schema_version).toBe("2.1.0");
    expect(norm.target_ecosystems).toEqual(["polyglot"]);
    expect(norm.agent_access?.mcp_official).toBe(true);
    expect(norm.human_fit?.workflow_style).toBe("opinionated");
    expect(norm.ai_coding_fit?.api_stability).toBe("high");
    expect(norm.operations?.uptime_sla_percent).toBe(99.9);
  });
});

describe("v2.2.0 schema extensions (RFC 0004)", () => {
  it("validates and normalizes closed-source v2.2.0 fields without breaking v2.0/v2.1 records", () => {
    const v22: ResourceV2 = {
      ...validV2Mcp,
      schema_version: "2.2.0",
      delivery_model: "closed_source_saas",
      links: {
        official_site: "https://example.org",
        documentation: "https://docs.example.org",
        pricing: "https://example.org/pricing",
        status_page: "https://status.example.org",
        trust_center: "https://trust.example.org",
        terms_of_service: "https://example.org/terms",
      },
      license: { spdx: "Proprietary", status: "verified", evidence_ids: ["ev-001"] },
      pricing: {
        model: "freemium",
        status: "verified",
        summary: "Free tier + usage and enterprise tiers.",
        billing_metric: "per_seat",
        pricing_traps: ["sso_tax", "ai_addon_upsell", "per_seat_viewer_tax"],
        cost_checkpoints: {
          mvp_usd_month: 0,
          startup_usd_month: 240,
          enterprise_usd_month: 2500,
          notes: "SAML SSO unlocks at Enterprise tier.",
          evidence_ids: ["ev-001"],
        },
      },
      fit: {
        ...validV2Mcp.fit,
        runtime_constraints: [
          {
            runtime: "cloudflare-workers",
            status: "requires_adapter",
            note: "Requires HTTP fetch adapter instead of native TCP driver.",
            evidence_id: "ev-001",
          },
        ],
      },
      agent_access: {
        api_style: "rest",
        auth_methods: ["oauth2_pkce", "api_key"],
        agent_capabilities: ["read", "write"],
        sdk_languages: ["TypeScript", "Python", "Go"],
      },
      human_fit: {
        team_sizes: ["startup_2_20", "growth_20_200"],
        target_roles: ["engineers"],
        talent_pool_liquidity: "mainstream",
        geo_availability: "regional",
        restricted_regions: ["Sanctioned jurisdictions"],
      },
      operations: {
        uptime_sla_percent: 99.95,
        status_page_url: "https://status.example.org",
        trust_center_url: "https://trust.example.org",
        compliance_certifications: ["soc2_type2", "iso27001", "csa_star"],
        soc2_scope: "Core API and dashboard",
        soc2_period_end: "2026-09-30",
        subprocessors_url: "https://example.org/subprocessors",
        dpa_url: "https://example.org/dpa",
        zero_data_retention: true,
        ai_training_opt_out: "default_off",
      },
      security: {
        execution_model: "remote_api",
        permissions_required: ["api_key"],
        advisories: [],
        compliance_certifications: ["soc2_type2", "csa_caiq"],
        mcp_blast_radius: {
          access_level: "write",
          local_fs_access: false,
          local_shell_access: false,
          auth_model: "oauth",
        },
      },
      decision_events: [
        {
          date: "2026-06-01",
          kind: "pricing_change",
          summary: "Introduced per-seat AI add-on on Business tier.",
          evidence_id: "ev-001",
        },
      ],
      known_regrets: [
        {
          summary: "Webhook retry bursts require explicit idempotency keys under load.",
          version_scope: "v2",
          source_url: "https://github.com/example/sdk/issues/42",
          observed_at: "2026-11-15",
          resolved_at: null,
          resolution_url: null,
        },
      ],
      evidence: [
        {
          id: "ev-001",
          claim: "Official docs confirm API and SOC 2 Type II coverage.",
          source_url: "https://docs.example.org/security",
          source_tier: "tier1_official_primary",
          authority_type: "audited",
          version_scope: "2026",
          observed_at: "2026-12-01",
        },
      ],
    };

    const res = validateResource(v22);
    expect(res.valid).toBe(true);
    expect(res.errors).toEqual([]);

    const norm = normalizeV2Record(v22, {
      body: "## Overview\nClosed-source SaaS example.",
      sections: [{ name: "overview", file: "example.md", body: "Example." }],
      path: "knowledge/resources/commerce-finance-compliance/payments/example.md",
      slug: "example",
    });
    expect(norm.schema_version).toBe("2.2.0");
    expect(norm.delivery_model).toBe("closed_source_saas");
    expect(norm.decision_events).toHaveLength(1);
    expect(norm.known_regrets).toHaveLength(1);
    expect(norm.evidence[0]?.authority_type).toBe("audited");
    expect(norm.pricing?.cost_checkpoints?.startup_usd_month).toBe(240);
    expect(norm.security?.mcp_blast_radius?.access_level).toBe("write");
  });
});
