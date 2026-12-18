import type { CatalogRecord, Compatibility, Evidence } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import { makeTestRecord } from "./make-test-record";
import type { PopularityCounts } from "./perfect";
import {
  buildPopularity,
  classifyRecord,
  countPerfectGaps,
  countPerfectTiers,
  inferDeliveryModel,
  isClosedSourceDelivery,
  isPerfectTier,
  PERFECT_TIERS,
  parseCliArgs,
  rankTargets,
} from "./perfect";

const tier1 = (n: number): Evidence =>
  ({
    id: `ev-${n}`,
    claim: `Claim ${n}.`,
    source_url: "https://example.com/docs",
    source_type: "official_documentation",
    scope: {},
    observed_at: "2026-12-01",
    verification: "verified_from_official_source",
    confidence: "high",
    source_tier: "tier1_official_primary",
  }) as Evidence;

const rel = (target: string): Compatibility => ({
  target_id: target,
  relation: "works_with",
  status: "verified",
  evidence_ids: [],
});

const fitStatement = { statement: "Use it.", evidence_ids: [] as string[] };

/** A record meeting every v2.1 elite criterion; tests poke one hole at a time. */
function eliteRecord(overrides: Partial<CatalogRecord> = {}): CatalogRecord {
  return makeTestRecord({
    id: "lib:elite",
    schema_version: "2.1.0",
    aliases: ["elite"],
    primary_category: "testing-quality",
    subcategory: "test",
    profile: { languages: ["TypeScript"] },
    external_ids: { npm_package: "example" },
    spec: { purpose: "testing" },
    maintainer: { name: "Example Org", type: "company" },
    license: { spdx: "MIT", status: "verified", evidence_ids: [], license_history: [] },
    versions: {
      scheme: "semver",
      latest_stable: "1.2.3",
      recommended_version: "1.2.3",
      minimum_supported: "1.0.0",
      lts: null,
      tracked_majors: [{ major: "1", status: "current" }],
    },
    software_status: { state: "active", replaced_by: null },
    pricing: {
      model: "free",
      summary: "Free.",
      status: "verified",
      billing_metric: "free",
      pricing_traps: [],
      scale_cost_warning: null,
    },
    links: {
      documentation: "https://example.com/docs",
      repository: "https://github.com/example/tool",
    },
    target_ecosystems: ["javascript-typescript"],
    runtime_targets: ["node"],
    manifest_file: "package.json",
    fit: {
      use_when: [fitStatement],
      avoid_when: [fitStatement],
      tradeoffs: [fitStatement],
    },
    relationships: [rel("lib:a"), rel("lib:b"), rel("lib:c")],
    agent_access: {
      api_style: "rest",
      auth_methods: ["api_key"],
      agent_capabilities: ["read"],
      mcp_official: false,
      mcp_server_id: null,
    },
    ai_coding_fit: {
      api_stability: "high",
      type_feedback_loop: "compile_time",
      docs_for_agents: "llmstxt_only",
      llm_hallucination_traps: [],
    },
    human_fit: {
      team_sizes: ["startup_2_20"],
      target_roles: ["engineers"],
      learning_curve: "low",
      setup_time: "minutes",
      workflow_style: "balanced",
      admin_overhead: "none",
      migration_effort: "trivial",
    },
    security: {
      execution_model: "local_code",
      openssf_scorecard: 8.5,
      permissions_required: ["filesystem"],
      advisories: [],
      compliance_certifications: [],
      ai_training_opt_out: "opt_out_available",
    },
    operations: { ai_training_opt_out: "opt_out_available" },
    lock_in: { level: "low", self_hostable: true, export_formats: ["json"] },
    ecosystem_health: {
      maintainer_bus_factor: "small_team",
      governance_model: "community",
      release_cadence: "monthly",
      ownership_transfer_flag: false,
    },
    _sections: Array.from({ length: 9 }, (_, index) => ({
      name: `Section ${index + 1}`,
      file: "test.md",
      body: "Body.",
    })),
    unknowns: [],
    evidence: [tier1(1), tier1(2), tier1(3)],
    ...overrides,
  });
}

