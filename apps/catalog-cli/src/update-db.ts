/**
 * Snapshot download & SHA-256 verification helpers for `catalog update`.
 *
 * Defaults to GitHub Releases (`catalog-latest`, $0 egress) and supports any
 * custom mirror base URL (e.g. Cloudflare R2 `https://downloads.toolchain.run`)
 * via `--url`. Prefers gzipped `catalog.sqlite.gz` (~4x smaller) and verifies
 * exact SHA-256 against `manifest.json` before atomically replacing the DB.
 */
import { createHash } from "node:crypto";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { gunzipSync } from "node:zlib";

export const DEFAULT_RELEASE_BASE =
  "https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest";

export type ReleaseManifest = {
  version?: string;
  files?: string[];
  checksums?: Record<string, string>;
};

export type FetchFn = (url: string) => Promise<{
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
  arrayBuffer(): Promise<ArrayBuffer>;
}>;

/** Build candidate manifest URLs (flat release base first, legacy `/downloads/latest` fallback). */
export function resolveAssetUrl(baseUrl: string, filename: string): string {
  const clean = baseUrl.replace(/\/+$/, "");
  return `${clean}/${filename}`;
}

export async function fetchManifest(
  baseUrl: string,
  fetchImpl: FetchFn = fetch,
): Promise<{ manifest: ReleaseManifest; resolvedBase: string }> {
  const clean = baseUrl.replace(/\/+$/, "");
  const candidates = clean.endsWith("/downloads/latest")
    ? [clean]
    : [clean, `${clean}/downloads/latest`];
  let lastStatus = 0;
  for (const base of candidates) {
    const res = await fetchImpl(`${base}/manifest.json`);
    if (res.ok) {
      return { manifest: (await res.json()) as ReleaseManifest, resolvedBase: base };
    }
    lastStatus = res.status;
  }
  throw new Error(`manifest fetch failed from ${baseUrl}: HTTP ${lastStatus}`);
}

export type UpdateArtifactResult = {
  file: string;
  target: string;
  version: string;
  updated: boolean;
  bytes: number;
  sha256: string;
  compressed: boolean;
};

/** Download, decompress if `.gz` is available, SHA-256 verify, and atomically write one SQLite artifact. */
export async function updateSqliteArtifact(opts: {
  baseUrl: string;
  filename: "catalog.sqlite" | "firewall.sqlite";
  targetPath: string;
  force?: boolean;
  fetchImpl?: FetchFn;
}): Promise<UpdateArtifactResult> {
  const fetchImpl = opts.fetchImpl ?? fetch;
  const { manifest, resolvedBase } = await fetchManifest(opts.baseUrl, fetchImpl);
  const expected = manifest.checksums?.[opts.filename];
  if (!expected) {
    throw new Error(`manifest has no ${opts.filename} checksum; refusing to update`);
  }

  if (!opts.force && existsSync(opts.targetPath)) {
    const existingBytes = readFileSync(opts.targetPath);
    const current = createHash("sha256").update(existingBytes).digest("hex");
    if (current === expected) {
      return {
        file: opts.filename,
        target: opts.targetPath,
        version: manifest.version ?? "latest",
        updated: false,
        bytes: statSync(opts.targetPath).size,
        sha256: current,
        compressed: false,
      };
    }
  }

  const gzName = `${opts.filename}.gz`;
  const hasGz = Boolean(manifest.checksums?.[gzName]);
  let rawBuffer: Buffer | null = null;
  let compressed = false;

  if (hasGz) {
    const gzRes = await fetchImpl(resolveAssetUrl(resolvedBase, gzName));
    if (gzRes.ok) {
      const gzBuf = Buffer.from(await gzRes.arrayBuffer());
      const gzActual = createHash("sha256").update(gzBuf).digest("hex");
      if (gzActual !== manifest.checksums?.[gzName]) {
        throw new Error(
          `${gzName} checksum mismatch: expected ${manifest.checksums?.[gzName]}, got ${gzActual}`,
        );
      }
      rawBuffer = gunzipSync(gzBuf);
      compressed = true;
    }
  }

  if (!rawBuffer) {
    const res = await fetchImpl(resolveAssetUrl(resolvedBase, opts.filename));
    if (!res.ok) throw new Error(`${opts.filename} fetch failed: HTTP ${res.status}`);
    rawBuffer = Buffer.from(await res.arrayBuffer());
  }

  const actual = createHash("sha256").update(rawBuffer).digest("hex");
  if (actual !== expected) {
    throw new Error(`${opts.filename} checksum mismatch: expected ${expected}, got ${actual}`);
  }

  mkdirSync(dirname(opts.targetPath), { recursive: true });
  const temp = `${opts.targetPath}.tmp-${process.pid}`;
  writeFileSync(temp, rawBuffer);
  renameSync(temp, opts.targetPath);

  return {
    file: opts.filename,
    target: opts.targetPath,
    version: manifest.version ?? "latest",
    updated: true,
    bytes: rawBuffer.length,
    sha256: actual,
    compressed,
  };
}

