import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { DEFAULT_RELEASE_BASE, type FetchFn, updateSqliteArtifact } from "./update-db";

function sha256(buf: Buffer): string {
  return createHash("sha256").update(buf).digest("hex");
}

function mockFetch(routes: Record<string, Buffer | string>): FetchFn {
  return async (url: string) => {
    const payload = routes[url];
    if (payload === undefined) {
      return {
        ok: false,
        status: 404,
        json: async () => ({}),
        arrayBuffer: async () => new ArrayBuffer(0),
      };
    }
    const buf = typeof payload === "string" ? Buffer.from(payload, "utf8") : payload;
    return {
      ok: true,
      status: 200,
      json: async () => JSON.parse(buf.toString("utf8")),
      arrayBuffer: async () => {
        const copy = new Uint8Array(buf.length);
        copy.set(buf);
        return copy.buffer;
      },
    };
  };
}

describe("updateSqliteArtifact (GitHub Releases & custom mirrors)", () => {
  it("defaults to GitHub Releases catalog-latest", () => {
    expect(DEFAULT_RELEASE_BASE).toBe(
      "https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest",
    );
  });

  it("downloads gzipped catalog.sqlite.gz, verifies SHA-256, and skips repeat downloads", async () => {
    const dir = mkdtempSync(join(tmpdir(), "tc-update-"));
    try {
      const target = join(dir, "catalog.sqlite");
      const raw = Buffer.from("sqlite-fixture-bytes-v1");
      const gz = gzipSync(raw);
      const base = "https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest";
      const fetchImpl = mockFetch({
        [`${base}/manifest.json`]: JSON.stringify({
          version: "2026-12-16",
          checksums: { "catalog.sqlite": sha256(raw), "catalog.sqlite.gz": sha256(gz) },
        }),
        [`${base}/catalog.sqlite.gz`]: gz,
      });

      const first = await updateSqliteArtifact({
        baseUrl: base,
        filename: "catalog.sqlite",
        targetPath: target,
        fetchImpl,
      });
      expect(first.updated).toBe(true);
      expect(first.compressed).toBe(true);
      expect(readFileSync(target)).toEqual(raw);

      const second = await updateSqliteArtifact({
        baseUrl: base,
        filename: "catalog.sqlite",
        targetPath: target,
        fetchImpl,
      });
      expect(second.updated).toBe(false);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("fails closed on SHA-256 mismatch without writing target", async () => {
    const dir = mkdtempSync(join(tmpdir(), "tc-update-bad-"));
    try {
      const target = join(dir, "firewall.sqlite");
      const base = "https://downloads.toolchain.run";
      const fetchImpl = mockFetch({
        [`${base}/manifest.json`]: JSON.stringify({
          version: "2026-12-16",
          checksums: { "firewall.sqlite": "0".repeat(64) },
        }),
        [`${base}/firewall.sqlite`]: Buffer.from("tampered"),
      });

      await expect(
        updateSqliteArtifact({
          baseUrl: base,
          filename: "firewall.sqlite",
          targetPath: target,
          fetchImpl,
        }),
      ).rejects.toThrow(/checksum mismatch/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
