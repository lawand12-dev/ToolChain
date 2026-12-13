import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { load as yamlLoad } from "js-yaml";
import { afterEach, describe, expect, it } from "vitest";
import { applyStagingDrafts, parseCliArgs } from "./apply-staging-drafts";

const UNKNOWN_BODY = "# Body stays.\n\nBody content.\n";

function alphaMd(): string {
  return `---
schema_version: 2.0.0
id: tech:alpha
kind: library
name: Alpha
maintainer: null
links:
  official_site: https://alpha.example
license:
  spdx: null
  status: unknown
  evidence_ids: []
versions:
  scheme: semver
  latest_stable: null
  tracked_majors: []
evidence:
  - id: ev-001
    claim: Existing Alpha claim.
    source_url: https://alpha.example
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-01-01"
unknowns:
  - Alpha unknown thing.
---
${UNKNOWN_BODY}`;
}

function betaMd(): string {
  return `---
schema_version: 2.0.0
id: tech:beta
kind: library
name: Beta
maintainer:
  name: Bob
  type: company
  url: https://bob.example
links:
  official_site: https://beta.example
  documentation: https://beta.example/docs
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: freemium
  summary: Beta pricing summary.
  status: unknown
  evidence_ids: ["ev-001"]
  tiers: []
versions:
  scheme: semver
  latest_stable: 1.0.0
  tracked_majors:
    - major: "1"
      status: current
      released_at: "2023-01-01"
      latest_version: 1.0.0
evidence:
  - id: ev-001
    claim: Existing Beta claim.
    source_url: https://beta.example
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-01-01"
unknowns:
  - Beta unknown thing.
---
${UNKNOWN_BODY}`;
}

function gammaMd(): string {
  return `---
schema_version: 2.0.0
id: tech:gamma
kind: cloud_service
name: Gamma
pricing:
  model: unknown
  summary: Gamma pricing summary.
  status: unknown
  evidence_ids: ["ev-001"]
  tiers: []
evidence:
  - id: ev-001
    claim: Existing Gamma claim.
    source_url: https://gamma.example
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-01-01"
unknowns:
  - Gamma unknown thing.
---
${UNKNOWN_BODY}`;
}

function deltaMd(): string {
  return `---
schema_version: "2.0.0"
id: "tech:delta"
kind: "library"
name: "Delta"
maintainer: {name: null, type: unknown, url: null}
links: {official_site: "https://delta.example", documentation: null}
license: {spdx: null, status: "unknown", evidence_ids: ["ev-001"]}
versions: {scheme: "semver", latest_stable: null, lts: null, tracked_majors: []}
evidence:
  - id: ev-001
    claim: Existing Delta claim.
    source_url: https://delta.example
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-01-01"
unknowns:
  - Delta unknown thing.
---
${UNKNOWN_BODY}`;
}

const registryDrafts = {
  observed_at: "2026-12-13",
  drafts: [
    {
      record_id: "tech:alpha",
      package_name: "alpha",
      observed_at: "2026-12-13",
      source_url: "https://registry.npmjs.org/alpha",
      fields: {
        "license.spdx": {
          before: null,
          draft_after: "MIT",
          evidence_note: "npm registry license field",
        },
        maintainer: {
          before: null,
          draft_after: { name: "alice", type: "unknown", url: "https://example.com/alice" },
          evidence_note: "npm registry maintainers[0].name",
        },
        "links.documentation": {
          before: null,
          draft_after: "https://docs.alpha.example",
          evidence_note: "npm registry homepage",
        },
        "versions.latest_stable": {
          before: null,
          draft_after: "2.3.1",
          evidence_note: "npm registry dist-tags.latest",
        },
        "versions.tracked_majors": {
          before: [],
          draft_after: [
            {
              major: "1",
              status: "unknown",
              released_at: "2020-01-01",
              latest_version: "1.2.0",
            },
            {
              major: "2",
              status: "current",
              released_at: "2021-01-15",
              latest_version: "2.3.1",
            },
          ],
          evidence_note: "npm registry time map",
        },
      },
    },
    {
      record_id: "tech:beta",
      package_name: "beta",
      observed_at: "2026-12-13",
      source_url: "https://registry.npmjs.org/beta",
      fields: {
        "license.spdx": {
          before: "Apache-2.0",
          draft_after: "MIT",
          evidence_note: "npm registry license field",
        },
        maintainer: {
          before: { name: "Bob", type: "company" },
          draft_after: { name: "Robert", type: "unknown" },
          evidence_note: "npm registry maintainers[0].name",
        },
        "versions.latest_stable": {
          before: "1.0.0",
          draft_after: "1.0.0",
          evidence_note: "npm registry dist-tags.latest",
        },
      },
    },
    {
      record_id: "tech:delta",
      package_name: "delta",
      observed_at: "2026-12-13",
      source_url: "https://registry.npmjs.org/delta",
      fields: {
        "license.spdx": {
          before: null,
          draft_after: "BSD-3-Clause",
          evidence_note: "npm registry license field",
        },
        maintainer: {
          before: null,
          draft_after: { name: "dana", type: "unknown", url: "https://dana.example" },
          evidence_note: "npm registry maintainers[0].name",
        },
        "links.documentation": {
          before: null,
          draft_after: "https://docs.delta.example",
          evidence_note: "npm registry homepage",
        },
        "versions.latest_stable": {
          before: null,
          draft_after: "3.0.0",
          evidence_note: "npm registry dist-tags.latest",
        },
        "versions.tracked_majors": {
          before: [],
          draft_after: [
            {
              major: "3",
              status: "current",
              released_at: "2024-01-01",
              latest_version: "3.0.0",
            },
          ],
          evidence_note: "npm registry time map",
        },
      },
    },
    {
      record_id: "tech:missing",
      package_name: "missing",
      observed_at: "2026-12-13",
      source_url: "https://registry.npmjs.org/missing",
      fields: {
        "license.spdx": { before: null, draft_after: "MIT", evidence_note: "npm registry" },
      },
    },
  ],
};