/** Map Node platform/arch to the published prebuilt `toolchain-hook` release asset name, or null. */
export function hookAssetName(
  platform: string = process.platform,
  arch: string = process.arch,
): string | null {
  if (platform === "linux" && arch === "x64") return "toolchain-hook-linux-x86_64";
  if (platform === "linux" && arch === "arm64") return "toolchain-hook-linux-aarch64";
  if (platform === "darwin" && arch === "arm64") return "toolchain-hook-darwin-arm64";
  if (platform === "darwin" && arch === "x64") return "toolchain-hook-darwin-x86_64";
  if (platform === "win32" && arch === "x64") return "toolchain-hook-windows-x86_64.exe";
  return null;
}

export type InstallHookResult = {
  asset: string;
  binary_path: string;
  firewall_db: UpdateArtifactResult;
  sha256: string;
  bytes: number;
};

/**
 * Download & SHA-256-verify the prebuilt `toolchain-hook` binary plus `firewall.sqlite`
 * from GitHub Releases (or a custom mirror) — zero Rust/Cargo install needed.
 */
export async function installHookBinary(opts: {
  baseUrl?: string;
  binDir: string;
  firewallTarget: string;
  platform?: string;
  arch?: string;
  fetchImpl?: FetchFn;
}): Promise<InstallHookResult> {
  const platform = opts.platform ?? process.platform;
  const arch = opts.arch ?? process.arch;
  const asset = hookAssetName(platform, arch);
  if (!asset) {
    throw new Error(
      `No prebuilt toolchain-hook binary for ${platform}/${arch}; build from apps/toolchain-hook with cargo.`,
    );
  }
  const baseUrl = opts.baseUrl ?? DEFAULT_RELEASE_BASE;
  const fetchImpl = opts.fetchImpl ?? fetch;
  const { manifest, resolvedBase } = await fetchManifest(baseUrl, fetchImpl);
  const expected = manifest.checksums?.[asset];
  if (!expected) {
    throw new Error(`manifest has no checksum for ${asset}; refusing to install binary`);
  }

  const res = await fetchImpl(resolveAssetUrl(resolvedBase, asset));
  if (!res.ok) throw new Error(`${asset} fetch failed: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const actual = createHash("sha256").update(buf).digest("hex");
  if (actual !== expected) {
    throw new Error(`${asset} checksum mismatch: expected ${expected}, got ${actual}`);
  }

  const binName = platform === "win32" ? "toolchain-hook.exe" : "toolchain-hook";
  const binPath = join(opts.binDir, binName);
  mkdirSync(opts.binDir, { recursive: true });
  const temp = `${binPath}.tmp-${process.pid}`;
  writeFileSync(temp, buf);
  if (platform !== "win32") chmodSync(temp, 0o755);
  renameSync(temp, binPath);

  const firewallDb = await updateSqliteArtifact({
    baseUrl: resolvedBase,
    filename: "firewall.sqlite",
    targetPath: opts.firewallTarget,
    fetchImpl,
  });

  return {
    asset,
    binary_path: binPath,
    firewall_db: firewallDb,
    sha256: actual,
    bytes: buf.length,
  };
}
