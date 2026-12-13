import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import type { FetchLike, NpmPackument } from "./draft-version-deltas";
import {
  apiDiff,
  buildDraft,
  collectDtsExports,
  compareVersions,
  dateOnly,
  diffExports,
  downloadTarballCapped,
  extractDtsFiles,
  extractPackageJson,
  fetchPackument,
  gunzipCapped,
  isAllowedTarballUrl,
  isSafeTarEntryName,
  parseApiDiffSpec,
  parseArgs,
  readBodyCapped,
  resolveEntryDts,
  selectCandidates,
  stableStringify,
} from "./draft-version-deltas";

const packument: NpmPackument = {
  "dist-tags": { latest: "3.0.0" },
  repository: { url: "git+https://github.com/example/demo.git" },
  homepage: "https://example.com/demo",
  time: {
    "1.0.0": "2020-01-15T10:00:00.000Z",
    "1.2.0": "2020-06-01T10:00:00.000Z",
    "2.0.0": "2021-06-01T10:00:00.000Z",
    "2.1.0": "2021-09-01T10:00:00.000Z",
    "3.0.0": "2022-03-01T10:00:00.000Z",
    "3.1.0-beta.1": "2022-04-01T10:00:00.000Z",
  },
  versions: {
    "1.0.0": {},
    "1.2.0": {},
    "2.0.0": { deprecated: "use v3" },
    "2.1.0": { deprecated: "use v3" },
    "3.0.0": {},
    "3.1.0-beta.1": {},
  },
};

function jsonResponse(body: object, ok = true, status = 200): Response {
  return {
    ok,
    status,
    json: async () => body,
    arrayBuffer: async () => new TextEncoder().encode(JSON.stringify(body)).buffer,
  } as Response;
}

function mockFetch(handler: (url: string) => Response | Promise<Response>): FetchLike {
  return (url) => Promise.resolve(handler(url));
}

/** Minimal ustar writer for fixtures; data only, mirrors what extractDtsFiles parses. */
function buildTar(entries: { name: string; content: string; type?: string }[]): Buffer {
  const blocks: Buffer[] = [];
  for (const entry of entries) {
    const data = Buffer.from(entry.content, "utf8");
    const header = Buffer.alloc(512, 0);
    header.write(entry.name, 0, 100, "utf8");
    header.write("0000644\0", 100, 8, "utf8");
    header.write(`${data.length.toString(8).padStart(11, "0")}\0`, 124, 12, "utf8");
    header.write("00000000000\0", 136, 12, "utf8");
    header.write("        ", 148, 8, "utf8");
    header.write(entry.type ?? "0", 156, 1, "utf8");
    header.write("ustar\0", 257, 6, "utf8");
    header.write("00", 263, 2, "utf8");
    let sum = 0;
    for (const byte of header) sum += byte;
    header.write(`${sum.toString(8).padStart(6, "0")}\0 `, 148, 8, "utf8");
    blocks.push(header, data);
    const pad = (512 - (data.length % 512)) % 512;
    if (pad > 0) blocks.push(Buffer.alloc(pad, 0));
  }
  blocks.push(Buffer.alloc(1024, 0));
  return Buffer.concat(blocks);
}

const gzTar = (entries: { name: string; content: string; type?: string }[]): Buffer =>
  gzipSync(buildTar(entries));