const contextDrafts = {
  generated_at: "2026-12-13",
  drafts: [
    {
      record_id: "tech:beta",
      pricing_model_current: "freemium",
      confidence: "medium",
      source_url: "https://beta.example/pricing",
      tiers_draft: [
        { name: "Free", price_usd_month: 0, summary: "Beta free tier." },
        { name: "Pro", price_usd_month: 25, summary: "Beta pro tier." },
      ],
      review_note: "fixture",
    },
    {
      record_id: "tech:gamma",
      pricing_model_current: "usage_based",
      confidence: "low-incomplete",
      source_url: "https://gamma.example/pricing",
      tiers_draft: [{ name: "Free", price_usd_month: 0, summary: "Gamma free tier." }],
      review_note: "fixture",
    },
  ],
};

type Fixture = {
  root: string;
  recordsDir: string;
  registryPath: string;
  contextPath: string;
  alphaPath: string;
  betaPath: string;
  gammaPath: string;
  deltaPath: string;
};

const roots: string[] = [];

function setup(): Fixture {
  const root = mkdtempSync(join(tmpdir(), "apply-staging-drafts-"));
  roots.push(root);
  const recordsDir = join(root, "records");
  const draftsDir = join(root, "drafts");
  mkdirSync(recordsDir, { recursive: true });
  mkdirSync(draftsDir, { recursive: true });
  const alphaPath = join(recordsDir, "alpha.md");
  const betaPath = join(recordsDir, "beta.md");
  const gammaPath = join(recordsDir, "gamma.md");
  const deltaPath = join(recordsDir, "delta.md");
  writeFileSync(alphaPath, alphaMd(), "utf8");
  writeFileSync(betaPath, betaMd(), "utf8");
  writeFileSync(gammaPath, gammaMd(), "utf8");
  writeFileSync(deltaPath, deltaMd(), "utf8");
  const registryPath = join(draftsDir, "registry.json");
  const contextPath = join(draftsDir, "context.json");
  writeFileSync(registryPath, `${JSON.stringify(registryDrafts, null, 2)}\n`, "utf8");
  writeFileSync(contextPath, `${JSON.stringify(contextDrafts, null, 2)}\n`, "utf8");
  return { root, recordsDir, registryPath, contextPath, alphaPath, betaPath, gammaPath, deltaPath };
}

function frontmatter(path: string): Record<string, unknown> {
  const content = readFileSync(path, "utf8");
  const match = content.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match?.[1]) throw new Error(`no frontmatter in ${path}`);
  return yamlLoad(match[1]) as Record<string, unknown>;
}

function bodyOf(path: string): string {
  const content = readFileSync(path, "utf8");
  const match = content.match(/^---\n[\s\S]*?\n---\n?([\s\S]*)$/);
  return match?.[1] ?? "";
}

function asRecord(value: unknown): Record<string, unknown> {
  return value as Record<string, unknown>;
}

afterEach(() => {
  for (const root of roots.splice(0)) {
    rmSync(root, { recursive: true, force: true });
  }
});

