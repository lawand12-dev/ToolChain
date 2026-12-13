import { describe, expect, it } from "vitest";
import { filterResources } from "./filter";
import { makeTestRecord } from "./make-test-record";

const openRecord = makeTestRecord({
  id: "tool-open",
  name: "Open Tool",
  categories: ["open-source", "self-hostable"],
  profile: { languages: ["TypeScript"], platforms: ["linux"] },
  license: { spdx: "MIT", status: "verified", evidence_ids: [] },
});

const proprietaryRecord = makeTestRecord({
  id: "tool-proprietary",
  name: "Proprietary Tool",
  categories: ["developer-tool"],
  profile: { languages: ["Go"], platforms: ["macos"] },
  license: { spdx: "Proprietary", status: "verified", evidence_ids: [] },
});

const unknownLicenseRecord = makeTestRecord({
  id: "tool-unknown-license",
  name: "Unknown License Tool",
  categories: ["developer-tool"],
  profile: {},
  license: { spdx: "MIT", status: "unknown", evidence_ids: [] },
});

const noLicenseRecord = makeTestRecord({
  id: "tool-no-license",
  name: "No License Tool",
  categories: ["developer-tool"],
  profile: {},
});

const deprecatedRecord = makeTestRecord({
  id: "tool-deprecated",
  name: "Deprecated Tool",
  categories: ["developer-tool"],
  profile: {},
  lifecycle: { status: "deprecated", checked_at: "2026-11-30" },
});

const records = [
  openRecord,
  proprietaryRecord,
  unknownLicenseRecord,
  noLicenseRecord,
  deprecatedRecord,
];