describe("parseArgs / parseApiDiffSpec", () => {
  it("defaults to limit 10, staging/version-drafts-auto, fixed observed date", () => {
    expect(parseArgs([])).toEqual({
      limit: 10,
      outDir: "staging/version-drafts-auto",
      asOf: "2026-12-13",
      apiDiff: null,
    });
  });

  it("parses spaced and = forms", () => {
    expect(
      parseArgs(["--limit=3", "--out", "staging/x", "--api-diff", "zod@3.25.76..4.6.7"]),
    ).toEqual({
      limit: 3,
      outDir: "staging/x",
      asOf: "2026-12-13",
      apiDiff: { pkg: "zod", from: "3.25.76", to: "4.6.7" },
    });
  });

  it("rejects unknown flags and bad limits", () => {
    expect(() => parseArgs(["--bogus"])).toThrow(/unknown argument/);
    expect(() => parseArgs(["--limit", "-1"])).toThrow(/non-negative/);
    expect(() => parseArgs(["--limit"])).toThrow(/requires a value/);
    expect(() => parseArgs(["--limit", "nope"])).toThrow(
      /--limit must be a non-negative integer \(got nope\)/,
    );
  });

  it("clamps --limit at 500", () => {
    expect(parseArgs(["--limit", "9999"]).limit).toBe(500);
    expect(parseArgs(["--limit=501"]).limit).toBe(500);
  });

  it("parses scoped package specs and rejects malformed ones", () => {
    expect(parseApiDiffSpec("@scope/pkg@1.0.0..2.0.0")).toEqual({
      pkg: "@scope/pkg",
      from: "1.0.0",
      to: "2.0.0",
    });
    expect(() => parseApiDiffSpec("zod@3.0.0")).toThrow(/api-diff/);
    expect(() => parseApiDiffSpec("@1.0.0..2.0.0")).toThrow(/api-diff/);
  });
});

describe("selectCandidates", () => {
  const rec = (id: string, spec: Record<string, unknown>, tracked = false) =>
    ({
      id,
      spec,
      versions: tracked ? { tracked_majors: [{ major: "1", status: "current" }] } : {},
    }) as never;
  const npm = (name: string) => ({ package_ecosystem: "npm", package_name: name });

  it("orders collection members, then eval ids, then id", () => {
    const records = [
      rec("lib:z-id", npm("z")),
      rec("lib:b-eval", npm("b")),
      rec("lib:a-coll", npm("a")),
      rec("lib:py", { package_ecosystem: "PyPI", package_name: "py" }),
      rec("lib:tracked", npm("t"), true),
      rec("lib:noname", { package_ecosystem: "npm" }),
    ];
    const selected = selectCandidates(
      records,
      new Map([["lib:a-coll", 2]]),
      new Map([
        ["lib:b-eval", 5],
        ["lib:a-coll", 1],
      ]),
      10,
    );
    expect(selected.map((s) => s.record.id)).toEqual(["lib:a-coll", "lib:b-eval", "lib:z-id"]);
    expect(selected.map((s) => s.tier)).toEqual(["collection", "eval", "id"]);
  });

  it("respects the limit", () => {
    const records = [rec("lib:b", npm("b")), rec("lib:a", npm("a"))];
    expect(selectCandidates(records, new Map(), new Map(), 1).map((s) => s.record.id)).toEqual([
      "lib:a",
    ]);
  });
});