describe("apply-staging-drafts", () => {
  it("dry-run writes nothing and reports diffs, conflicts, and skips", () => {
    const f = setup();
    const before = [f.alphaPath, f.betaPath, f.gammaPath, f.deltaPath].map((p) =>
      readFileSync(p, "utf8"),
    );

    const report = applyStagingDrafts({
      draftPaths: [f.registryPath, f.contextPath],
      recordsDir: f.recordsDir,
      dryRun: true,
    });

    expect(
      [f.alphaPath, f.betaPath, f.gammaPath, f.deltaPath].map((p) => readFileSync(p, "utf8")),
    ).toEqual(before);
    expect(report.mode).toBe("dry-run");

    const alpha = report.applied.find((entry) => entry.record_id === "tech:alpha");
    expect(alpha?.fields).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: "license.spdx", before: null, draft_after: "MIT" }),
        expect.objectContaining({ field: "maintainer", subfield: "name", draft_after: "alice" }),
        expect.objectContaining({
          field: "versions.latest_stable",
          before: null,
          draft_after: "2.3.1",
        }),
        expect.objectContaining({ field: "versions.tracked_majors" }),
      ]),
    );
    expect(alpha?.evidence?.id).toBe("ev-002");
    expect(alpha?.evidence?.source_tier).toBe("tier2_registry_advisory");

    expect(report.conflicts).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          record_id: "tech:beta",
          field: "license.spdx",
          before: "Apache-2.0",
          draft_after: "MIT",
        }),
      ]),
    );
    expect(report.skipped).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ record_id: "tech:gamma" }),
        expect.objectContaining({ record_id: "tech:missing" }),
      ]),
    );
    expect(report.skipped.find((entry) => entry.record_id === "tech:gamma")?.reason).toContain(
      "low-incomplete",
    );
    expect(report.skipped.find((entry) => entry.record_id === "tech:missing")?.reason).toContain(
      "not found",
    );
  });

  it("apply writes mapped fields and appends evidence without touching body or unknowns", () => {
    const f = setup();

    const report = applyStagingDrafts({
      draftPaths: [f.registryPath, f.contextPath],
      recordsDir: f.recordsDir,
      dryRun: false,
    });

    expect(report.mode).toBe("apply");
    const alpha = frontmatter(f.alphaPath);
    expect(asRecord(alpha["maintainer"])).toEqual({
      name: "alice",
      type: "unknown",
      url: "https://example.com/alice",
    });
    expect(asRecord(alpha["license"])["spdx"]).toBe("MIT");
    expect(asRecord(alpha["links"])["documentation"]).toBe("https://docs.alpha.example");
    expect(asRecord(alpha["versions"])["latest_stable"]).toBe("2.3.1");
    expect(asRecord(alpha["versions"])["tracked_majors"]).toEqual([
      { major: "1", status: "unknown", released_at: "2020-01-01", latest_version: "1.2.0" },
      { major: "2", status: "current", released_at: "2021-01-15", latest_version: "2.3.1" },
    ]);
    const alphaEvidence = alpha["evidence"] as Record<string, unknown>[];
    expect(alphaEvidence).toHaveLength(2);
    expect(alphaEvidence[1]).toMatchObject({
      id: "ev-002",
      source_url: "https://registry.npmjs.org/alpha",
      source_tier: "tier2_registry_advisory",
      observed_at: "2026-12-13",
    });
    expect(String(alphaEvidence[1]?.["claim"])).toContain("Staging draft evidence:");
    expect(alpha["unknowns"]).toEqual(["Alpha unknown thing."]);
    expect(bodyOf(f.alphaPath)).toBe(UNKNOWN_BODY);

    const beta = frontmatter(f.betaPath);
    expect(asRecord(beta["license"])["spdx"]).toBe("Apache-2.0");
    expect(asRecord(beta["maintainer"])["name"]).toBe("Bob");
    expect(asRecord(asRecord(beta["pricing"])["tiers"])).toEqual([
      { name: "Free", price_usd_month: 0, summary: "Beta free tier." },
      { name: "Pro", price_usd_month: 25, summary: "Beta pro tier." },
    ]);
    const betaEvidence = beta["evidence"] as Record<string, unknown>[];
    expect(betaEvidence).toHaveLength(2);
    expect(betaEvidence[1]).toMatchObject({
      id: "ev-002",
      source_url: "https://beta.example/pricing",
      source_tier: "tier1_official_primary",
      observed_at: "2026-12-13",
    });
    expect(beta["unknowns"]).toEqual(["Beta unknown thing."]);
    expect(bodyOf(f.betaPath)).toBe(UNKNOWN_BODY);

    const gamma = frontmatter(f.gammaPath);
    expect(asRecord(gamma["pricing"])["tiers"]).toEqual([]);
    expect(gamma["evidence"]).toHaveLength(1);

    // Flow-style parents: single emptyish tokens / [] replaced in place.
    const delta = frontmatter(f.deltaPath);
    expect(asRecord(delta["maintainer"])).toEqual({
      name: "dana",
      type: "unknown",
      url: "https://dana.example",
    });
    expect(asRecord(delta["license"])["spdx"]).toBe("BSD-3-Clause");
    expect(asRecord(delta["links"])["documentation"]).toBe("https://docs.delta.example");
    expect(asRecord(delta["versions"])["latest_stable"]).toBe("3.0.0");
    expect(asRecord(delta["versions"])["tracked_majors"]).toEqual([
      { major: "3", status: "current", released_at: "2024-01-01", latest_version: "3.0.0" },
    ]);
    const deltaEvidence = delta["evidence"] as Record<string, unknown>[];
    expect(deltaEvidence).toHaveLength(2);
    expect(deltaEvidence[1]).toMatchObject({
      id: "ev-002",
      source_tier: "tier2_registry_advisory",
    });
    expect(delta["unknowns"]).toEqual(["Delta unknown thing."]);
    expect(bodyOf(f.deltaPath)).toBe(UNKNOWN_BODY);
  });

  it("dry-run with skipFields reports skipped fields and does not plan them", () => {
    const f = setup();
    const before = [f.alphaPath, f.betaPath, f.gammaPath, f.deltaPath].map((p) =>
      readFileSync(p, "utf8"),
    );

    const report = applyStagingDrafts({
      draftPaths: [f.registryPath],
      recordsDir: f.recordsDir,
      dryRun: true,
      skipFields: ["versions.tracked_majors", "versions.latest_stable"],
    });

    expect(
      [f.alphaPath, f.betaPath, f.gammaPath, f.deltaPath].map((p) => readFileSync(p, "utf8")),
    ).toEqual(before);
    expect(report.skip_fields).toEqual(["versions.tracked_majors", "versions.latest_stable"]);
    expect(report.summary.skipped_fields).toBeGreaterThanOrEqual(4);
    expect(report.skipped).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          record_id: "tech:alpha",
          field: "versions.tracked_majors",
        }),
        expect.objectContaining({
          record_id: "tech:alpha",
          field: "versions.latest_stable",
        }),
        expect.objectContaining({
          record_id: "tech:delta",
          field: "versions.tracked_majors",
        }),
      ]),
    );
    expect(
      report.skipped.find(
        (entry) => entry.record_id === "tech:alpha" && entry.field === "versions.tracked_majors",
      )?.reason,
    ).toContain("--skip-fields");

    const alpha = report.applied.find((entry) => entry.record_id === "tech:alpha");
    expect(alpha?.fields.map((field) => field.field)).not.toContain("versions.tracked_majors");
    expect(alpha?.fields.map((field) => field.field)).not.toContain("versions.latest_stable");
    expect(alpha?.fields.map((field) => field.field)).toContain("license.spdx");
    expect(report.conflicts.some((entry) => entry.field === "versions.latest_stable")).toBe(false);
    expect(report.conflicts.some((entry) => entry.field === "versions.tracked_majors")).toBe(false);
  });

  it("apply with skipFields leaves skipped fields untouched while filling others", () => {
    const f = setup();

    const report = applyStagingDrafts({
      draftPaths: [f.registryPath],
      recordsDir: f.recordsDir,
      dryRun: false,
      skipFields: ["versions.tracked_majors", "versions.latest_stable"],
    });

    expect(report.summary.skipped_fields).toBeGreaterThanOrEqual(4);
    const alpha = frontmatter(f.alphaPath);
    expect(asRecord(alpha["license"])["spdx"]).toBe("MIT");
    expect(asRecord(alpha["versions"])["latest_stable"]).toBeNull();
    expect(asRecord(alpha["versions"])["tracked_majors"]).toEqual([]);
    const alphaEvidence = alpha["evidence"] as Record<string, unknown>[];
    expect(alphaEvidence).toHaveLength(2);
    expect(String(alphaEvidence[1]?.["claim"])).not.toContain("versions.tracked_majors");
    expect(String(alphaEvidence[1]?.["claim"])).not.toContain("versions.latest_stable");

    const delta = frontmatter(f.deltaPath);
    expect(asRecord(delta["license"])["spdx"]).toBe("BSD-3-Clause");
    expect(asRecord(delta["versions"])["latest_stable"]).toBeNull();
    expect(asRecord(delta["versions"])["tracked_majors"]).toEqual([]);
  });

  it("skipFields can exclude a maintainer subfield", () => {
    const f = setup();
    const report = applyStagingDrafts({
      draftPaths: [f.registryPath],
      recordsDir: f.recordsDir,
      dryRun: true,
      skipFields: ["maintainer.type"],
    });
    const alpha = report.applied.find((entry) => entry.record_id === "tech:alpha");
    const subs = alpha?.fields
      .filter((field) => field.field === "maintainer")
      .map((field) => field.subfield);
    expect(subs).toEqual(["name", "url"]);
    expect(report.skipped).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ record_id: "tech:alpha", field: "maintainer.type" }),
      ]),
    );
  });

  it("applies low-incomplete drafts only when includeLowConfidence is set", () => {
    const f = setup();
    const report = applyStagingDrafts({
      draftPaths: [f.contextPath],
      recordsDir: f.recordsDir,
      dryRun: false,
      includeLowConfidence: true,
    });
    expect(report.applied.some((entry) => entry.record_id === "tech:gamma")).toBe(true);
    const gamma = frontmatter(f.gammaPath);
    expect(asRecord(asRecord(gamma["pricing"])["tiers"])).toEqual([
      { name: "Free", price_usd_month: 0, summary: "Gamma free tier." },
    ]);
    expect(existsSync(f.gammaPath)).toBe(true);
  });

  it("parses CLI args with dry-run by default and refuses unreviewed apply", () => {
    const defaults = parseCliArgs(["--drafts", "a.json"]);
    expect(defaults.dryRun).toBe(true);
    expect(defaults.apply).toBe(false);
    expect(defaults.drafts).toEqual(["a.json"]);
    expect(defaults.recordsDir).toBe("knowledge/resources");
    expect(defaults.limit).toBeNull();
    expect(defaults.skipFields).toEqual([]);

    const applied = parseCliArgs([
      "--drafts=a.json",
      "--drafts",
      "b.json",
      "--apply",
      "--i-understand-reviewed",
      "--records-dir=records",
      "--limit",
      "3",
      "--report",
      "out/report.json",
      "--skip-fields",
      "versions.tracked_majors, versions.latest_stable",
      "--skip-fields=maintainer.url",
    ]);
    expect(applied.dryRun).toBe(false);
    expect(applied.apply).toBe(true);
    expect(applied.drafts).toEqual(["a.json", "b.json"]);
    expect(applied.recordsDir).toBe("records");
    expect(applied.limit).toBe(3);
    expect(applied.report).toBe("out/report.json");
    expect(applied.skipFields).toEqual([
      "versions.tracked_majors",
      "versions.latest_stable",
      "maintainer.url",
    ]);

    expect(() => parseCliArgs(["--drafts", "a.json", "--apply"])).toThrow(
      "--i-understand-reviewed",
    );
    expect(() =>
      parseCliArgs(["--drafts", "a.json", "--apply", "--i-understand-reviewed", "--dry-run"]),
    ).toThrow("mutually exclusive");
    expect(() => parseCliArgs(["--limit", "0"])).toThrow("--limit must be a positive integer");
    expect(() => parseCliArgs(["--skip-fields", "versions.nope"])).toThrow(
      "unknown --skip-fields field: versions.nope",
    );
    expect(() => parseCliArgs(["--nope"])).toThrow("unknown argument: --nope");
  });

  it("applies links.repository drafts (block insert and null replacement) with evidence", () => {
    const f = setup();
    const epsilonPath = join(f.recordsDir, "epsilon.md");
    writeFileSync(
      epsilonPath,
      `---
schema_version: 2.0.0
id: tech:epsilon
kind: library
name: Epsilon
links:
  official_site: https://epsilon.example
  repository: null
evidence:
  - id: ev-001
    claim: Existing Epsilon claim.
    source_url: https://epsilon.example
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-01-01"
unknowns:
  - Epsilon unknown thing.
---
${UNKNOWN_BODY}`,
      "utf8",
    );
    const repoDraftsPath = join(f.root, "repo-drafts.json");
    writeFileSync(
      repoDraftsPath,
      `${JSON.stringify(
        {
          observed_at: "2026-12-13",
          drafts: [
            {
              record_id: "tech:alpha",
              observed_at: "2026-12-13",
              source_url: "https://github.com/example/alpha",
              fields: {
                "links.repository": {
                  before: null,
                  draft_after: "https://github.com/example/alpha",
                  evidence_note: "external_ids.github_repo: example/alpha",
                },
              },
            },
            {
              record_id: "tech:epsilon",
              observed_at: "2026-12-13",
              source_url: "https://github.com/example/epsilon",
              fields: {
                "links.repository": {
                  before: null,
                  draft_after: "https://github.com/example/epsilon",
                  evidence_note: "external_ids.github_repo: example/epsilon",
                },
              },
            },
          ],
        },
        null,
        2,
      )}\n`,
      "utf8",
    );

    const report = applyStagingDrafts({
      draftPaths: [repoDraftsPath],
      recordsDir: f.recordsDir,
      dryRun: false,
    });

    expect(report.applied.map((entry) => entry.record_id)).toEqual(
      expect.arrayContaining(["tech:alpha", "tech:epsilon"]),
    );
    const alpha = frontmatter(f.alphaPath);
    expect(asRecord(alpha["links"])["repository"]).toBe("https://github.com/example/alpha");
    expect(asRecord(alpha["links"])["official_site"]).toBe("https://alpha.example");
    const alphaEvidence = alpha["evidence"] as Record<string, unknown>[];
    expect(alphaEvidence).toHaveLength(2);
    expect(alphaEvidence[1]).toMatchObject({
      id: "ev-002",
      source_url: "https://github.com/example/alpha",
      source_tier: "tier2_registry_advisory",
    });
    expect(String(alphaEvidence[1]?.["claim"])).toContain("links.repository");

    const epsilon = frontmatter(epsilonPath);
    expect(asRecord(epsilon["links"])["repository"]).toBe("https://github.com/example/epsilon");
    expect(bodyOf(epsilonPath)).toBe(UNKNOWN_BODY);
  });

  it("rejects http:// links.repository drafts via the https planner guard", () => {
    const f = setup();
    const httpDraftsPath = join(f.root, "repo-http-drafts.json");
    writeFileSync(
      httpDraftsPath,
      `${JSON.stringify(
        {
          observed_at: "2026-12-13",
          drafts: [
            {
              record_id: "tech:alpha",
              observed_at: "2026-12-13",
              source_url: "http://github.com/example/alpha",
              fields: {
                "links.repository": {
                  before: null,
                  draft_after: "http://github.com/example/alpha",
                  evidence_note: "external_ids.github_repo: example/alpha",
                },
              },
            },
          ],
        },
        null,
        2,
      )}\n`,
      "utf8",
    );

    const report = applyStagingDrafts({
      draftPaths: [httpDraftsPath],
      recordsDir: f.recordsDir,
      dryRun: false,
    });

    expect(report.applied).toEqual([]);
    expect(report.conflicts).toEqual([]);
    expect(report.skipped).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          record_id: "tech:alpha",
          field: "links.repository",
          reason: expect.stringContaining("https://"),
        }),
      ]),
    );
    expect(asRecord(frontmatter(f.alphaPath)["links"])["repository"]).toBeUndefined();

    // links.repository is also a valid --skip-fields value.
    expect(parseCliArgs(["--skip-fields", "links.repository"]).skipFields).toEqual([
      "links.repository",
    ]);
  });

  function writeEdgeFixture(name: string, payload: unknown): { f: Fixture; path: string } {
    const f = setup();
    writeFileSync(join(f.recordsDir, "zeta.md"), zetaMd(), "utf8");
    writeFileSync(join(f.recordsDir, "eta.md"), etaMd(), "utf8");
    writeFileSync(join(f.recordsDir, "theta.md"), thetaMd(), "utf8");
    writeFileSync(join(f.recordsDir, "iota.md"), iotaMd(), "utf8");
    const path = join(f.root, name);
    writeFileSync(path, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
    return { f, path };
  }

  it("relationships: appends to block list, dedupes existing, skips missing target (dry-run writes nothing)", () => {
    const { f, path } = writeEdgeFixture("edges.json", {
      observed_at: "2026-12-13",
      drafts: [
        {
          record_id: "tech:zeta",
          observed_at: "2026-12-13",
          source_url: "https://registry.npmjs.org/zeta",
          edges: [
            {
              target_id: "tech:gamma",
              relation_candidate: "requires",
              status_candidate: "unknown",
              evidence_note: "npm registry dependencies of zeta@1.0.0: gamma ^1.0.0",
            },
            {
              target_id: "tech:beta",
              relation_candidate: "works_with",
              status_candidate: "unknown",
              evidence_note: "duplicate note should be deduped",
            },
            {
              target_id: "tech:missing-record",
              relation_candidate: "requires",
              status_candidate: "unknown",
              evidence_note: "target not in catalog",
            },
          ],
        },
      ],
    });
    const zetaPath = join(f.recordsDir, "zeta.md");
    const before = readFileSync(zetaPath, "utf8");

    const report = applyStagingDrafts({
      draftPaths: [path],
      recordsDir: f.recordsDir,
      dryRun: true,
    });

    expect(readFileSync(zetaPath, "utf8")).toBe(before);
    expect(report.summary.applied_edges).toBe(1);
    expect(report.summary.applied_records).toBe(1);
    const applied = report.applied.find((entry) => entry.record_id === "tech:zeta");
    expect(applied?.edges).toEqual([
      { target_id: "tech:gamma", relation: "requires", status: "unknown", evidence_id: "ev-002" },
    ]);
    expect(report.skipped).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          record_id: "tech:zeta",
          field: "relationships",
          subfield: "tech:beta",
          reason: expect.stringContaining("already"),
        }),
        expect.objectContaining({
          record_id: "tech:zeta",
          field: "relationships",
          subfield: "tech:missing-record",
          reason: expect.stringContaining("not in catalog"),
        }),
      ]),
    );
  });

  it("applies versions.latest_stable inside a quoted-key flow versions line", () => {
    const f = setup();
    writeFileSync(
      join(f.recordsDir, "flowy.md"),
      `---
schema_version: 2.0.0
id: tech:flowy
kind: library
name: Flowy
versions: {"scheme": "semver", "latest_stable": null, "lts": null, "tracked_majors": []}
evidence:
  - id: ev-001
    claim: Existing flowy claim.
    source_url: https://flowy.example
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-01-01"
unknowns:
  - Flowy unknown.
---
${UNKNOWN_BODY}`,
      "utf8",
    );
    const path = join(f.root, "flowy-drafts.json");
    writeFileSync(
      path,
      `${JSON.stringify({
        observed_at: "2026-12-13",
        drafts: [
          {
            record_id: "tech:flowy",
            observed_at: "2026-12-13",
            source_url: "https://github.com/example/flowy/releases/tag/v1.2.3",
            fields: {
              "versions.latest_stable": {
                before: null,
                draft_after: "1.2.3",
                evidence_note: "GitHub latest release tag",
              },
            },
          },
        ],
      })}\n`,
      "utf8",
    );
    const report = applyStagingDrafts({
      draftPaths: [path],
      recordsDir: f.recordsDir,
      dryRun: false,
    });
    expect(report.summary.applied_fields).toBe(1);
    expect(frontmatter(join(f.recordsDir, "flowy.md"))["versions"]).toMatchObject({
      scheme: "semver",
      latest_stable: "1.2.3",
    });
  });

  it("inserts pricing.tiers into a flow pricing map that has no tiers key", () => {
    const f = setup();
    writeFileSync(
      join(f.recordsDir, "flowprice.md"),
      `---
schema_version: 2.0.0
id: tech:flowprice
kind: library
name: FlowPrice
pricing: {"model": "freemium", "summary": "Has flow pricing.", "status": "unknown", "evidence_ids": ["ev-001"]}
evidence:
  - id: ev-001
    claim: Existing flowprice claim.
    source_url: https://flowprice.example
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-01-01"
unknowns:
  - FlowPrice unknown.
---
${UNKNOWN_BODY}`,
      "utf8",
    );
    const path = join(f.root, "flowprice-drafts.json");
    writeFileSync(
      path,
      `${JSON.stringify({
        observed_at: "2026-12-13",
        drafts: [
          {
            record_id: "tech:flowprice",
            observed_at: "2026-12-13",
            source_url: "https://flowprice.example/pricing",
            fields: {
              "pricing.tiers": {
                before: null,
                draft_after: [{ name: "Pro", price_usd_month: 10, summary: "Pro tier." }],
                evidence_note: "Official pricing page",
              },
            },
          },
        ],
      })}\n`,
      "utf8",
    );
    const report = applyStagingDrafts({
      draftPaths: [path],
      recordsDir: f.recordsDir,
      dryRun: false,
    });
    expect(report.summary.applied_fields).toBe(1);
    expect(frontmatter(join(f.recordsDir, "flowprice.md"))["pricing"]).toMatchObject({
      model: "freemium",
      tiers: [{ name: "Pro", price_usd_month: 10, summary: "Pro tier." }],
    });
  });

  it("relationships: long evidence claims are capped at the 260-char schema limit", () => {
    const { f, path } = writeEdgeFixture("edges-long.json", {
      observed_at: "2026-12-13",
      drafts: [
        {
          record_id: "tech:zeta",
          edges: [
            {
              record_id: "tech:zeta",
              target_id: "tech:gamma",
              relation_candidate: "requires",
              status_candidate: "unknown",
              evidence_note: `npm registry dependencies of ${"very-long-package-name-".repeat(8)}zeta@1.0.0: ${"gamma ".repeat(30)}^1.0.0`,
              source_url: "https://registry.npmjs.org/zeta",
            },
          ],
        },
      ],
    });
    const report = applyStagingDrafts({
      draftPaths: [path],
      recordsDir: f.recordsDir,
      dryRun: false,
    });
    expect(report.summary.applied_edges).toBe(1);
    const zeta = frontmatter(join(f.recordsDir, "zeta.md"));
    const evidence = zeta["evidence"] as Record<string, unknown>[];
    const claim = String(evidence[1]?.["claim"] ?? "");
    expect(claim.length).toBeLessThanOrEqual(260);
    expect(claim.endsWith("…")).toBe(true);
  });

  it("relationships: apply appends evidence first and edge references it, preserving existing edges/body/unknowns", () => {
    const { f, path } = writeEdgeFixture("edges.json", {
      observed_at: "2026-12-13",
      drafts: [
        {
          record_id: "tech:zeta",
          edges: [
            {
              record_id: "tech:zeta",
              target_id: "tech:gamma",
              relation_candidate: "requires",
              status_candidate: "unknown",
              evidence_note: "npm registry dependencies of zeta@1.0.0: gamma ^1.0.0",
              source_url: "https://registry.npmjs.org/zeta",
            },
          ],
        },
      ],
    });
    const zetaPath = join(f.recordsDir, "zeta.md");
    const report = applyStagingDrafts({
      draftPaths: [path],
      recordsDir: f.recordsDir,
      dryRun: false,
    });

    expect(report.summary.applied_edges).toBe(1);
    const zeta = frontmatter(zetaPath);
    const relationships = zeta["relationships"] as Record<string, unknown>[];
    expect(relationships).toHaveLength(2);
    expect(relationships[0]).toMatchObject({
      target_id: "tech:beta",
      relation: "works_with",
      status: "verified",
      evidence_ids: ["ev-001"],
    });
    expect(relationships[1]).toEqual({
      target_id: "tech:gamma",
      relation: "requires",
      status: "unknown",
      evidence_ids: ["ev-002"],
    });
    const evidence = zeta["evidence"] as Record<string, unknown>[];
    expect(evidence).toHaveLength(2);
    expect(evidence[1]).toMatchObject({
      id: "ev-002",
      source_url: "https://registry.npmjs.org/zeta",
      source_tier: "tier2_registry_advisory",
      observed_at: "2026-12-13",
    });
    expect(String(evidence[1]?.["claim"])).toContain(
      "npm registry dependencies of zeta@1.0.0: gamma ^1.0.0",
    );
    expect(zeta["unknowns"]).toEqual(["Zeta unknown thing."]);
    expect(bodyOf(zetaPath)).toBe(UNKNOWN_BODY);
  });

  it("relationships: creates block when key absent and replaces flow []", () => {
    const { f, path } = writeEdgeFixture("edges.json", {
      observed_at: "2026-12-13",
      edges: [
        {
          record_id: "tech:eta",
          target_id: "tech:beta",
          relation_candidate: "requires",
          status_candidate: "unknown",
          evidence_note: "npm registry dependencies of eta@1.0.0: beta ^1.0.0",
          source_url: "https://registry.npmjs.org/eta",
        },
        {
          record_id: "tech:theta",
          target_id: "tech:beta",
          relation_candidate: "requires",
          status_candidate: "unknown",
          evidence_note: "npm registry dependencies of theta@1.0.0: beta ^1.0.0",
          source_url: "https://registry.npmjs.org/theta",
        },
      ],
    });
    const etaPath = join(f.recordsDir, "eta.md");
    const thetaPath = join(f.recordsDir, "theta.md");
    const beforeEta = readFileSync(etaPath, "utf8");
    const beforeTheta = readFileSync(thetaPath, "utf8");

    const dry = applyStagingDrafts({ draftPaths: [path], recordsDir: f.recordsDir, dryRun: true });
    expect(readFileSync(etaPath, "utf8")).toBe(beforeEta);
    expect(readFileSync(thetaPath, "utf8")).toBe(beforeTheta);
    expect(dry.summary.applied_edges).toBe(2);
    expect(dry.summary.drafts_processed).toBe(2);

    const report = applyStagingDrafts({
      draftPaths: [path],
      recordsDir: f.recordsDir,
      dryRun: false,
    });
    expect(report.summary.applied_edges).toBe(2);
    expect(frontmatter(etaPath)["relationships"]).toEqual([
      { target_id: "tech:beta", relation: "requires", status: "unknown", evidence_ids: ["ev-002"] },
    ]);
    expect(frontmatter(thetaPath)["relationships"]).toEqual([
      { target_id: "tech:beta", relation: "requires", status: "unknown", evidence_ids: ["ev-002"] },
    ]);
    expect(bodyOf(etaPath)).toBe(UNKNOWN_BODY);
    expect(bodyOf(thetaPath)).toBe(UNKNOWN_BODY);
  });

  it("relationships: flat top-level edges file (real staging shape) groups by record", () => {
    const { f, path } = writeEdgeFixture("dep-edges.json", {
      observed_at: "2026-12-13",
      source: "npm registry",
      edges: [
        {
          record_id: "tech:zeta",
          target_id: "tech:gamma",
          relation_candidate: "requires",
          status_candidate: "unknown",
          evidence_note: "npm registry dependencies of zeta@1.0.0: gamma ^1.0.0",
          source_url: "https://registry.npmjs.org/zeta",
          package_name: "zeta",
          dependency_name: "gamma",
          dependency_range: "^1.0.0",
        },
        {
          record_id: "tech:zeta",
          target_id: "tech:delta",
          relation_candidate: "requires",
          status_candidate: "unknown",
          evidence_note: "npm registry dependencies of zeta@1.0.0: delta ^2.0.0",
          source_url: "https://registry.npmjs.org/zeta",
          package_name: "zeta",
          dependency_name: "delta",
          dependency_range: "^2.0.0",
        },
        {
          record_id: "tech:eta",
          target_id: "tech:beta",
          relation_candidate: "requires",
          status_candidate: "unknown",
          evidence_note: "npm registry dependencies of eta@1.0.0: beta ^1.0.0",
          source_url: "https://registry.npmjs.org/eta",
        },
      ],
    });
    const report = applyStagingDrafts({
      draftPaths: [path],
      recordsDir: f.recordsDir,
      dryRun: false,
    });

    expect(report.summary.drafts_processed).toBe(2);
    expect(report.summary.applied_records).toBe(2);
    expect(report.summary.applied_edges).toBe(3);
    const zeta = frontmatter(join(f.recordsDir, "zeta.md"));
    const relationships = zeta["relationships"] as Record<string, unknown>[];
    expect(relationships).toHaveLength(3);
    expect(relationships[1]).toMatchObject({ target_id: "tech:gamma", evidence_ids: ["ev-002"] });
    expect(relationships[2]).toMatchObject({ target_id: "tech:delta", evidence_ids: ["ev-003"] });
    const evidence = zeta["evidence"] as Record<string, unknown>[];
    expect(evidence).toHaveLength(3);
    expect(evidence[1]).toMatchObject({ id: "ev-002" });
    expect(evidence[2]).toMatchObject({ id: "ev-003" });
    expect(String(evidence[2]?.["claim"])).toContain("delta ^2.0.0");
  });

  it("relationships: unsupported flow list is skipped and reported, nothing written including evidence", () => {
    const { f, path } = writeEdgeFixture("edges.json", {
      observed_at: "2026-12-13",
      drafts: [
        {
          record_id: "tech:iota",
          source_url: "https://registry.npmjs.org/iota",
          edges: [
            {
              target_id: "tech:gamma",
              relation_candidate: "requires",
              status_candidate: "unknown",
              evidence_note: "npm registry dependencies of iota@1.0.0: gamma ^1.0.0",
            },
          ],
        },
      ],
    });
    const iotaPath = join(f.recordsDir, "iota.md");
    const before = readFileSync(iotaPath, "utf8");
    const report = applyStagingDrafts({
      draftPaths: [path],
      recordsDir: f.recordsDir,
      dryRun: false,
    });

    expect(readFileSync(iotaPath, "utf8")).toBe(before);
    expect(report.summary.applied_edges ?? 0).toBe(0);
    expect(report.applied).toEqual([]);
    expect(report.skipped).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          record_id: "tech:iota",
          field: "relationships",
          reason: expect.stringContaining("unsupported"),
        }),
      ]),
    );
    expect(frontmatter(iotaPath)["evidence"]).toHaveLength(1);
  });

  it("relationships: missing-target-only draft appends no evidence and reports no applied records", () => {
    const { f, path } = writeEdgeFixture("edges.json", {
      observed_at: "2026-12-13",
      drafts: [
        {
          record_id: "tech:eta",
          source_url: "https://registry.npmjs.org/eta",
          edges: [
            {
              target_id: "tech:missing-record",
              relation_candidate: "requires",
              status_candidate: "unknown",
              evidence_note: "npm registry dependencies of eta@1.0.0: missing ^1.0.0",
            },
          ],
        },
      ],
    });
    const etaPath = join(f.recordsDir, "eta.md");
    const before = readFileSync(etaPath, "utf8");
    const report = applyStagingDrafts({
      draftPaths: [path],
      recordsDir: f.recordsDir,
      dryRun: false,
    });

    expect(readFileSync(etaPath, "utf8")).toBe(before);
    expect(report.summary.applied_edges ?? 0).toBe(0);
    expect(report.applied).toEqual([]);
    expect(frontmatter(etaPath)["evidence"]).toHaveLength(1);
  });
});

