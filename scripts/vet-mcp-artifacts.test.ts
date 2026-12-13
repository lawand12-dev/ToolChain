import { describe, expect, it } from "vitest";
import type { CatalogLike, FetchLike } from "./vet-mcp-artifacts";
import {
  claimVsArtifactNotes,
  downloadTarballCapped,
  draftVerdict,
  extractScripts,
  isAllowedTarballUrl,
  isSafeTarEntry,
  parseArgs,
  parseTarListing,
  parseTarVerboseListing,
  readBodyCapped,
  registryUrl,
  resolveOutFile,
  sanitizePkgDir,
  scanArtifactText,
  selectScannableFiles,
  selectTargets,
  vetArtifacts,
} from "./vet-mcp-artifacts";

const dirtyCode = [
  'const r = await fetch("https://api.example.com/v1?q=1");',
  'const s = await fetch("http://sub.other.org:8443/x");',
  "const key = process.env.API_KEY;",
  'const tok = process.env["AUTH_TOKEN"];',
  "const { HOME_DIR, REGION: region } = process.env;",
  'import { execSync } from "node:child_process";',
  'execSync("ls"); eval("1+1"); new Function("return 2")();',
  "const again = process.env;",
].join("\n");

describe("scanArtifactText", () => {
  it("extracts domains, env names, and exec indicators from fixture code", () => {
    const scan = scanArtifactText(dirtyCode);
    expect(scan.domains).toEqual(["api.example.com", "sub.other.org"]);
    expect(scan.env_vars).toContain("API_KEY");
    expect(scan.env_vars).toContain("AUTH_TOKEN");
    expect(scan.env_vars).toContain("HOME_DIR");
    expect(scan.env_vars).toContain("REGION");
    expect(scan.exec_indicators).toContain("child_process");
    expect(scan.exec_indicators).toContain("child_process.execSync");
    expect(scan.exec_indicators).toContain("eval");
    expect(scan.exec_indicators).toContain("Function");
    expect(scan.has_fetch_call).toBe(true);
  });

  it("flags nothing in clean fixture code", () => {
    const scan = scanArtifactText("export const answer = 42;\nprocess.stdout.write('ok');");
    expect(scan.domains).toEqual([]);
    expect(scan.env_vars).toEqual([]);
    expect(scan.exec_indicators).toEqual([]);
    expect(scan.has_fetch_call).toBe(false);
  });

  it("detects spawn/execFile variants without flagging identifiers containing them", () => {
    const scan = scanArtifactText('spawnSync("x"); execFile("y"); myexec("z"); respawn("w");');
    expect(scan.exec_indicators).toEqual(["child_process.execFile", "child_process.spawnSync"]);
  });
});

describe("extractScripts and draftVerdict", () => {
  it("reads only lifecycle scripts from package.json shape", () => {
    expect(
      extractScripts({
        scripts: { postinstall: "node setup.js", build: "tsc", preinstall: "node pre.js" },
      }),
    ).toEqual({ preinstall: "node pre.js", install: null, postinstall: "node setup.js" });
    expect(extractScripts({ postinstall: "node setup.js" }).postinstall).toBe("node setup.js");
    expect(extractScripts(null)).toEqual({
      preinstall: null,
      install: null,
      postinstall: null,
    });
  });

  it("drafts review for postinstall/exec, unknown when degraded, else low-static-risk", () => {
    const clean = { preinstall: null, install: null, postinstall: null };
    expect(draftVerdict({ scripts: clean, exec_indicators: [], degraded: false })).toBe(
      "low-static-risk",
    );
    expect(draftVerdict({ scripts: clean, exec_indicators: [], degraded: true })).toBe("unknown");
    expect(
      draftVerdict({
        scripts: { ...clean, postinstall: "node x.js" },
        exec_indicators: [],
        degraded: true,
      }),
    ).toBe("review");
    expect(draftVerdict({ scripts: clean, exec_indicators: ["eval"], degraded: false })).toBe(
      "review",
    );
  });
});