describe("buildDraft", () => {
  const draft = buildDraft({
    recordId: "lib:demo",
    packageName: "demo",
    tier: "collection",
    collectionCount: 2,
    evalCount: 0,
    packument,
  });

  it("derives majors with current/deprecated-candidate/unknown statuses", () => {
    expect(draft.versions.latest_stable).toBe("3.0.0");
    expect(draft.versions.tracked_majors).toEqual([
      {
        major: "1",
        status: "unknown",
        released_at: "2020-01-15",
        snapshot_path: null,
        latest_version: "1.2.0",
        version_count: 2,
        needs_review: true,
        review_reasons: [
          "support status not derivable from the registry; maintainer review required",
        ],
      },
      {
        major: "2",
        status: "deprecated",
        released_at: "2021-06-01",
        snapshot_path: null,
        latest_version: "2.1.0",
        version_count: 2,
        needs_review: true,
        review_reasons: ["all 2 versions of major 2 carry a registry deprecated field"],
      },
      {
        major: "3",
        status: "current",
        released_at: "2022-03-01",
        snapshot_path: null,
        latest_version: "3.0.0",
        version_count: 2,
        needs_review: false,
      },
    ]);
  });

  it("records cleaned changes_url, evidence, and unknowns", () => {
    expect(draft.changes_url).toBe("https://github.com/example/demo");
    expect(draft.evidence).toEqual({
      source_url: "https://registry.npmjs.org/demo",
      observed_at: "2026-12-13",
    });
    expect(draft.unknowns).toEqual([
      "support status for major 1 is not derivable from the registry",
    ]);
  });

  it("does not call a partially deprecated major deprecated", () => {
    const partial = buildDraft({
      recordId: "lib:demo",
      packageName: "demo",
      tier: "id",
      collectionCount: 0,
      evalCount: 0,
      packument: {
        ...packument,
        versions: { "2.0.0": { deprecated: "use v3" }, "2.1.0": {} },
        "dist-tags": { latest: "2.1.0" },
      },
    });
    expect(partial.versions.tracked_majors[0]?.status).toBe("current");
  });

  it("falls back to homepage when repository is unusable", () => {
    const withHomepage = buildDraft({
      recordId: "lib:demo",
      packageName: "demo",
      tier: "id",
      collectionCount: 0,
      evalCount: 0,
      packument: { ...packument, repository: { url: "not a url" } },
    });
    expect(withHomepage.changes_url).toBe("https://example.com/demo");
  });
});

describe("fetchPackument / compareVersions", () => {
  it("uses the injected fetch and surfaces registry errors", async () => {
    const ok = mockFetch((url) => {
      expect(url).toBe("https://registry.npmjs.org/demo");
      return jsonResponse(packument as never);
    });
    expect(await fetchPackument("demo", ok)).toEqual(packument);
    const missing = mockFetch(() => jsonResponse({}, false, 404));
    await expect(fetchPackument("nope", missing)).rejects.toThrow(/404/);
  });

  it("orders releases above prereleases", () => {
    expect(compareVersions("1.0.0", "1.0.0-beta.1")).toBeGreaterThan(0);
    expect(compareVersions("2.0.0", "1.99.99")).toBeGreaterThan(0);
    expect(compareVersions("1.0.0-alpha.2", "1.0.0-alpha.10")).toBeLessThan(0);
    expect(compareVersions("3.0.0", "3.0.0")).toBe(0);
  });
});

describe("collectDtsExports / diffExports", () => {
  it("collects declaration, list, alias, type, and default exports; ignores comments", () => {
    const files = new Map([
      [
        "package/index.d.ts",
        [
          "export declare function createThing(): void;",
          "export declare const VERSION: string;",
          "export interface Options { strict?: boolean }",
          "export type Result<T> = T;",
          "export declare class Widget {}",
          "export { helper, other as renamed, type Internal } from './types';",
          "export default Widget;",
          "/* export function commentedOut(): void; */",
        ].join("\n"),
      ],
      [
        "package/types.d.ts",
        "export declare function helper(): void;\nexport type Internal = string;",
      ],
    ]);
    expect(collectDtsExports(files)).toEqual([
      "Internal",
      "Options",
      "Result",
      "VERSION",
      "Widget",
      "createThing",
      "default",
      "helper",
      "renamed",
    ]);
  });

  it("diffs added/removed/unchanged", () => {
    expect(diffExports(["a", "b", "c"], ["b", "c", "d"])).toEqual({
      added: ["d"],
      removed: ["a"],
      unchanged_count: 2,
    });
  });
});

describe("tarball extraction guards", () => {
  it("returns only .d.ts contents from a tar buffer", () => {
    const files = extractDtsFiles(
      buildTar([
        { name: "package/index.d.ts", content: "export declare const a: 1;" },
        { name: "package/index.js", content: "throw new Error('never run')" },
      ]),
    );
    expect([...files.keys()]).toEqual(["package/index.d.ts"]);
    expect(files.get("package/index.d.ts")).toContain("const a");
  });

  it("rejects traversal and absolute entry paths", () => {
    expect(() => extractDtsFiles(buildTar([{ name: "../evil.d.ts", content: "x" }]))).toThrow(
      /unsafe tar entry/,
    );
    expect(() => extractDtsFiles(buildTar([{ name: "/abs.d.ts", content: "x" }]))).toThrow(
      /unsafe tar entry/,
    );
    expect(isSafeTarEntryName("package/a/../../b.d.ts")).toBe(false);
    expect(isSafeTarEntryName("package/a/b.d.ts")).toBe(true);
  });
});