describe("classifyRecord", () => {
  it("classifies a fully-loaded record as elite with no gaps", () => {
    const result = classifyRecord(eliteRecord());
    expect(result.tier).toBe("elite");
    expect(result.gaps).toEqual([]);
    expect(result.is_core).toBe(true);
    expect(result.is_strict).toBe(true);
    expect(result.is_elite).toBe(true);
    expect(result.is_elite_v20).toBe(true);
  });

  it("keeps a v2.0 record at strict and reports legacy v2.0 elite separately", () => {
    const result = classifyRecord(eliteRecord({ schema_version: "2.0.0" }));
    expect(result.tier).toBe("strict");
    expect(result.is_elite).toBe(false);
    expect(result.is_elite_v20).toBe(true);
    expect(result.gaps).toEqual(["schema_not_v21"]);
  });

  it.each([
    ["missing_identity_precision", { runtime_targets: [] }],
    [
      "missing_lifecycle_precision",
      {
        versions: {
          scheme: "semver",
          latest_stable: "1.2.3",
          tracked_majors: [{ major: "1", status: "current" }],
        },
      },
    ],
    [
      "missing_cost_precision",
      { pricing: { model: "free", summary: "Free.", status: "verified" } },
    ],
    ["missing_agent_access", { agent_access: undefined }],
    ["missing_ai_coding_fit", { ai_coding_fit: undefined }],
    ["missing_human_fit", { human_fit: undefined }],
    ["missing_security_lockin", { lock_in: undefined }],
    ["missing_markdown_sections", { _sections: [] }],
    ["missing_unknowns", { unknowns: undefined }],
  ] as Array<[string, Partial<CatalogRecord>]>)(
    "stops at strict when v2.1 pillar %s is missing",
    (gap, overrides) => {
      const result = classifyRecord(eliteRecord(overrides));
      expect(result.tier).toBe("strict");
      expect(result.is_elite).toBe(false);
      expect(result.is_elite_v20).toBe(true);
      expect(result.gaps).toContain(gap);
    },
  );

  it("classifies a bare record as thin and lists core gaps", () => {
    const result = classifyRecord(makeTestRecord({ id: "lib:bare" }));
    expect(result.tier).toBe("thin");
    expect(result.gaps).toContain("missing_spec");
    expect(result.gaps).toContain("missing_maintainer");
    expect(result.gaps).toContain("missing_license_spdx");
    expect(result.gaps).toContain("version_unpinned");
    expect(result.gaps).toContain("pricing_unknown");
    expect(result.gaps).toContain("no_relationships");
  });

  it("stops at strict when tracked majors are missing", () => {
    const result = classifyRecord(
      eliteRecord({ versions: { scheme: "semver", latest_stable: "1.2.3" } }),
    );
    expect(result.tier).toBe("strict");
    expect(result.gaps).toEqual(["missing_tracked_majors", "missing_lifecycle_precision"]);
  });

  it("stops at strict when relationships drop below three", () => {
    const result = classifyRecord(eliteRecord({ relationships: [rel("lib:a")] }));
    expect(result.tier).toBe("strict");
    expect(result.gaps).toEqual(["relationships_lt_3"]);
  });

  it("stops at strict when an evidence item is not tier1", () => {
    const mixed = [
      tier1(1),
      { ...tier1(2), source_tier: "tier2_registry_advisory" as const },
      tier1(3),
    ];
    const result = classifyRecord(eliteRecord({ evidence: mixed }));
    expect(result.tier).toBe("strict");
    expect(result.gaps).toEqual(["evidence_not_all_tier1"]);
  });

  it("stops at strict when evidence violates source trust rules (ST-01..ST-07)", () => {
    const denied = [
      tier1(1),
      { ...tier1(2), source_url: "https://www.ycombinator.com/companies/example" },
      tier1(3),
    ];
    const deniedRes = classifyRecord(eliteRecord({ evidence: denied }));
    expect(deniedRes.tier).toBe("strict");
    expect(deniedRes.gaps).toContain("evidence_trust_errors");

    const registryTier1 = [
      tier1(1),
      { ...tier1(2), source_url: "https://www.npmjs.com/package/example" },
      tier1(3),
    ];
    const regRes = classifyRecord(eliteRecord({ evidence: registryTier1 }));
    expect(regRes.tier).toBe("strict");
    expect(regRes.gaps).toContain("evidence_trust_errors");
  });

  it("stops at core when the docs link is missing", () => {
    const result = classifyRecord(
      eliteRecord({ links: { repository: "https://github.com/example/tool" } }),
    );
    expect(result.tier).toBe("core");
    expect(result.is_core).toBe(true);
    expect(result.is_strict).toBe(false);
    expect(result.gaps).toContain("missing_docs_link");
  });

  it("flags each missing fit section separately", () => {
    const result = classifyRecord(eliteRecord({ fit: { use_when: [fitStatement] } as never }));
    expect(result.tier).toBe("core");
    expect(result.gaps).toContain("missing_fit_avoid_when");
    expect(result.gaps).toContain("missing_fit_tradeoffs");
    expect(result.gaps).not.toContain("missing_fit_use_when");
  });

  it("requires at least three evidence items for strict", () => {
    const result = classifyRecord(eliteRecord({ evidence: [tier1(1), tier1(2)] }));
    expect(result.tier).toBe("core");
    expect(result.gaps).toContain("evidence_lt_3");
  });

  it("treats the unversioned scheme as pinned without latest_stable", () => {
    const result = classifyRecord(
      eliteRecord({
        versions: {
          scheme: "unversioned",
          latest_stable: null,
          tracked_majors: [{ major: "1", status: "current" }],
        },
      }),
    );
    expect(result.gaps).not.toContain("version_unpinned");
    expect(result.tier).toBe("elite");
  });

  it("requires tiers for paid pricing but not for free pricing", () => {
    const paidNoTiers = classifyRecord(
      eliteRecord({ pricing: { model: "paid", summary: "Paid.", status: "verified" } }),
    );
    expect(paidNoTiers.tier).toBe("thin");
    expect(paidNoTiers.gaps).toContain("pricing_missing_tiers");

    const paidWithTiers = classifyRecord(
      eliteRecord({
        pricing: {
          model: "paid",
          summary: "Paid.",
          status: "verified",
          tiers: [{ name: "Pro", summary: "Pro plan." }],
          billing_metric: "per_seat",
          pricing_traps: [],
          scale_cost_warning: null,
        },
      }),
    );
    expect(paidWithTiers.gaps).not.toContain("pricing_missing_tiers");
    expect(paidWithTiers.tier).toBe("elite");
  });

  it("is deterministic: same record gives the same classification", () => {
    const record = eliteRecord({ id: "lib:det" });
    expect(classifyRecord(record)).toEqual(classifyRecord(eliteRecord({ id: "lib:det" })));
  });

  it("classifies a complete closed-source SaaS v2.2.0 record as elite without OSS-only fields", () => {
    const saas = eliteRecord({
      id: "tech:stripe-example",
      schema_version: "2.2.0",
      delivery_model: "closed_source_saas",
      kind: "cloud_service",
      profile: { languages: [] },
      manifest_file: undefined,
      external_ids: undefined,
      links: {
        official_site: "https://example.com",
        documentation: "https://example.com/docs",
        pricing: "https://example.com/pricing",
        changelog: "https://example.com/changelog",
        status_page: "https://status.example.com",
        trust_center: "https://trust.example.com",
        terms_of_service: "https://example.com/terms",
      },
      license: {
        spdx: "Proprietary",
        status: "verified",
        evidence_ids: [],
        license_history: [],
      },
      versions: {
        scheme: "unversioned",
        latest_stable: null,
        tracked_majors: [],
      },
      pricing: {
        model: "usage_based",
        summary: "2.9% + $0.30 per card charge.",
        status: "verified",
        tiers: [{ name: "Standard", price_usd_month: 0, summary: "Pay-as-you-go." }],
        billing_metric: "per_api_call",
        pricing_traps: ["sso_tax"],
        scale_cost_warning: "Enterprise volume discounts require annual contract.",
      },
      runtime_targets: ["cloud-saas"],
      target_ecosystems: ["polyglot"],
      agent_access: {
        api_style: "rest",
        auth_methods: ["api_key"],
        agent_capabilities: ["read", "write"],
        mcp_official: false,
        mcp_server_id: null,
        sdk_languages: ["TypeScript", "Python", "Go"],
      },
      security: {
        execution_model: "remote_api",
        openssf_scorecard: null,
        permissions_required: ["api_key"],
        advisories: [],
        compliance_certifications: ["soc2_type2", "pci_dss"],
        ai_training_opt_out: "default_off",
      },
      operations: {
        uptime_sla_percent: 99.99,
        status_page_url: "https://status.example.com",
        trust_center_url: "https://trust.example.com",
        compliance_certifications: ["soc2_type2", "pci_dss"],
        ai_training_opt_out: "default_off",
      },
      lock_in: { level: "high", self_hostable: false, export_formats: ["csv", "json"] },
      ecosystem_health: {
        maintainer_bus_factor: "foundation_or_org",
        governance_model: "commercial_saas",
        release_cadence: "weekly",
        ownership_transfer_flag: false,
      },
    });

    const result = classifyRecord(saas);
    expect(result.delivery_model).toBe("closed_source_saas");
    expect(result.track).toBe("closed_source");
    expect(result.tier).toBe("elite");
    expect(result.gaps).toEqual([]);
    expect(result.is_elite).toBe(true);
    expect(result.is_elite_v21).toBe(true);
  });

  it("enforces SaaS primary links and trust/compliance posture on closed-source track", () => {
    const missingTrust = eliteRecord({
      schema_version: "2.2.0",
      delivery_model: "closed_source_saas",
      links: {
        official_site: "https://example.com",
        documentation: "https://example.com/docs",
      },
      license: { spdx: "Proprietary", status: "verified", evidence_ids: [], license_history: [] },
      security: {
        execution_model: "remote_api",
        openssf_scorecard: null,
        permissions_required: ["api_key"],
        advisories: [],
        compliance_certifications: [],
        ai_training_opt_out: "default_off",
      },
      operations: { ai_training_opt_out: "default_off" },
      ecosystem_health: {
        maintainer_bus_factor: "foundation_or_org",
        governance_model: "commercial_saas",
      },
    });
    const result = classifyRecord(missingTrust);
    expect(result.track).toBe("closed_source");
    expect(result.gaps).toContain("missing_saas_primary_links");
    expect(result.gaps).toContain("missing_security_lockin");
    expect(result.gaps).not.toContain("missing_repo_link");
  });

  it("infers delivery_model deterministically when field is omitted", () => {
    expect(inferDeliveryModel(eliteRecord())).toBe("open_source");
    expect(
      inferDeliveryModel(
        eliteRecord({
          license: { spdx: "BSL-1.1", status: "verified", evidence_ids: [] },
        }),
      ),
    ).toBe("source_available");
    expect(
      inferDeliveryModel(
        eliteRecord({
          kind: "ai_model",
          license: { spdx: "Proprietary", status: "verified", evidence_ids: [] },
          security: { execution_model: "remote_api" },
        }),
      ),
    ).toBe("managed_api");
    expect(
      inferDeliveryModel(
        eliteRecord({
          license: { spdx: "Proprietary", status: "verified", evidence_ids: [] },
          links: { official_site: "https://example.com" },
          runtime_targets: ["native-binary"],
          security: { execution_model: "local_code" },
          lock_in: { level: "medium", self_hostable: true },
        }),
      ),
    ).toBe("proprietary_binary");
    expect(isClosedSourceDelivery("closed_source_saas")).toBe(true);
    expect(isClosedSourceDelivery("open_source")).toBe(false);
    expect(isClosedSourceDelivery("source_available")).toBe(false);
  });
});