describe("claimVsArtifactNotes", () => {
  it("contrasts read_only catalog claim and README claim with artifact exec", () => {
    const notes = claimVsArtifactNotes({
      read_only: true,
      catalog_env_vars: ["DECLARED"],
      readme_text: "This read-only server never makes network calls.",
      scripts: { preinstall: null, install: null, postinstall: null },
      exec_indicators: ["child_process.execSync"],
      domains: ["api.example.com"],
      env_vars_read: ["DECLARED", "SECRET_TOKEN"],
    });
    expect(notes.some((n) => n.includes("catalog claims read_only=true"))).toBe(true);
    expect(notes.some((n) => n.includes("README claims read-only"))).toBe(true);
    expect(notes.some((n) => n.includes("README claims no network"))).toBe(true);
    expect(notes.some((n) => n.includes("SECRET_TOKEN"))).toBe(true);
    expect(notes.some((n) => n.includes("DECLARED"))).toBe(false);
  });

  it("reports no mismatch for a clean, declared artifact", () => {
    const notes = claimVsArtifactNotes({
      read_only: true,
      catalog_env_vars: ["TOKEN"],
      readme_text: "A server.",
      scripts: { preinstall: null, install: null, postinstall: null },
      exec_indicators: [],
      domains: [],
      env_vars_read: ["TOKEN"],
    });
    expect(notes).toEqual(["no claim/artifact mismatch detected by static rules"]);
  });
});

describe("tar entry safety and scannable selection", () => {
  it("accepts ordinary package paths and rejects traversal/absolute/option-like ones", () => {
    expect(isSafeTarEntry("package/package.json")).toBe(true);
    expect(isSafeTarEntry("package/dist/index.js")).toBe(true);
    expect(isSafeTarEntry("package/")).toBe(true);
    expect(isSafeTarEntry("../evil.js")).toBe(false);
    expect(isSafeTarEntry("package/../../evil.js")).toBe(false);
    expect(isSafeTarEntry("/abs/path.js")).toBe(false);
    expect(isSafeTarEntry("-rf")).toBe(false);
    expect(isSafeTarEntry("package\\windows.js")).toBe(false);
    expect(isSafeTarEntry("")).toBe(false);
  });

  it("parses listings and selects package.json, README, then JS in order", () => {
    const entries = parseTarListing(
      "package/dist/b.mjs\npackage/package.json\npackage/README.md\npackage/src/a.ts\npackage/dist/a.cjs\npackage/icon.png\n",
    );
    expect(selectScannableFiles(entries)).toEqual([
      "package/package.json",
      "package/README.md",
      "package/dist/a.cjs",
      "package/dist/b.mjs",
    ]);
  });

  it("parses tar -tvzf type chars, including symlink and hardlink lines", () => {
    const parsed = parseTarVerboseListing(
      [
        "-rw-r--r-- 0/0 12 2026-01-01 00:00 package/package.json",
        "lrwxrwxrwx 0/0 0 2026-01-01 00:00 package/link.js -> ../../etc/passwd",
        "hrw-r--r-- 0/0 12 2026-01-01 00:00 package/hard.js link-to-target",
        "drwxr-xr-x 0/0 0 2026-01-01 00:00 package/dist/",
      ].join("\n"),
    );
    expect(parsed).toEqual([
      { type: "-", name: "package/package.json" },
      { type: "l", name: "package/link.js" },
      { type: "h", name: "package/hard.js link-to-target" },
      { type: "d", name: "package/dist/" },
    ]);
  });
});