describe("apiDiff (mocked registry)", () => {
  it("diffs export names between two versions", async () => {
    const v1 = gzTar([
      {
        name: "package/index.d.ts",
        content: "export declare const keep: 1;\nexport declare const gone: 1;",
      },
    ]);
    const v2 = gzTar([
      {
        name: "package/index.d.ts",
        content: "export declare const keep: 1;\nexport declare const fresh: 1;",
      },
    ]);
    const meta: NpmPackument = {
      "dist-tags": { latest: "2.0.0" },
      versions: {
        "1.0.0": { dist: { tarball: "https://registry.npmjs.org/demo/-/demo-1.0.0.tgz" } },
        "2.0.0": { dist: { tarball: "https://registry.npmjs.org/demo/-/demo-2.0.0.tgz" } },
      },
    };
    const fetchFn = mockFetch((url) => {
      if (url === "https://registry.npmjs.org/demo-1.0.0.tgz" || url.endsWith("demo-1.0.0.tgz")) {
        return {
          ok: true,
          status: 200,
          json: async () => ({}),
          arrayBuffer: async () => v1.buffer.slice(v1.byteOffset, v1.byteOffset + v1.byteLength),
        } as Response;
      }
      if (url.endsWith("demo-2.0.0.tgz")) {
        return {
          ok: true,
          status: 200,
          json: async () => ({}),
          arrayBuffer: async () => v2.buffer.slice(v2.byteOffset, v2.byteOffset + v2.byteLength),
        } as Response;
      }
      return jsonResponse(meta as never);
    });
    const report = await apiDiff({ pkg: "demo", from: "1.0.0", to: "2.0.0" }, fetchFn);
    expect(report.added).toEqual(["fresh"]);
    expect(report.removed).toEqual(["gone"]);
    expect(report.unchanged_count).toBe(1);
    expect(report.from.exports_count).toBe(2);
    // No package.json in these tarballs: union fallback, flagged explicitly.
    expect(report.from.resolved_via).toBe("fallback-union");
    expect(report.to.resolved_via).toBe("fallback-union");
    expect(report.resolved_via).toBe("fallback-union");
    expect(report.from.entry_files_count).toBe(0);
    expect(report.entry_files_count).toBe(0);
  });
});

