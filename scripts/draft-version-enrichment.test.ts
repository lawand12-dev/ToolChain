import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import type { FetchFn } from "./draft-version-enrichment";
import {
  buildDraft,
  collectDrafts,
  countCollectionMembership,
  deriveVersionsEnrichment,
  parseCliArgs,
  registryUrl,
  selectRecords,
} from "./draft-version-enrichment";

const AS_OF = "2026-12-13";

function makeRecord(overrides: Record<string, unknown> = {}): CatalogRecord {
  return {
    id: "tech:example",
    name: "Example",
    spec: { package_ecosystem: "npm", package_name: "example" },
    license: { spdx: null, status: "unknown", evidence_ids: [] },
    links: { documentation: null },
    versions: { scheme: "semver", latest_stable: null, tracked_majors: [] },
    ...overrides,
  } as unknown as CatalogRecord;
}

const maintainer = (name: string) => ({ name, email: `${name}@example.com` });

const packument = {
  "dist-tags": { latest: "2.3.1" },
  time: {
    created: "2020-01-01T00:00:00.000Z",
    modified: "2022-06-01T00:00:00.000Z",
    "1.0.0": "2020-01-01T09:00:00.000Z",
    "1.2.0": "2020-06-01T10:00:00.000Z",
    "2.0.0": "2021-01-15T10:00:00.000Z",
    "2.3.1": "2022-01-20T10:00:00.000Z",
    "2.4.0-beta.1": "2022-07-01T10:00:00.000Z",
  },
  versions: {
    "1.2.0": {
      scripts: { test: "vitest" },
      maintainers: [maintainer("alice"), maintainer("bob")],
    },
    "2.3.1": {
      scripts: { postinstall: "node install.js", test: "vitest" },
      maintainers: [maintainer("bob"), maintainer("carol")],
    },
    "2.4.0-beta.1": {
      scripts: { install: "node beta.js" },
      maintainers: [maintainer("mallory")],
    },
  },
};