describe("filterResources", () => {
  it("ignores empty filter arrays", () => {
    expect(filterResources(records, { kind: [], categories: [], lifecycle: [] })).toHaveLength(
      records.length,
    );
  });

  it("filters by platform case-insensitively", () => {
    expect(filterResources(records, { platform: "LINUX" }).map((r) => r.id)).toEqual(["tool-open"]);
  });

  it("rejects a platform mismatch and a record with no platform facts", () => {
    expect(filterResources(records, { platform: "windows" })).toEqual([]);
  });

  it("rejects a language mismatch and a record with no language facts", () => {
    expect(filterResources(records, { language: "rust" })).toEqual([]);
  });

  it("matches a license by SPDX id", () => {
    expect(filterResources(records, { licenseSpdx: "mit" }).map((r) => r.id)).toEqual([
      "tool-open",
      "tool-unknown-license",
    ]);
  });

  it("rejects records with no license when filtering by SPDX id", () => {
    expect(filterResources(records, { licenseSpdx: "Apache-2.0" })).toEqual([]);
  });

  it("keeps open-source records with a verified license", () => {
    expect(filterResources(records, { openSource: true }).map((r) => r.id)).toEqual(["tool-open"]);
  });

  it("rejects a verified license that is not categorised open source", () => {
    expect(filterResources([noLicenseRecord], { openSource: true })).toEqual([]);
  });

  it("treats the open-source category as authoritative for a verified license", () => {
    const categorised = makeTestRecord({
      id: "tool-categorised",
      categories: ["open-source"],
      license: { spdx: "Proprietary", status: "verified", evidence_ids: [] },
    });
    expect(filterResources([categorised], { openSource: true }).map((r) => r.id)).toEqual([
      "tool-categorised",
    ]);
  });

  it("rejects an open-source record whose license is unverified", () => {
    expect(filterResources([unknownLicenseRecord], { openSource: true })).toEqual([]);
  });

  it("filters by lifecycle status", () => {
    expect(filterResources(records, { lifecycle: ["deprecated"] }).map((r) => r.id)).toEqual([
      "tool-deprecated",
    ]);
  });

  it("rejects a lifecycle mismatch", () => {
    expect(filterResources([openRecord], { lifecycle: ["deprecated"] })).toEqual([]);
  });

  it("filters by v2 category, subcategory, tags, compatibleWith, and spec.self_hostable", () => {
    const v2Rec = makeTestRecord({
      id: "tech:drizzle-orm",
      primary_category: "data-systems",
      subcategory: "orms-query-builders",
      categories: ["data-systems", "orms-query-builders", "typescript", "sql"],
      tags: ["typescript", "sql"],
      relationships: [
        {
          target_id: "tech:postgresql",
          relation: "works_with",
          status: "verified",
          evidence_ids: ["ev-001"],
        },
      ],
      spec: { self_hostable: true },
    });

    expect(
      filterResources([v2Rec, openRecord], { category: "data-systems" }).map((r) => r.id),
    ).toEqual(["tech:drizzle-orm"]);
    expect(
      filterResources([v2Rec, openRecord], { subcategory: "orms-query-builders" }).map((r) => r.id),
    ).toEqual(["tech:drizzle-orm"]);
    expect(
      filterResources([v2Rec, openRecord], { tags: ["typescript", "sql"] }).map((r) => r.id),
    ).toEqual(["tech:drizzle-orm"]);
    expect(filterResources([v2Rec], { tags: ["typescript", "nonexistent"] })).toEqual([]);
    expect(
      filterResources([v2Rec, openRecord], { compatibleWith: "tech:postgresql" }).map((r) => r.id),
    ).toEqual(["tech:drizzle-orm"]);
    expect(filterResources([v2Rec], { compatibleWith: "tech:unknown" })).toEqual([]);
    expect(filterResources([v2Rec], { selfHostable: true }).map((r) => r.id)).toEqual([
      "tech:drizzle-orm",
    ]);
  });

  it("supports exclusion, spec-equals, version-status, and bidirectional compat filters", () => {
    const server = makeTestRecord({
      id: "mcp:demo",
      kind: "mcp_server",
      spec: { read_only: true, transports: ["stdio"] },
      versions: {
        scheme: "semver",
        latest_stable: "4.1.0",
        tracked_majors: [
          { major: "3", status: "maintenance" },
          { major: "4", status: "current" },
        ],
      },
      profile: {
        compatibility: [
          {
            target_id: "tech:postgresql",
            relation: "works_with",
            status: "verified",
            evidence_ids: [],
          },
        ],
      },
    });
    const host = makeTestRecord({
      id: "tech:postgresql",
      profile: {
        compatibility: [
          { target_id: "mcp:demo", relation: "works_with", status: "verified", evidence_ids: [] },
        ],
      },
    });
    const all = [server, host, openRecord];
    expect(filterResources(all, { excludeKinds: ["mcp_server"] }).map((r) => r.id)).not.toContain(
      "mcp:demo",
    );
    expect(filterResources(all, { excludeLicenseSpdx: ["MIT"] }).map((r) => r.id)).not.toContain(
      "tool-open",
    );
    expect(
      filterResources(all, { specEquals: { "spec.read_only": true } }).map((r) => r.id),
    ).toEqual(["mcp:demo"]);
    expect(
      filterResources(all, { specEquals: { "spec.transports": "stdio" } }).map((r) => r.id),
    ).toEqual(["mcp:demo"]);
    expect(filterResources(all, { versionStatusIn: ["current"] }).map((r) => r.id)).toEqual([
      "mcp:demo",
    ]);
    expect(filterResources(all, { versionStatusIn: ["eol"] })).toEqual([]);
    expect(filterResources(all, { versionStatusIn: ["unknown"] })).toEqual([]);
    // Bidirectional: host declares edge to mcp:demo, so demo matches compatibleWith host and vice versa.
    expect(filterResources(all, { compatibleWith: "tech:postgresql" }).map((r) => r.id)).toContain(
      "mcp:demo",
    );
    expect(
      filterResources(all, { notCompatibleWith: "tech:postgresql" }).map((r) => r.id),
    ).not.toContain("mcp:demo");
  });

  it("filters by tracked-major status unknown on the latest major", () => {
    const rec = makeTestRecord({
      id: "tech:demo-unknown",
      versions: {
        scheme: "semver",
        latest_stable: "2.0.0",
        tracked_majors: [
          { major: "1", status: "unknown" },
          { major: "2", status: "unknown" },
        ],
      },
    });
    expect(filterResources([rec], { versionStatusIn: ["unknown"] }).map((r) => r.id)).toEqual([
      "tech:demo-unknown",
    ]);
    expect(filterResources([rec], { versionStatusIn: ["current"] })).toEqual([]);
  });
});