describe("buildPopularity", () => {
  it("counts distinct collections, playbooks, and eval entries per id", () => {
    const popularity = buildPopularity(
      [
        {
          members: [{ id: "lib:a" }, { id: "lib:b" }],
        },
        {
          members: [{ id: "lib:a" }, { id: "lib:a" }],
        },
      ],
      [{ related_resource_ids: ["lib:a", "lib:a"] }, { related_resource_ids: ["lib:b"] }],
      [{ expected_ids: ["lib:a", "lib:b"] }, { expected_ids: ["lib:a"] }, {}],
    );
    expect(popularity.get("lib:a")).toEqual({ collections: 2, playbooks: 1, evals: 2 });
    expect(popularity.get("lib:b")).toEqual({ collections: 1, playbooks: 1, evals: 1 });
    expect(popularity.get("lib:absent")).toBeUndefined();
  });

  it("returns an empty map for empty inputs", () => {
    expect(buildPopularity([], [], []).size).toBe(0);
  });
});

// Rank semantics (M10): priority_score desc is primary so displayed rank is
// monotonic in the score consumers sort/show; ties break by collections,
// playbooks, evals (all desc), tier ascending (thin first), then id asc.
describe("rankTargets", () => {
  const counts = (partial: Partial<PopularityCounts>): PopularityCounts => ({
    collections: 0,
    playbooks: 0,
    evals: 0,
    ...partial,
  });

  it("orders by priority_score first, then popularity components, tier, id", () => {
    const thin = makeTestRecord({ id: "lib:aaa-thin" });
    const elite = eliteRecord({ id: "lib:zzz-elite" });
    const classifications = [classifyRecord(elite), classifyRecord(thin)];
    const popularity = new Map([
      ["lib:aaa-thin", counts({ collections: 2 })],
      ["lib:zzz-elite", counts({ collections: 2, evals: 99 })],
    ]);
    const ranked = rankTargets(classifications, popularity);
    // Elite score 105 >> thin score 6: score decides before any tiebreak.
    expect(ranked.map((t) => t.id)).toEqual(["lib:zzz-elite", "lib:aaa-thin"]);
    expect(ranked.map((t) => t.priority_score)).toEqual([105, 6]);
  });

  it("puts thin before elite when popularity ties exactly", () => {
    const classifications = [
      classifyRecord(eliteRecord({ id: "lib:aaa-elite" })),
      classifyRecord(makeTestRecord({ id: "lib:zzz-thin" })),
    ];
    const popularity = new Map([
      ["lib:aaa-elite", counts({ collections: 1, playbooks: 1, evals: 1 })],
      ["lib:zzz-thin", counts({ collections: 1, playbooks: 1, evals: 1 })],
    ]);
    expect(rankTargets(classifications, popularity).map((t) => t.id)).toEqual([
      "lib:zzz-thin",
      "lib:aaa-elite",
    ]);
  });

  // Semantics changed (M10): the old lexicographic order let collections
  // dominate any eval count, so rank #1 could score below rank #99 when
  // consumers sorted by the displayed priority_score. Score is now primary.
  it("ranks by priority_score before collections, so a large eval count dominates", () => {
    const classifications = [
      classifyRecord(makeTestRecord({ id: "lib:eval-heavy" })),
      classifyRecord(makeTestRecord({ id: "lib:collection-heavy" })),
    ];
    const popularity = new Map([
      ["lib:eval-heavy", counts({ evals: 99 })],
      ["lib:collection-heavy", counts({ collections: 2 })],
    ]);
    const ranked = rankTargets(classifications, popularity);
    expect(ranked.map((t) => t.priority_score)).toEqual([99, 6]);
    expect(ranked.map((t) => t.id)).toEqual(["lib:eval-heavy", "lib:collection-heavy"]);
  });

  it("breaks score+collection ties by playbooks before id", () => {
    const classifications = [
      classifyRecord(makeTestRecord({ id: "lib:aaa-evals-only" })),
      classifyRecord(makeTestRecord({ id: "lib:zzz-playbooks" })),
    ];
    const popularity = new Map([
      ["lib:aaa-evals-only", counts({ evals: 4 })],
      ["lib:zzz-playbooks", counts({ playbooks: 2 })],
    ]);
    const ranked = rankTargets(classifications, popularity);
    expect(ranked.map((t) => t.priority_score)).toEqual([4, 4]);
    expect(ranked.map((t) => t.id)).toEqual(["lib:zzz-playbooks", "lib:aaa-evals-only"]);
  });

  it("clamps a negative limit to zero instead of slicing from the end", () => {
    const classifications = [classifyRecord(makeTestRecord({ id: "lib:a" }))];
    expect(rankTargets(classifications, new Map(), -1)).toEqual([]);
    expect(rankTargets(classifications, new Map(), -500)).toEqual([]);
  });

  it("orders by collections even when weighted scores tie", () => {
    const classifications = [
      classifyRecord(makeTestRecord({ id: "lib:aaa-evals" })),
      classifyRecord(makeTestRecord({ id: "lib:zzz-collections" })),
    ];
    const popularity = new Map([
      ["lib:aaa-evals", counts({ evals: 3 })],
      ["lib:zzz-collections", counts({ collections: 1 })],
    ]);
    const ranked = rankTargets(classifications, popularity);
    expect(ranked.map((t) => t.priority_score)).toEqual([3, 3]);
    expect(ranked.map((t) => t.id)).toEqual(["lib:zzz-collections", "lib:aaa-evals"]);
  });

  it("breaks full ties by id and respects the limit", () => {
    const classifications = [
      classifyRecord(makeTestRecord({ id: "lib:c" })),
      classifyRecord(makeTestRecord({ id: "lib:a" })),
      classifyRecord(makeTestRecord({ id: "lib:b" })),
    ];
    const ranked = rankTargets(classifications, new Map(), 2);
    expect(ranked.map((t) => t.id)).toEqual(["lib:a", "lib:b"]);
    expect(ranked.map((t) => t.rank)).toEqual([1, 2]);
  });

  it("is deterministic regardless of input order", () => {
    const records = ["lib:b", "lib:a", "lib:c"].map((id) => makeTestRecord({ id }));
    const popularity = new Map([
      ["lib:a", counts({ collections: 1 })],
      ["lib:b", counts({ collections: 1 })],
      ["lib:c", counts({ playbooks: 3 })],
    ]);
    const forward = rankTargets(records.map(classifyRecord), popularity);
    const reversed = rankTargets([...records].reverse().map(classifyRecord), popularity);
    expect(forward).toEqual(reversed);
  });

  it("scores popularity with 3/2/1 weights and carries tier and gaps", () => {
    const thin = classifyRecord(makeTestRecord({ id: "lib:scored" }));
    const [target] = rankTargets(
      [thin],
      new Map([["lib:scored", counts({ collections: 2, playbooks: 1, evals: 4 })]]),
    );
    expect(target?.priority_score).toBe(2 * 3 + 1 * 2 + 4);
    expect(target?.tier).toBe("thin");
    expect(target?.gaps).toEqual(thin.gaps);
  });
});