describe("draft-version-enrichment", () => {
  it("encodes scoped package names in the registry URL", () => {
    expect(registryUrl("@adonisjs/auth")).toBe("https://registry.npmjs.org/%40adonisjs%2Fauth");
    expect(registryUrl("acorn")).toBe("https://registry.npmjs.org/acorn");
  });

  it("selects npm records by collection membership then id, capped by limit", () => {
    const collections = countCollectionMembership([
      { members: [{ id: "tech:coll" }, { id: "tech:coll" }, { id: "tech:other" }] },
      { members: [{ id: "tech:coll" }] },
    ]);
    const records = [
      makeRecord({ id: "tech:id-b" }),
      makeRecord({ id: "tech:coll" }),
      makeRecord({ id: "tech:id-a" }),
      makeRecord({
        id: "tech:pypi-thing",
        spec: { package_ecosystem: "pypi", package_name: "thing" },
      }),
      makeRecord({ id: "tech:noname", spec: { package_ecosystem: "npm" } }),
    ];
    expect(selectRecords(records, collections, 20).map((s) => s.record.id)).toEqual([
      "tech:coll",
      "tech:id-a",
      "tech:id-b",
    ]);
    expect(selectRecords(records, collections, 1).map((s) => s.record.id)).toEqual(["tech:coll"]);
  });

  it("derives latest stable per major with install scripts and maintainer change", () => {
    const [v1, v2] = deriveVersionsEnrichment(packument);
    expect(v1).toEqual({
      major: "1",
      latest_version: "1.2.0",
      publish_date: "2020-06-01",
      has_install_scripts: false,
      install_script_names: [],
      maintainer_count_at_latest: 2,
      maintainer_names_at_latest: ["alice", "bob"],
      maintainer_changed_vs_previous_major: null,
      previous_major: null,
      maintainer_names_previous_major: null,
      added_maintainers: [],
      removed_maintainers: [],
      unverified: [],
    });
    expect(v2).toEqual({
      major: "2",
      latest_version: "2.3.1",
      publish_date: "2022-01-20",
      has_install_scripts: true,
      install_script_names: ["postinstall"],
      maintainer_count_at_latest: 2,
      maintainer_names_at_latest: ["bob", "carol"],
      maintainer_changed_vs_previous_major: true,
      previous_major: "1",
      maintainer_names_previous_major: ["alice", "bob"],
      added_maintainers: ["carol"],
      removed_maintainers: ["alice"],
      unverified: [],
    });
  });

  it("reports unchanged maintainers when both majors list the same set", () => {
    const doc = {
      time: { "1.0.0": "2020-01-01T00:00:00.000Z", "2.0.0": "2021-01-01T00:00:00.000Z" },
      versions: {
        "1.0.0": { scripts: {}, maintainers: [maintainer("alice")] },
        "2.0.0": { scripts: { preinstall: "node pre.js" }, maintainers: [maintainer("Alice")] },
      },
    };
    const [, v2] = deriveVersionsEnrichment(doc);
    expect(v2?.maintainer_changed_vs_previous_major).toBe(false);
    expect(v2?.added_maintainers).toEqual([]);
    expect(v2?.removed_maintainers).toEqual([]);
    expect(v2?.has_install_scripts).toBe(true);
    expect(v2?.install_script_names).toEqual(["preinstall"]);
  });

  it("collapses all 0.x versions into a single major 0", () => {
    const doc = {
      time: {
        "0.1.0": "2019-01-01T00:00:00.000Z",
        "0.9.0": "2020-01-01T00:00:00.000Z",
        "0.28.1": "2021-01-01T00:00:00.000Z",
        "1.0.0": "2022-01-01T00:00:00.000Z",
      },
      versions: {
        "0.1.0": { scripts: {}, maintainers: [maintainer("alice")] },
        "0.9.0": { scripts: {}, maintainers: [maintainer("alice")] },
        "0.28.1": { scripts: { install: "node i.js" }, maintainers: [maintainer("alice")] },
        "1.0.0": { scripts: {}, maintainers: [maintainer("alice")] },
      },
    };
    const entries = deriveVersionsEnrichment(doc);
    expect(entries.map((e) => e.major)).toEqual(["0", "1"]);
    expect(entries[0]?.latest_version).toBe("0.28.1");
    expect(entries[0]?.has_install_scripts).toBe(true);
    expect(entries[1]?.maintainer_changed_vs_previous_major).toBe(false);
  });

  it("flags missing time and missing scripts as unverified, never as safe", () => {
    const doc = {
      time: { "1.0.0": "not-a-date" },
      versions: {
        "1.0.0": { maintainers: [maintainer("alice")] },
      },
    };
    const [entry] = deriveVersionsEnrichment(doc);
    expect(entry?.publish_date).toBeNull();
    expect(entry?.has_install_scripts).toBeNull();
    expect(entry?.unverified).toEqual([
      "publish_date missing or invalid in registry time map for 1.0.0",
      "scripts missing for 1.0.0; has_install_scripts unknown",
    ]);
  });

  it("is not comparable when a side lacks maintainers, and flags it", () => {
    const doc = {
      time: { "1.0.0": "2020-01-01T00:00:00.000Z", "2.0.0": "2021-01-01T00:00:00.000Z" },
      versions: {
        "1.0.0": { scripts: {} },
        "2.0.0": { scripts: {}, maintainers: [maintainer("bob")] },
      },
    };
    const [v1, v2] = deriveVersionsEnrichment(doc);
    expect(v1?.maintainer_count_at_latest).toBeNull();
    expect(v1?.unverified).toContain("maintainers missing for 1.0.0; maintainer count unknown");
    expect(v2?.maintainer_changed_vs_previous_major).toBeNull();
    expect(v2?.previous_major).toBe("1");
    expect(v2?.maintainer_names_previous_major).toBeNull();
    expect(v2?.unverified).toContain(
      "maintainer change vs previous major 1 not comparable: maintainers missing",
    );
  });

  it("builds a draft with registry evidence and observed_at", () => {
    const draft = buildDraft(makeRecord(), packument, AS_OF);
    expect(draft.record_id).toBe("tech:example");
    expect(draft.package_name).toBe("example");
    expect(draft.observed_at).toBe(AS_OF);
    expect(draft.evidence).toEqual({
      source_url: "https://registry.npmjs.org/example",
      observed_at: AS_OF,
    });
    expect(draft.versions_enrichment).toHaveLength(2);
  });

  it("fetches sequentially in selection order and records failures without aborting", async () => {
    const calls: string[] = [];
    const fetchFn: FetchFn = async (input) => {
      calls.push(input);
      if (input.endsWith("/pkg-b")) {
        return { ok: false, status: 404, json: async () => ({}) };
      }
      return { ok: true, status: 200, json: async () => packument };
    };
    const records = [
      makeRecord({ id: "tech:c", spec: { package_ecosystem: "npm", package_name: "pkg-c" } }),
      makeRecord({ id: "tech:a", spec: { package_ecosystem: "npm", package_name: "pkg-a" } }),
      makeRecord({ id: "tech:b", spec: { package_ecosystem: "npm", package_name: "pkg-b" } }),
    ];
    const counts = countCollectionMembership([{ members: [{ id: "tech:c" }] }]);

    const { drafts, errors, summary } = await collectDrafts(records, counts, {
      fetchFn,
      limit: 20,
      observedAt: AS_OF,
    });

    expect(calls).toEqual([
      "https://registry.npmjs.org/pkg-c",
      "https://registry.npmjs.org/pkg-a",
      "https://registry.npmjs.org/pkg-b",
    ]);
    expect(drafts.map((draft) => draft.record_id)).toEqual(["tech:a", "tech:c"]);
    expect(errors).toEqual([
      {
        record_id: "tech:b",
        package_name: "pkg-b",
        source_url: "https://registry.npmjs.org/pkg-b",
        reason: "HTTP 404",
      },
    ]);
    expect(summary).toEqual({
      observed_at: AS_OF,
      limit: 20,
      selected: 3,
      succeeded: 2,
      failed: 1,
      majors_total: 4,
      majors_with_install_scripts: 2,
      majors_maintainer_changed: 2,
      majors_unverified: 0,
    });
  });

  it("parses --limit, --out, and --as-of; clamps limit; rejects bad values", () => {
    expect(parseCliArgs([], AS_OF)).toEqual({
      limit: 20,
      outDir: "staging/version-enrichment",
      asOf: AS_OF,
      help: false,
    });
    expect(
      parseCliArgs(["--limit", "5", "--out=staging/x", "--as-of", "2026-01-02"], AS_OF),
    ).toEqual({
      limit: 5,
      outDir: "staging/x",
      asOf: "2026-01-02",
      help: false,
    });
    expect(parseCliArgs(["--limit=9999"], AS_OF).limit).toBe(500);
    expect(() => parseCliArgs(["--limit", "0"], AS_OF)).toThrow(
      "--limit must be a positive integer",
    );
    expect(() => parseCliArgs(["--limit"], AS_OF)).toThrow("--limit requires a value");
    expect(() => parseCliArgs(["--as-of", "2026-02-31"], AS_OF)).toThrow("--as-of must be");
    expect(() => parseCliArgs(["--nope"], AS_OF)).toThrow("unknown argument: --nope");
  });
});