describe("resolveEntryDts", () => {
  const files = [
    "package/dist/index.d.ts",
    "package/dist/internal.d.ts",
    "package/types/main.d.ts",
    "package/package.json",
  ];

  it("resolves the exports-map types condition for '.'", () => {
    expect(
      resolveEntryDts(
        {
          exports: {
            ".": {
              types: "./dist/index.d.ts",
              import: "./dist/index.mjs",
              require: "./dist/index.cjs",
              default: "./dist/index.js",
            },
          },
          types: "./types/main.d.ts",
        },
        files,
      ),
    ).toEqual({ entryFiles: ["package/dist/index.d.ts"], resolvedVia: "exports" });
  });

  it("resolves nested exports conditions and swaps .js to .d.ts", () => {
    expect(
      resolveEntryDts(
        { exports: { ".": { node: { default: "./dist/index.js" }, import: "./dist/index.mjs" } } },
        files,
      ),
    ).toEqual({ entryFiles: ["package/dist/index.d.ts"], resolvedVia: "exports" });
    expect(resolveEntryDts({ exports: "./dist/index.js" }, files)).toEqual({
      entryFiles: ["package/dist/index.d.ts"],
      resolvedVia: "exports",
    });
  });

  it("prefers top-level types/typings over main, and swaps main to .d.ts", () => {
    expect(resolveEntryDts({ types: "./types/main.d.ts", main: "./dist/index.js" }, files)).toEqual(
      { entryFiles: ["package/types/main.d.ts"], resolvedVia: "types" },
    );
    expect(resolveEntryDts({ typings: "types/main.d.ts" }, files)).toEqual({
      entryFiles: ["package/types/main.d.ts"],
      resolvedVia: "types",
    });
    expect(resolveEntryDts({ main: "./dist/index.js" }, files)).toEqual({
      entryFiles: ["package/dist/index.d.ts"],
      resolvedVia: "main",
    });
    expect(resolveEntryDts({ main: "./dist/index" }, files)).toEqual({
      entryFiles: ["package/dist/index.d.ts"],
      resolvedVia: "main",
    });
  });

  it("falls through a missing types file to main, then typesVersions['*']", () => {
    expect(resolveEntryDts({ types: "./missing.d.ts", main: "./dist/index.js" }, files)).toEqual({
      entryFiles: ["package/dist/index.d.ts"],
      resolvedVia: "main",
    });
    expect(
      resolveEntryDts({ typesVersions: { "*": { "*": ["./types/main.d.ts"] } } }, files),
    ).toEqual({ entryFiles: ["package/types/main.d.ts"], resolvedVia: "typesVersions" });
  });

  it("skips wildcard export patterns and returns null when nothing resolves", () => {
    expect(resolveEntryDts({ exports: { "./*": { types: "./dist/*.d.ts" } } }, files)).toBeNull();
    expect(resolveEntryDts({ exports: { ".": { types: "./dist/*.d.ts" } } }, files)).toBeNull();
    expect(resolveEntryDts({}, files)).toBeNull();
    expect(resolveEntryDts(null, files)).toBeNull();
    expect(resolveEntryDts("nope", files)).toBeNull();
    expect(resolveEntryDts({ types: "./absent.d.ts" }, files)).toBeNull();
    expect(resolveEntryDts({ types: "../evil.d.ts" }, files)).toBeNull();
  });

  it("matches file lists without the tar package/ prefix", () => {
    expect(resolveEntryDts({ types: "./dist/index.d.ts" }, ["dist/index.d.ts"])).toEqual({
      entryFiles: ["dist/index.d.ts"],
      resolvedVia: "types",
    });
  });
});

describe("extractPackageJson", () => {
  it("parses only the root package.json; malformed or absent JSON is null", () => {
    const tar = buildTar([
      { name: "package/package.json", content: JSON.stringify({ types: "./dist/index.d.ts" }) },
      { name: "package/sub/package.json", content: JSON.stringify({ types: "./evil.d.ts" }) },
      { name: "package/dist/index.d.ts", content: "export declare const a: 1;" },
    ]);
    expect(extractPackageJson(tar)).toEqual({ types: "./dist/index.d.ts" });
    expect(
      extractPackageJson(buildTar([{ name: "package/package.json", content: "{bad json" }])),
    ).toBeNull();
    expect(
      extractPackageJson(buildTar([{ name: "package/index.d.ts", content: "export const a: 1;" }])),
    ).toBeNull();
  });
});