describe("countPerfectTiers and tier guard", () => {
  it("counts each tier and defaults missing tiers to zero", () => {
    const classifications = [
      classifyRecord(eliteRecord({ id: "lib:elite" })),
      classifyRecord(makeTestRecord({ id: "lib:thin-1" })),
      classifyRecord(makeTestRecord({ id: "lib:thin-2" })),
      classifyRecord(
        eliteRecord({ id: "lib:core", links: { repository: "https://github.com/example/tool" } }),
      ),
    ];
    expect(countPerfectTiers(classifications)).toEqual({
      thin: 2,
      core: 1,
      strict: 0,
      elite: 1,
    });
    expect(countPerfectTiers([])).toEqual({ thin: 0, core: 0, strict: 0, elite: 0 });
  });

  it("counts gaps by count desc, gap name asc, independent of record order", () => {
    const withGaps = (id: string, gaps: string[]) =>
      ({ id, tier: "thin", gaps, is_core: false, is_strict: false, is_elite: false }) as never;
    const forward = [
      withGaps("lib:a", ["b_gap", "a_gap"]),
      withGaps("lib:b", ["a_gap", "b_gap", "c_gap"]),
    ];
    const reversed = [...forward].reverse();
    const forwardCounts = countPerfectGaps(forward);
    const reversedCounts = countPerfectGaps(reversed);
    // a_gap and b_gap tie at 2: name-asc secondary sort fixes key order.
    expect(Object.keys(forwardCounts)).toEqual(["a_gap", "b_gap", "c_gap"]);
    expect(forwardCounts).toEqual({ a_gap: 2, b_gap: 2, c_gap: 1 });
    expect(Object.keys(reversedCounts)).toEqual(Object.keys(forwardCounts));
    expect(JSON.stringify(reversedCounts)).toBe(JSON.stringify(forwardCounts));
  });

  it("exposes the tier list and guards membership", () => {
    expect(PERFECT_TIERS).toEqual(["thin", "core", "strict", "elite"]);
    expect(isPerfectTier("elite")).toBe(true);
    expect(isPerfectTier("bogus")).toBe(false);
    expect(isPerfectTier(undefined)).toBe(false);
  });
});

