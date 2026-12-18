import { existsSync } from "node:fs";
import { openCatalog } from "@toolchain-run/catalog-store-sqlite";
import { afterAll, describe, expect, it } from "vitest";
import { catalogMeta } from "./catalog-meta";
import { loadData } from "./http";
import { jsonSource } from "./source";
import { sqliteSource } from "./source-sqlite";
import {
  auditProjectManifestTool,
  compareResourcesTool,
  getCollectionTool,
  getCompatibilityTool,
  getPlaybookTool,
  getResource,
  getResources,
  listTaxonomyTool,
  prepareProjectBlueprintTool,
  resolveEntityTool,
  searchResources,
  selectStackTool,
} from "./tools";

// These tests compare the two real backends. CI builds the artifacts first;
// skip locally when they have not been generated yet.
const hasCatalog = existsSync("generated/catalog.sqlite") && existsSync("generated/catalog.json");

// Audit/SBOM timestamps are per-call; pin the clock so the two sequential
// parity calls cannot straddle a second boundary (flaked CI run 49003888144).
const fixedNow = () => new Date("2026-12-12T00:00:00Z");

describe.skipIf(!hasCatalog)("stdio / HTTP payload parity", () => {
  const db = openCatalog("generated/catalog.sqlite");
  const stdio = sqliteSource(db);
  const http = jsonSource(loadData());
  afterAll(() => db.db.close());

  it("computes one catalog version for both backends", () => {
    expect(catalogMeta(http).version).toBe(catalogMeta(stdio).version);
    expect(catalogMeta(http).records).toBe(catalogMeta(stdio).records);
  });

  it("lists identical taxonomy", () => {
    expect(JSON.stringify(listTaxonomyTool(http))).toBe(JSON.stringify(listTaxonomyTool(stdio)));
    expect(JSON.stringify(listTaxonomyTool(http, "data-systems"))).toBe(
      JSON.stringify(listTaxonomyTool(stdio, "data-systems")),
    );
  });

  // One test per query: all 8 in a single test measured 3.1s standalone, so
  // full-suite CPU contention pushed it past the 5s default timeout.
  it.each(["react", "postgres", "sql", "api", "llm", "go", "rag", "zzznomatch"])(
    "returns identical search payloads for %s",
    (query) => {
      const args = { query, limit: 5 };
      expect(JSON.stringify(searchResources(http, args)), query).toBe(
        JSON.stringify(searchResources(stdio, args)),
      );
    },
  );

  it("returns identical resource summaries, sections, and full records", () => {
    const ids = stdio.records.slice(0, 8).map((record) => record.id);
    for (const id of ids) {
      expect(JSON.stringify(getResource(http, id)), id).toBe(
        JSON.stringify(getResource(stdio, id)),
      );
      expect(JSON.stringify(getResource(http, id, { detail: "full" })), id).toBe(
        JSON.stringify(getResource(stdio, id, { detail: "full" })),
      );
    }
  });

  it("returns identical compatibility edges", () => {
    const ids = stdio.records
      .filter((record) => (record.relationships ?? record.profile?.compatibility ?? []).length > 0)
      .slice(0, 8)
      .map((record) => record.id);
    for (const id of ids) {
      expect(JSON.stringify(getCompatibilityTool(http, id)), id).toBe(
        JSON.stringify(getCompatibilityTool(stdio, id)),
      );
    }
  }, 15_000);

  it("returns identical comparisons, collections, playbooks, and blueprints", () => {
    const pair = stdio.records.slice(0, 2).map((record) => record.id);
    expect(JSON.stringify(compareResourcesTool(http, pair))).toBe(
      JSON.stringify(compareResourcesTool(stdio, pair)),
    );
    expect(JSON.stringify(getCollectionTool(http))).toBe(JSON.stringify(getCollectionTool(stdio)));
    const slug = stdio.collections[0]?.slug;
    if (slug) {
      expect(JSON.stringify(getCollectionTool(http, slug))).toBe(
        JSON.stringify(getCollectionTool(stdio, slug)),
      );
    }
    expect(JSON.stringify(getPlaybookTool(http))).toBe(JSON.stringify(getPlaybookTool(stdio)));
    const playbook = stdio.playbooks[0]?.slug;
    if (playbook) {
      expect(JSON.stringify(getPlaybookTool(http, { slug: playbook }))).toBe(
        JSON.stringify(getPlaybookTool(stdio, { slug: playbook })),
      );
    }
    const request = {
      description: "TypeScript testing and ORM project",
      languages: ["TypeScript"],
    };
    // `generated_at` is a per-call timestamp, not a transport difference.
    const withoutTimestamp = (value: object) => {
      const { generated_at: _ignored, ...rest } = value as { generated_at?: string };
      return JSON.stringify(rest);
    };
    expect(withoutTimestamp(prepareProjectBlueprintTool(http, request))).toBe(
      withoutTimestamp(prepareProjectBlueprintTool(stdio, request)),
    );

    expect(JSON.stringify(resolveEntityTool(http, "tanstack.com"))).toBe(
      JSON.stringify(resolveEntityTool(stdio, "tanstack.com")),
    );
    expect(JSON.stringify(resolveEntityTool(http, "postgresql.org"))).toBe(
      JSON.stringify(resolveEntityTool(stdio, "postgresql.org")),
    );
    const auditInput = [
      {
        filename: "package.json",
        content: '{"dependencies":{"drizzle-orm":"^0.45.0","vitest":"^5.1.0"}}',
      },
    ];
    expect(JSON.stringify(auditProjectManifestTool(http, auditInput, { now: fixedNow }))).toBe(
      JSON.stringify(auditProjectManifestTool(stdio, auditInput, { now: fixedNow })),
    );
    expect(
      JSON.stringify(getCompatibilityTool(http, "tech:drizzle-orm", { pathTo: "tech:postgresql" })),
    ).toBe(
      JSON.stringify(
        getCompatibilityTool(stdio, "tech:drizzle-orm", { pathTo: "tech:postgresql" }),
      ),
    );
  });

  it("keeps the newer parameters byte-identical across transports", () => {
    const ids = stdio.records.slice(0, 3).map((record) => record.id);
    const orm: string = stdio.records.find((record) => record.id === "tech:drizzle-orm")?.id ?? "";

    for (const args of [
      { query: "sql", limit: 2 },
      { query: "sql", limit: 2, offset: 2 },
      { query: "sql", limit: 2, fields: ["id", "name"] },
    ]) {
      expect(JSON.stringify(searchResources(http, args)), JSON.stringify(args)).toBe(
        JSON.stringify(searchResources(stdio, args)),
      );
    }

    expect(JSON.stringify(getResources(http, ids))).toBe(JSON.stringify(getResources(stdio, ids)));
    expect(
      JSON.stringify(
        getResources(http, ids, { includeEvidence: true, state: "s-9", detail: "sections" }),
      ),
    ).toBe(
      JSON.stringify(
        getResources(stdio, ids, { includeEvidence: true, state: "s-9", detail: "sections" }),
      ),
    );

    const section = stdio.records[0]?._sections?.[0]?.name;
    if (section) {
      expect(
        JSON.stringify(getResource(http, ids[0] as string, { detail: "section", section })),
      ).toBe(JSON.stringify(getResource(stdio, ids[0] as string, { detail: "section", section })));
    }

    expect(JSON.stringify(listTaxonomyTool(http, undefined, "full"))).toBe(
      JSON.stringify(listTaxonomyTool(stdio, undefined, "full")),
    );

    const playbook = stdio.playbooks[0]?.slug;
    if (playbook) {
      for (const detail of ["summary", "steps", "full"] as const) {
        expect(JSON.stringify(getPlaybookTool(http, { slug: playbook, detail }))).toBe(
          JSON.stringify(getPlaybookTool(stdio, { slug: playbook, detail })),
        );
      }
    }

    for (const dimensions of [undefined, ["name", "license.spdx", "pricing.model"]]) {
      expect(JSON.stringify(compareResourcesTool(http, ids.slice(0, 2), dimensions))).toBe(
        JSON.stringify(compareResourcesTool(stdio, ids.slice(0, 2), dimensions)),
      );
    }

    const stackRequest = {
      description: "TypeScript service with SQL storage and tests",
      languages: ["TypeScript"],
    };
    for (const detail of ["brief", "full"] as const) {
      expect(JSON.stringify(selectStackTool(http, stackRequest, { detail }))).toBe(
        JSON.stringify(selectStackTool(stdio, stackRequest, { detail })),
      );
    }

    expect(
      JSON.stringify(getResource(http, orm, { detail: "summary", installedVersion: "0.40.0" })),
    ).toBe(
      JSON.stringify(getResource(stdio, orm, { detail: "summary", installedVersion: "0.40.0" })),
    );

    const auditInput = [{ dependencies: { "drizzle-orm": "0.40.0" }, ecosystem: "npm" as const }];
    expect(
      JSON.stringify(
        auditProjectManifestTool(http, auditInput, { only: "problems", now: fixedNow }),
      ),
    ).toBe(
      JSON.stringify(
        auditProjectManifestTool(stdio, auditInput, { only: "problems", now: fixedNow }),
      ),
    );
  });
});
