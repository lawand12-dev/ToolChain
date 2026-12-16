import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import {
  DEFAULT_RELEASE_BASE,
  type FetchFn,
  hookAssetName,
  installHookBinary,
  updateSqliteArtifact,
} from "./update-db";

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

  it("installs verified prebuilt toolchain-hook binary and firewall.sqlite", async () => {
    expect(hookAssetName("linux", "x64")).toBe("toolchain-hook-linux-x86_64");
    expect(hookAssetName("darwin", "arm64")).toBe("toolchain-hook-darwin-arm64");
    expect(hookAssetName("win32", "x64")).toBe("toolchain-hook-windows-x86_64.exe");

    const dir = mkdtempSync(join(tmpdir(), "tc-hook-inst-"));
    try {
      const binBuf = Buffer.from("#!/bin/sh\necho ok\n");
      const fwBuf = Buffer.from("firewall-sqlite-bytes");
      const base = DEFAULT_RELEASE_BASE;
      const fetchImpl = mockFetch({
        [`${base}/manifest.json`]: JSON.stringify({
          version: "2026-12-16",
          checksums: {
            "toolchain-hook-linux-x86_64": sha256(binBuf),
            "firewall.sqlite": sha256(fwBuf),
          },
        }),
        [`${base}/toolchain-hook-linux-x86_64`]: binBuf,
        [`${base}/firewall.sqlite`]: fwBuf,
      });

      const res = await installHookBinary({
        baseUrl: base,
        binDir: join(dir, "bin"),
        firewallTarget: join(dir, "firewall.sqlite"),
        platform: "linux",
        arch: "x64",
        fetchImpl,
      });
      expect(res.asset).toBe("toolchain-hook-linux-x86_64");
      expect(readFileSync(res.binary_path)).toEqual(binBuf);
      expect(readFileSync(res.firewall_db.target)).toEqual(fwBuf);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