describe("parseCliArgs", () => {
  it("parses spaced and = forms with the injected default date", () => {
    expect(parseCliArgs(["--json", "out.json"], "2026-12-13")).toEqual({
      jsonPath: "out.json",
      asOf: "2026-12-13",
    });
    expect(parseCliArgs(["--json=out.json", "--as-of", "2026-01-02"], "2026-12-13")).toEqual({
      jsonPath: "out.json",
      asOf: "2026-01-02",
    });
  });

  it("accepts a positional date like report:freshness", () => {
    expect(parseCliArgs(["2026-01-02"], "2026-12-13").asOf).toBe("2026-01-02");
  });

  it("rejects unknown flags and a missing --json value", () => {
    expect(() => parseCliArgs(["--bogus"], "2026-12-13")).toThrow(/unknown argument/);
    expect(() => parseCliArgs(["--json"], "2026-12-13")).toThrow(/--json/);
  });

  it("rejects an empty --json= path and a --json value that is another flag", () => {
    expect(() => parseCliArgs(["--json="], "2026-12-13")).toThrow(/--json/);
    expect(() => parseCliArgs(["--json", "--as-of", "2026-01-01"], "2026-12-13")).toThrow(/--json/);
    expect(() => parseCliArgs(["--as-of="], "2026-12-13")).toThrow(/--as-of/);
    expect(() => parseCliArgs(["--as-of", "--json", "out.json"], "2026-12-13")).toThrow(/--as-of/);
  });

  it("rejects impossible calendar dates in --as-of and positional forms", () => {
    expect(() => parseCliArgs(["--as-of", "2026-02-30"], "2026-12-13")).toThrow(/invalid.*date/i);
    expect(() => parseCliArgs(["--as-of=2026-13-99"], "2026-12-13")).toThrow(/invalid.*date/i);
    expect(() => parseCliArgs(["2026-02-30"], "2026-12-13")).toThrow(/invalid.*date/i);
    expect(() => parseCliArgs(["2023-02-29"], "2026-12-13")).toThrow(/invalid.*date/i);
    expect(parseCliArgs(["--as-of", "2024-02-29"], "2026-12-13").asOf).toBe("2024-02-29");
    expect(parseCliArgs(["2024-02-29"], "2026-12-13").asOf).toBe("2024-02-29");
  });
});