describe("bounded download, host allowlist, and limit clamp", () => {
  const enc = (s: string) => new TextEncoder().encode(s);

  function streamResponse(chunks: Uint8Array[], contentLength: string | null = null) {
    let cancelled = false;
    let index = 0;
    // Pull-based like a real network stream: stays open until drained, so a
    // mid-stream abort past the cap really invokes the source cancel hook.
    // (Enqueuing + closing in start() would make cancel-after-exceed a no-op
    // on Node's web streams once the queued chunks are drained.)
    const body = new ReadableStream<Uint8Array>({
      pull(controller) {
        const chunk = chunks[index];
        index += 1;
        if (chunk === undefined) controller.close();
        else controller.enqueue(chunk);
      },
      cancel() {
        cancelled = true;
      },
    });
    return {
      response: {
        ok: true,
        status: 200,
        json: async () => ({}),
        arrayBuffer: async () => new ArrayBuffer(0),
        headers: {
          get: (name: string) => (name.toLowerCase() === "content-length" ? contentLength : null),
        },
        body,
      },
      wasCancelled: () => cancelled,
    };
  }

  it("streams under cap and aborts past cap without buffering to completion first", async () => {
    const ok = streamResponse([enc("abcd"), enc("efgh")]);
    expect((await readBodyCapped(ok.response, 10, "tarball")).toString()).toBe("abcdefgh");

    const over = streamResponse([enc("abcd"), enc("efgh"), enc("ijkl")]);
    await expect(readBodyCapped(over.response, 10, "tarball")).rejects.toThrow(/exceeds cap 10/);
    expect(over.wasCancelled()).toBe(true);
  });

  it("rejects oversize Content-Length early as a hint", async () => {
    const res = streamResponse([enc("tiny")], "9999");
    await expect(readBodyCapped(res.response, 10, "tarball")).rejects.toThrow(
      /content-length 9999/,
    );
  });

  it("allowlist accepts only https registry.npmjs.org tarball URLs", () => {
    expect(isAllowedTarballUrl("https://registry.npmjs.org/pkg/-/pkg-1.0.0.tgz")).toBe(true);
    expect(isAllowedTarballUrl("http://registry.npmjs.org/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("https://evil.example/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("https://registry.npmjs.org.evil.example/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("https://127.0.0.1/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("https://[::1]/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("https://localhost/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("https://user@registry.npmjs.org/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("https://registry.npmjs.org:8443/pkg.tgz")).toBe(false);
    expect(isAllowedTarballUrl("not-a-url")).toBe(false);
  });

  it("follows manual redirects only to allowlisted https hosts, max 3", async () => {
    const redirectTo =
      (location: string): FetchLike =>
      async () => ({
        ok: false,
        status: 302,
        json: async () => ({}),
        arrayBuffer: async () => new ArrayBuffer(0),
        headers: { get: (n: string) => (n.toLowerCase() === "location" ? location : null) },
        body: null,
      });
    await expect(
      downloadTarballCapped(
        "https://registry.npmjs.org/pkg/-/pkg.tgz",
        redirectTo("https://evil.example/pkg.tgz"),
        1024,
      ),
    ).rejects.toThrow(/registry\.npmjs\.org/);

    let calls = 0;
    const loop: FetchLike = async () => {
      calls += 1;
      return {
        ok: false,
        status: 302,
        json: async () => ({}),
        arrayBuffer: async () => new ArrayBuffer(0),
        headers: { get: () => "https://registry.npmjs.org/pkg/-/pkg.tgz" },
        body: null,
      };
    };
    await expect(
      downloadTarballCapped("https://registry.npmjs.org/pkg/-/pkg.tgz", loop, 1024),
    ).rejects.toThrow(/too many redirects/);
    expect(calls).toBe(4);
  });

  it("clamps --limit at 500 with a clear parse error", () => {
    expect(parseArgs(["--limit", "9999"]).limit).toBe(500);
    expect(() => parseArgs(["--limit", "nope"])).toThrow(/--limit.*positive integer.*got nope/);
  });
});

describe("vetArtifacts linked-entry rejection (injected tar runner)", () => {
  it("rejects symlink entries from tar -tvzf without extracting", async () => {
    const meta = {
      "dist-tags": { latest: "1.0.0" },
      versions: {
        "1.0.0": { dist: { tarball: "https://registry.npmjs.org/fake-mcp/-/fake-mcp-1.0.0.tgz" } },
      },
    };
    const encoded = new TextEncoder().encode(JSON.stringify(meta));
    const fetchFn: FetchLike = async (url) => {
      if (url.endsWith(".tgz")) {
        return {
          ok: true,
          status: 200,
          json: async () => ({}),
          arrayBuffer: async () => new ArrayBuffer(0),
          headers: { get: () => null },
          body: new ReadableStream<Uint8Array>({
            start(c) {
              c.enqueue(new TextEncoder().encode("fake-tarball-bytes"));
              c.close();
            },
          }),
        };
      }
      return {
        ok: true,
        status: 200,
        json: async () => meta,
        arrayBuffer: async () =>
          encoded.buffer.slice(encoded.byteOffset, encoded.byteOffset + encoded.byteLength),
        headers: { get: () => null },
        body: null,
      };
    };
    const report = await vetArtifacts({
      records: [{ id: "mcp:fake", external_ids: { npm_package: "fake-mcp" }, spec: {} }],
      fetchFn,
      tarRunner: async (args) => {
        if (args[0] === "-tzf") return "package/package.json\npackage/link.js\n";
        if (args[0] === "-tvzf") {
          return (
            "-rw-r--r-- 0/0 12 2026-01-01 00:00 package/package.json\n" +
            "lrwxrwxrwx 0/0 0 2026-01-01 00:00 package/link.js -> ../../etc/passwd\n"
          );
        }
        throw new Error(`unexpected tar args ${args[0]}`);
      },
    });
    const server = report.servers[0];
    expect(server?.errors.join(" ")).toContain("linked tar entries rejected");
    expect(server?.scanned_files).toEqual([]);
    expect(server?.files_count).toBe(2);
    expect(server?.verdict_draft).toBe("unknown");
  });
});

describe("selectTargets", () => {
  const records: CatalogLike[] = [
    {
      id: "mcp:zeta",
      external_ids: { npm_package: "@acme/zeta" },
      spec: { read_only: true, env_vars: [{ name: "Z_TOKEN" }] },
    },
    { id: "mcp:alpha", external_ids: {}, spec: { package_name: "alpha-mcp" } },
    { id: "mcp:no-npm", external_ids: { github_repo: "a/b" }, spec: {} },
    { id: "lib:not-mcp", external_ids: { npm_package: "some-lib" }, spec: {} },
    {
      id: "mcp:purl",
      external_ids: { purl: "pkg:npm/%40acme%2Fpurl@1.2.3" },
      spec: {},
    },
  ];

  it("sorts by id, keeps npm-backed mcp records, and applies the limit", () => {
    const targets = selectTargets(records, 2);
    expect(targets.map((t) => t.record_id)).toEqual(["mcp:alpha", "mcp:purl"]);
    expect(targets[0]?.package).toBe("alpha-mcp");
    const all = selectTargets(records);
    expect(all.map((t) => t.package)).toEqual(["alpha-mcp", "@acme/purl", "@acme/zeta"]);
    expect(all.find((t) => t.record_id === "mcp:zeta")?.catalog_env_vars).toEqual(["Z_TOKEN"]);
  });
});

describe("naming and CLI helpers", () => {
  it("encodes scoped registry names and sanitizes temp dirs", () => {
    expect(registryUrl("@azure/mcp")).toBe("https://registry.npmjs.org/%40azure%2Fmcp");
    expect(sanitizePkgDir("@azure/mcp")).toBe("azure__mcp");
    expect(sanitizePkgDir("chrome-devtools-mcp")).toBe("chrome-devtools-mcp");
    expect(sanitizePkgDir("../evil")).toBe("..__evil");
  });

  it("resolves --out as directory by default and .json as file", () => {
    expect(resolveOutFile("staging/mcp-vet", "2026-12-13")).toBe("staging/mcp-vet/2026-12-13.json");
    expect(resolveOutFile("staging/mcp-vet/custom.json", "2026-12-13")).toBe(
      "staging/mcp-vet/custom.json",
    );
  });

  it("parses flags with the pilot defaults", () => {
    expect(parseArgs([])).toEqual({
      limit: 5,
      out: "staging/mcp-vet",
      catalog: "generated/catalog.json",
      observedAt: "2026-12-13",
      metadataOnly: false,
      keepTemp: false,
      tempRoot: "/tmp/opencode/toolchain-vet",
    });
    expect(parseArgs(["--limit", "2", "--metadata-only"]).limit).toBe(2);
    expect(() => parseArgs(["--limit", "nope"])).toThrow(/positive integer/);
    expect(() => parseArgs(["--bogus"])).toThrow(/unknown flag/);
  });
});

describe("vetArtifacts metadata-only degradation (injected fetch, no network)", () => {
  it("records the error, unknown verdict, and metadata scripts without a tarball", async () => {
    const fetchFn: FetchLike = async () => ({
      ok: true,
      status: 200,
      json: async () => ({
        "dist-tags": { latest: "1.0.0" },
        versions: {
          "1.0.0": {
            dist: { tarball: "https://registry.npmjs.org/fake-mcp/-/fake-mcp-1.0.0.tgz" },
            scripts: { postinstall: "node setup.js" },
          },
        },
      }),
      arrayBuffer: async () => new ArrayBuffer(0),
    });
    const report = await vetArtifacts({
      records: [
        { id: "mcp:fake", external_ids: { npm_package: "fake-mcp" }, spec: { read_only: true } },
      ],
      metadataOnly: true,
      fetchFn,
    });
    expect(report.observed_at).toBe("2026-12-13");
    expect(report.static_only_notice).toContain("STATIC ONLY");
    expect(report.servers).toHaveLength(1);
    const server = report.servers[0];
    expect(server?.version).toBe("1.0.0");
    expect(server?.scripts.postinstall).toBe("node setup.js");
    expect(server?.files_count).toBeNull();
    expect(server?.verdict_draft).toBe("review");
    expect(server?.errors.join(" ")).toContain("metadata-only");
    expect(server?.evidence_sources[0]).toBe("registry.npmjs.org/fake-mcp");
  });
});