describe("apiDiff entrypoint mode (mocked registry)", () => {
  it("excludes internal .d.ts junk exports that the union would include", async () => {
    const v1 = gzTar([
      {
        name: "package/package.json",
        content: JSON.stringify({ types: "./dist/index.d.ts" }),
      },
      {
        name: "package/dist/index.d.ts",
        content: "export declare const keep: 1;\nexport declare const gone: 1;",
      },
      {
        name: "package/dist/internal.d.ts",
        content:
          "export declare const $: 1;\nexport declare const A: 1;\nexport declare const internalOnly: 1;",
      },
    ]);
    const v2 = gzTar([
      {
        name: "package/package.json",
        content: JSON.stringify({ exports: { ".": { types: "./dist/index.d.ts" } } }),
      },
      {
        name: "package/dist/index.d.ts",
        content: "export declare const keep: 1;\nexport declare const fresh: 1;",
      },
      {
        name: "package/dist/internal.d.ts",
        content: "export declare const $: 1;\nexport declare const internalOnly2: 1;",
      },
    ]);
    const meta: NpmPackument = {
      "dist-tags": { latest: "2.0.0" },
      versions: {
        "1.0.0": { dist: { tarball: "https://registry.npmjs.org/demo/-/demo-1.0.0.tgz" } },
        "2.0.0": { dist: { tarball: "https://registry.npmjs.org/demo/-/demo-2.0.0.tgz" } },
      },
    };
    const fetchFn = mockFetch((url) => {
      if (url.endsWith("demo-1.0.0.tgz")) {
        return {
          ok: true,
          status: 200,
          json: async () => ({}),
          arrayBuffer: async () => v1.buffer.slice(v1.byteOffset, v1.byteOffset + v1.byteLength),
        } as Response;
      }
      if (url.endsWith("demo-2.0.0.tgz")) {
        return {
          ok: true,
          status: 200,
          json: async () => ({}),
          arrayBuffer: async () => v2.buffer.slice(v2.byteOffset, v2.byteOffset + v2.byteLength),
        } as Response;
      }
      return jsonResponse(meta as never);
    });
    const report = await apiDiff({ pkg: "demo", from: "1.0.0", to: "2.0.0" }, fetchFn);
    // Entrypoint counts (2 -> 2), not union counts (5 -> 4 with $/A junk).
    expect(report.from.exports_count).toBe(2);
    expect(report.to.exports_count).toBe(2);
    expect(report.added).toEqual(["fresh"]);
    expect(report.removed).toEqual(["gone"]);
    expect(report.unchanged_count).toBe(1);
    expect(report.from.resolved_via).toBe("types");
    expect(report.to.resolved_via).toBe("exports");
    expect(report.from.entry_files_count).toBe(1);
    expect(report.to.entry_files_count).toBe(1);
    expect(report.resolved_via).toBe("mixed");
    expect(report.entry_files_count).toBe(2);
    expect(report.from.dts_file_count).toBe(2);
  });
});

