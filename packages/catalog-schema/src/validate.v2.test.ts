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