function zetaMd(): string {
  return `---
schema_version: 2.0.0
id: tech:zeta
kind: library
name: Zeta
relationships:
  - target_id: "tech:beta"
    relation: "works_with"
    status: "verified"
    evidence_ids: ["ev-001"]
evidence:
  - id: ev-001
    claim: Existing Zeta claim.
    source_url: https://zeta.example
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-01-01"
unknowns:
  - Zeta unknown thing.
---
${UNKNOWN_BODY}`;
}

function etaMd(): string {
  return `---
schema_version: 2.0.0
id: tech:eta
kind: library
name: Eta
evidence:
  - id: ev-001
    claim: Existing Eta claim.
    source_url: https://eta.example
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-01-01"
unknowns:
  - Eta unknown thing.
---
${UNKNOWN_BODY}`;
}

function thetaMd(): string {
  return `---
schema_version: 2.0.0
id: tech:theta
kind: library
name: Theta
relationships: []
evidence:
  - id: ev-001
    claim: Existing Theta claim.
    source_url: https://theta.example
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-01-01"
unknowns:
  - Theta unknown thing.
---
${UNKNOWN_BODY}`;
}

function iotaMd(): string {
  return `---
schema_version: 2.0.0
id: tech:iota
kind: library
name: Iota
relationships: [{target_id: "tech:beta", relation: "requires", status: "unknown", evidence_ids: ["ev-001"]}]
evidence:
  - id: ev-001
    claim: Existing Iota claim.
    source_url: https://iota.example
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-01-01"
unknowns:
  - Iota unknown thing.
---
${UNKNOWN_BODY}`;
}