describe("bounded download, host allowlist, and gunzip cap", () => {
  const enc = (s: string) => new TextEncoder().encode(s);

  it("allowlist accepts only https registry.npmjs.org tarball URLs", () => {
    expect(isAllowedTarballUrl("https://registry.npmjs.org/pkg/-/pkg-1.0.0.tgz")).toBe(true);
    expect(isAllowedTarballUrl("http://registry.npmjs.org/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("https://evil.example/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("https://127.0.0.1/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("https://[::1]/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("https://localhost/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("https://registry.npmjs.org:8443/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("not-a-url")).toBe(false);
  });

  it("streams under cap and aborts past cap, rejecting oversize Content-Length early", async () => {
    let cancelled = false;
    // Pull-based like a real network stream: stays open until drained, so a
    // mid-stream abort past the cap really invokes the source cancel hook.
    // (Enqueuing + closing in start() would make cancel-after-exceed a no-op
    // on Node's web streams once the stream is closed.)
    const mk = (chunks: Uint8Array[], contentLength: string | null = null) => {
      let index = 0;
      return {
        ok: true,
        status: 200,
        json: async () => ({}),
        arrayBuffer: async () => new ArrayBuffer(0),
        headers: {
          get: (name: string) => (name.toLowerCase() === "content-length" ? contentLength : null),
        },
        body: new ReadableStream<Uint8Array>({
          pull(c) {
            const chunk = chunks[index];
            index += 1;
            if (chunk === undefined) c.close();
            else c.enqueue(chunk);
          },
          cancel() {
            cancelled = true;
          },
        }),
      };
    };
    expect((await readBodyCapped(mk([enc("abcd"), enc("efgh")]), 10, "tarball")).toString()).toBe(
      "abcdefgh",
    );
    await expect(
      readBodyCapped(mk([enc("abcd"), enc("efgh"), enc("ijkl")]), 10, "tarball"),
    ).rejects.toThrow(/exceeds cap 10/);
    expect(cancelled).toBe(true);
    await expect(readBodyCapped(mk([enc("tiny")], "9999"), 10, "tarball")).rejects.toThrow(
      /content-length 9999/,
    );
  });

  it("rejects redirects to non-allowlisted hosts", async () => {
    const fetchFn: FetchLike = async () => ({
      ok: false,
      status: 302,
      json: async () => ({}),
      arrayBuffer: async () => new ArrayBuffer(0),
      headers: {
        get: (n: string) => (n.toLowerCase() === "location" ? "https://127.0.0.1/pkg.tgz" : null),
      },
      body: null,
    });
    await expect(
      downloadTarballCapped("https://registry.npmjs.org/pkg/-/pkg.tgz", fetchFn, 1024),
    ).rejects.toThrow(/registry\.npmjs\.org/);
  });

  it("gunzipCapped round-trips under cap and throws a clear error over cap", () => {
    const payload = Buffer.alloc(2048, 97);
    const gz = gzipSync(payload);
    expect(gunzipCapped(gz, 4096).length).toBe(2048);
    expect(() => gunzipCapped(gz, 1024)).toThrow(/decompressed tarball exceeds 1024 byte cap/);
  });

  it("apiDiff rejects a non-allowlisted tarball host before downloading it", async () => {
    const meta: NpmPackument = {
      "dist-tags": { latest: "2.0.0" },
      versions: {
        "1.0.0": { dist: { tarball: "https://evil.example/demo-1.0.0.tgz" } },
        "2.0.0": { dist: { tarball: "https://registry.npmjs.org/demo/-/demo-2.0.0.tgz" } },
      },
    };
    const fetchFn = mockFetch(() => jsonResponse(meta as never));
    await expect(apiDiff({ pkg: "demo", from: "1.0.0", to: "2.0.0" }, fetchFn)).rejects.toThrow(
      /registry\.npmjs\.org/,
    );
  });
});

describe("code-review regressions", () => {
  it("compareVersions is a transitive total order across the parseable partition", () => {
    expect(["10.0.0", "2.0", "2.0.0"].sort(compareVersions)).toEqual(["2.0", "2.0.0", "10.0.0"]);
    expect(compareVersions("2.0", "2.0.0")).toBeLessThan(0);
    expect(compareVersions("2.0.0", "10.0.0")).toBeLessThan(0);
    expect(compareVersions("10.0.0", "2.0")).toBeGreaterThan(0);
    expect(compareVersions("alpha", "beta")).toBeLessThan(0);
    expect(compareVersions("1.0.0", "aaa")).toBeGreaterThan(0);
    expect(compareVersions("aaa", "1.0.0")).toBeLessThan(0);
  });

  it("rejects a tar entry whose data is shorter than its declared size", () => {
    const tar = buildTar([{ name: "package/index.d.ts", content: "hello world, truncated" }]);
    const truncated = tar.subarray(0, 512 + 5);
    expect(() => extractDtsFiles(truncated)).toThrow(/truncated tar entry/);
  });

  it("dateOnly validates real calendar dates", () => {
    expect(dateOnly("2020-02-29T10:00:00.000Z")).toBe("2020-02-29");
    expect(dateOnly("2021-02-29T10:00:00.000Z")).toBeNull();
    expect(dateOnly("2021-02-30T10:00:00.000Z")).toBeNull();
    expect(dateOnly("2021-04-31T10:00:00.000Z")).toBeNull();
    expect(dateOnly("2021-13-01T10:00:00.000Z")).toBeNull();
    expect(dateOnly(undefined)).toBeNull();
    const draft = buildDraft({
      recordId: "lib:demo",
      packageName: "demo",
      tier: "id",
      collectionCount: 0,
      evalCount: 0,
      packument: {
        "dist-tags": { latest: "1.1.0" },
        time: {
          "1.0.0": "2021-02-30T10:00:00.000Z",
          "1.1.0": "2021-03-01T10:00:00.000Z",
        },
        versions: { "1.0.0": {}, "1.1.0": {} },
      },
    });
    expect(draft.versions.tracked_majors[0]?.released_at).toBe("2021-03-01");
  });

  it("does not label a prerelease dist-tag latest_stable or current", () => {
    const draft = buildDraft({
      recordId: "lib:demo",
      packageName: "demo",
      tier: "id",
      collectionCount: 0,
      evalCount: 0,
      packument: {
        "dist-tags": { latest: "2.0.0-beta.1" },
        time: {},
        versions: { "1.0.0": {}, "2.0.0-beta.1": {} },
      },
    });
    expect(draft.versions.latest_stable).toBeNull();
    expect(draft.versions.tracked_majors.map((m) => m.status)).not.toContain("current");
    expect(draft.unknowns.some((u) => u.includes("prerelease"))).toBe(true);
  });

  it("bases deprecated on the stable pool, ignoring undeprecated prereleases", () => {
    const draft = buildDraft({
      recordId: "lib:demo",
      packageName: "demo",
      tier: "id",
      collectionCount: 0,
      evalCount: 0,
      packument: {
        "dist-tags": { latest: "3.0.0" },
        time: {},
        versions: {
          "2.0.0": { deprecated: "use v3" },
          "2.1.0": { deprecated: "use v3" },
          "2.2.0-beta.1": {},
          "3.0.0": {},
        },
      },
    });
    expect(draft.versions.tracked_majors.find((m) => m.major === "2")?.status).toBe("deprecated");
    expect(draft.versions.tracked_majors.find((m) => m.major === "3")?.status).toBe("current");
  });

  function apiDiffFetch(t1: Buffer, t2: Buffer): FetchLike {
    const meta: NpmPackument = {
      "dist-tags": { latest: "2.0.0" },
      versions: {
        "1.0.0": { dist: { tarball: "https://registry.npmjs.org/demo/-/demo-1.0.0.tgz" } },
        "2.0.0": { dist: { tarball: "https://registry.npmjs.org/demo/-/demo-2.0.0.tgz" } },
      },
    };
    return mockFetch((url) => {
      const body = url.endsWith("demo-1.0.0.tgz") ? t1 : url.endsWith("demo-2.0.0.tgz") ? t2 : null;
      if (body !== null) {
        return {
          ok: true,
          status: 200,
          json: async () => ({}),
          arrayBuffer: async () =>
            body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength),
        } as Response;
      }
      return jsonResponse(meta as never);
    });
  }

  it("tar -tzf cross-check fails closed, except when tar is unavailable (ENOENT)", async () => {
    const notGzip = Buffer.from("not a gzip tarball");
    await expect(
      apiDiff({ pkg: "demo", from: "1.0.0", to: "2.0.0" }, apiDiffFetch(notGzip, notGzip)),
    ).rejects.toThrow(/tar -tzf cross-check failed/);

    const entry = [{ name: "package/index.d.ts", content: "export declare const keep: 1;" }];
    const savedPath = process.env["PATH"];
    process.env["PATH"] = "";
    try {
      const report = await apiDiff(
        { pkg: "demo", from: "1.0.0", to: "2.0.0" },
        apiDiffFetch(gzTar(entry as never), gzTar(entry as never)),
      );
      expect(report.from.exports_count).toBe(1);
    } finally {
      process.env["PATH"] = savedPath;
    }
  });
});

describe("stableStringify", () => {
  it("sorts object keys recursively", () => {
    expect(stableStringify({ b: { d: 1, c: 2 }, a: [{ z: 1, y: 2 }] })).toBe(
      '{\n  "a": [\n    {\n      "y": 2,\n      "z": 1\n    }\n  ],\n  "b": {\n    "c": 2,\n    "d": 1\n  }\n}\n',
    );
  });
});
